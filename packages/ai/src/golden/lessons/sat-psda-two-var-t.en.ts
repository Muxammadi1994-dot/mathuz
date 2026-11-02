import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** Unlabelled data points of a scatterplot. */
const scatter = (pts: P[]) => pts.map((at) => ({ type: 'point' as const, at, label: '' }));

/** Weeks of training (x) and distance run in km (y): a positive, fairly strong linear association. */
const RUNS: P[] = [
  [1, 2.3],
  [2, 2.4],
  [3, 3.6],
  [4, 3.8],
  [5, 5.2],
  [6, 5.3],
  [7, 6.4],
];

/** Digital SAT. Two-variable data: scatterplots, lines of best fit, residuals, linear and exponential models — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-two-var-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Two-Variable Data: Scatterplots and Models (Digital SAT)',
    objectives: [
      'Describe the association in a scatterplot: direction, form and strength',
      'Use a line of best fit $y = a + bx$ to make predictions and compute residuals',
      'Interpret the slope and the intercept of a model in context, with the word "estimated"',
      'Decide from a table whether a linear or an exponential model fits, and write the model',
      'Avoid SAT traps: slope as a total, residual signs, extrapolation, association versus causation; fit models in Desmos',
    ],
    prerequisites: [
      'Slope-intercept form $y = mx + b$',
      'Percentages and multipliers',
      'One-variable data: mean and spread',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: slope and intercept',
        goal: 'Refresh the meaning of slope and $y$-intercept of a line',
        keyPoints: [
          'Slope $=$ change in $y$ per $1$-unit increase in $x$',
          'Intercept $=$ value of $y$ at $x = 0$',
        ],
        exampleIdeas: ['$y = 3 + 2x$ at $x = 4$: $11$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Does training predict distance?',
        goal: 'A scatterplot of real-looking data raises the question of how to describe and predict a trend',
        keyPoints: [
          'Each point is one observation $(x, y)$',
          'The points do not lie exactly on a line',
        ],
        exampleIdeas: ['weeks of training versus distance run'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Scatterplots and association',
        goal: 'Describe an association by its direction, form and strength',
        keyPoints: [
          'Positive, negative or no association',
          'Linear or nonlinear form',
          'Strong (points close to a curve) or weak',
        ],
        exampleIdeas: ['rising cloud: positive', 'falling cloud: negative'],
      },
      {
        id: 'bestfit',
        kind: 'method',
        title: 'Line of best fit, predictions and residuals',
        goal: 'Predict with the line and measure the error of a prediction with a residual',
        keyPoints: [
          'Prediction: substitute $x$ into the model',
          'Residual $=$ actual $-$ predicted',
          'Above the line: positive residual; below: negative',
        ],
        exampleIdeas: [
          '$y = 1.3 + 0.7x$: at $x = 5$ predicted $4.8$, actual $5.2$, residual $0.4$',
        ],
      },
      {
        id: 'interpret',
        kind: 'theorem',
        title: 'Interpreting slope and intercept',
        goal: 'Translate the numbers of a model into context sentences',
        keyPoints: [
          'Slope: estimated change in $y$ for each $1$-unit increase in $x$',
          'Intercept: estimated $y$ when $x = 0$',
          'Use the units of both variables',
        ],
        exampleIdeas: ['$0.7$: about $0.7$ km more per week', '$1.3$: about $1.3$ km at the start'],
      },
      {
        id: 'models',
        kind: 'method',
        title: 'Linear or exponential?',
        goal: 'Recognize the model type from a table and write it',
        keyPoints: [
          'Equal differences over equal intervals: linear $y = a + bx$',
          'Equal ratios over equal intervals: exponential $y = a \\cdot b^x$',
        ],
        exampleIdeas: ['$5, 8, 11, 14$: linear', '$5, 10, 20, 40$: exponential', '$3, 6, 12, 24$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: prediction → interpretation → change over several units → exponential model → line through two points; Desmos regression',
        keyPoints: [
          'Predict with a model',
          'Change over several units $=$ slope $\\times$ change in $x$',
          'Exponential model from a table',
          'A line of best fit through two given points',
          'Desmos regression with ~',
        ],
        exampleIdeas: [
          '$y = 12 + 1.5x$ at $x = 8$: $24$',
          '$w = 2.4 + 0.6m$: from $m = 4$ to $m = 9$, $+3$',
          '$200, 300, 450, 675$: $y = 200(1.5)^x$',
          'line through $(0, 20)$ and $(10, 45)$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic errors with models and how to avoid them',
        keyPoints: [
          'The slope is a change per unit, not a total',
          'Residual is actual minus predicted',
          'Extrapolation far outside the data is unreliable',
          'Association is not causation',
        ],
        exampleIdeas: ['$1.3 + 0.7 \\cdot 100 = 71.3$ km ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the two-variable data toolkit',
        keyPoints: [
          'A scatterplot is described by the direction, form and strength of its association, and a line of best fit $y = a + bx$ models a linear trend.',
          'In context, the slope $b$ is the estimated change in $y$ for each one-unit increase in $x$, the intercept $a$ is the estimated value at $x = 0$, and a residual is the actual value minus the predicted value.',
          'Equal differences over equal intervals mean a linear model and equal ratios mean an exponential model, and no model should be trusted far outside the data or read as proof of cause and effect.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
For the line $y = a + bx$, the \textbf{slope} $b$ is the change in $y$ when $x$ increases by $1$, and the \textbf{$y$-intercept} $a$ is the value of $y$ when $x = 0$.
\end{definition}
\begin{example}
For $y = 3 + 2x$: when $x$ increases by $1$, $y$ increases by $2$; at $x = 0$, $y = 3$; at $x = 4$, $y = 3 + 8 = 11$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Today the data come in pairs: two quantities measured on the same objects. Our main tool is an old friend, the line. On the SAT it is often written as $y = a + bx$, with the intercept first. The slope $b$ is how much $y$ changes when $x$ goes up by one, and $a$ is the value of $y$ at $x = 0$.`,
          board: [
            { type: 'write', text: 'Two-variable data', color: BLUE },
            { type: 'formula', latex: r`y = a + bx` },
            { type: 'write', text: r`$b$: change in $y$ per $1$ unit of $x$`, color: BLUE },
            { type: 'write', text: r`$a$: value of $y$ at $x = 0$`, color: BLUE },
          ],
        },
        {
          say: r`A warm-up: plug in. For $y = 3 + 2x$, what is $y$ when $x = 4$? Remember the order of operations.`,
          board: [{ type: 'write', text: r`$y = 3 + 2x$, $x = 4$: $y = \ ?$` }],
          check: {
            question: r`For $y = 3 + 2x$, what is the value of $y$ when $x = 4$?`,
            choices: [r`$11$`, r`$20$`, r`$9$`, r`$14$`],
            answerIndex: 0,
            explanation: r`$y = 3 + 2 \cdot 4 = 3 + 8 = 11$. The choice $20$ comes from computing $(3 + 2) \cdot 4$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A coach recorded, for $7$ runners, the number of weeks of training $x$ and the distance $y$ (in kilometers) each runner could run without stopping:
\begin{center}
\begin{tabular}{c|ccccccc}
$x$ (weeks) & 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ \hline
$y$ (km) & 2.3 & 2.4 & 3.6 & 3.8 & 5.2 & 5.3 & 6.4
\end{tabular}
\end{center}
Plotted as points $(x, y)$, the data form a \textbf{scatterplot}. The points rise from left to right but do not lie exactly on a line.
\end{example}`,
      steps: [
        {
          say: r`A coach recorded seven runners: weeks of training and the distance each could run. Every runner becomes one point: $x$ is weeks, $y$ is kilometers. This picture is called a scatterplot.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$ = weeks, $y$ = km run`, color: BLUE },
            { type: 'axes' },
            ...scatter(RUNS),
          ],
        },
        {
          say: r`What do you see? The points go up from left to right: more training, longer runs. But they are not exactly on a line — real data never are. So two questions: how do we describe this trend, and how do we use it to predict? That is the whole lesson.`,
          board: [
            { type: 'write', text: 'more weeks → longer runs (a trend)' },
            { type: 'write', text: 'not exactly on a line!', color: RED },
            { type: 'write', text: 'describe? predict?', color: GREEN },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{scatterplot} shows paired data $(x, y)$ as points. The \textbf{association} between $x$ and $y$ is described by
\begin{itemize}
\item \textbf{direction}: positive (as $x$ increases, $y$ tends to increase), negative (as $x$ increases, $y$ tends to decrease), or no association;
\item \textbf{form}: linear (points scattered around a line) or nonlinear (around a curve);
\item \textbf{strength}: strong if the points lie close to the line or curve, weak if they are widely scattered.
\end{itemize}
\end{definition}
\begin{remark}
"Tends to" matters: in a positive association some individual points can still be lower than points to their left.
\end{remark}`,
      steps: [
        {
          say: r`Three words describe any scatterplot. Direction: positive if $y$ tends to increase with $x$, negative if it tends to decrease. Form: linear if the cloud follows a line, nonlinear if it follows a curve. Strength: strong if the points hug the line, weak if they are scattered.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'direction: positive / negative / none', color: BLUE },
            { type: 'write', text: 'form: linear / nonlinear', color: BLUE },
            { type: 'write', text: 'strength: strong / weak', color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Our runners: positive, linear, fairly strong. Now a different data set: the age of a car in years and its value. Here the cloud falls from left to right. Describe it yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$ = age of car, $y$ = value`, color: BLUE },
            { type: 'axes' },
            ...scatter([
              [1, 6.2],
              [2, 5.4],
              [3, 4.4],
              [4, 4],
              [5, 2.9],
              [6, 2.3],
              [7, 1.4],
            ]),
          ],
          check: {
            question: r`Which description best fits the scatterplot of car age versus car value?`,
            choices: [
              'A strong negative linear association',
              'A strong positive linear association',
              'A weak positive nonlinear association',
              'No association',
            ],
            answerIndex: 0,
            explanation: r`As the age increases, the value tends to decrease (negative), the points follow a line (linear), and they lie close to it (strong).`,
          },
        },
      ],
    },
    /* 4. line of best fit */
    {
      materialLatex: r`\begin{definition}
A \textbf{line of best fit} is a line that follows the trend of a scatterplot as closely as possible. Its equation $\hat y = a + bx$ gives the \textbf{predicted} value of $y$ for a given $x$.
\end{definition}
\begin{definition}
The \textbf{residual} of a data point is
\[ \text{residual} = \text{actual } y - \text{predicted } y. \]
Points above the line have positive residuals, points below it have negative residuals.
\end{definition}
\begin{example}
For the runners, a line of best fit is $y = 1.3 + 0.7x$. At $x = 5$ it predicts $1.3 + 3.5 = 4.8$ km; the actual value is $5.2$ km, so the residual is $5.2 - 4.8 = 0.4$ km.
\end{example}`,
      steps: [
        {
          say: r`A line of best fit runs through the middle of the cloud, with points on both sides. For our runners it is $y = 1.3 + 0.7x$. I draw it on top of the data. Notice: some points are above the line, some below.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`line of best fit: $y = 1.3 + 0.7x$`, color: BLUE },
            { type: 'axes' },
            ...scatter(RUNS),
            { type: 'plot', expr: '1.3 + 0.7*x', color: BLUE },
          ],
        },
        {
          say: r`To predict, substitute. At five weeks: $1.3 + 0.7 \cdot 5 = 4.8$ km. The actual runner with five weeks ran 5.2 km. The difference, actual minus predicted, is called the residual: $5.2 - 4.8 = 0.4$. Positive residual — the point is above the line.`,
          board: [
            { type: 'write', text: r`$x = 5$: predicted $1.3 + 3.5 = 4.8$` },
            { type: 'write', text: r`actual $5.2$` },
            { type: 'formula', latex: r`\text{residual} = \text{actual} - \text{predicted}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5.2 - 4.8 = 0.4 > 0$: above the line`, color: GREEN },
          ],
        },
        {
          say: r`Now you. The runner with four weeks of training ran 3.8 km. Find the predicted value first, then the residual, and watch the sign.`,
          board: [{ type: 'write', text: r`$x = 4$: actual $3.8$, residual $= \ ?$`, color: BLUE }],
          check: {
            question: r`Using $y = 1.3 + 0.7x$, what is the residual for the runner with $x = 4$ weeks and an actual distance of $3.8$ km?`,
            choices: [r`$-0.3$`, r`$0.3$`, r`$4.1$`, r`$-4.1$`],
            answerIndex: 0,
            explanation: r`Predicted: $1.3 + 0.7 \cdot 4 = 4.1$. Residual: $3.8 - 4.1 = -0.3$. It is negative because the point lies below the line; $0.3$ has the subtraction reversed.`,
          },
        },
      ],
    },
    /* 5. interpret */
    {
      materialLatex: r`\begin{theorem}[interpreting a linear model]
If a linear model $y = a + bx$ describes data in context, then
\begin{itemize}
\item the slope $b$ is the \emph{estimated} (predicted) change in $y$ for each increase of $1$ unit in $x$;
\item the intercept $a$ is the \emph{estimated} value of $y$ when $x = 0$.
\end{itemize}
\end{theorem}
\begin{example}
For $y = 1.3 + 0.7x$ ($x$ in weeks, $y$ in kilometers): each additional week of training is associated with an estimated increase of $0.7$ km in distance; a runner with no training is estimated to run $1.3$ km.
\end{example}
\begin{remark}
The intercept is meaningful only if $x = 0$ makes sense in context and is not far outside the data.
\end{remark}`,
      steps: [
        {
          say: r`The SAT loves "what is the best interpretation" questions. The recipe: the slope is the estimated change in $y$ for each one-unit increase in $x$, with units. The intercept is the estimated $y$ when $x$ is zero. And keep the word "estimated" — the model predicts, it does not guarantee.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`slope $b$: est. change in $y$ per $+1$ in $x$`, color: BLUE },
            { type: 'write', text: r`intercept $a$: est. $y$ when $x = 0$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For the runners: 0.7 means each additional week of training goes with about 0.7 km more. And 1.3 means a runner with zero weeks of training is estimated to run 1.3 km. Answer the SAT-style question.`,
          board: [
            { type: 'write', text: r`$0.7$: about $0.7$ km more each week` },
            { type: 'write', text: r`$1.3$: about $1.3$ km with no training` },
          ],
          check: {
            question: r`The model $y = 1.3 + 0.7x$ estimates the distance $y$, in kilometers, a runner can run after $x$ weeks of training. What is the best interpretation of $0.7$?`,
            choices: [
              'For each additional week of training, the estimated distance increases by 0.7 km.',
              'A runner with no training is estimated to run 0.7 km.',
              'The estimated distance is multiplied by 0.7 each week.',
              'After 0.7 weeks a runner can run 1.3 km.',
            ],
            answerIndex: 0,
            explanation: r`$0.7$ is the coefficient of $x$, the slope: an additive change per week. The intercept $1.3$ is the value with no training, and a multiplier would appear only in an exponential model.`,
          },
        },
      ],
    },
    /* 6. linear vs exponential */
    {
      materialLatex: r`\begin{rule}[choosing a model]
For values of $x$ that increase by equal steps:
\begin{itemize}
\item if $y$ changes by the same \textbf{difference} each step, a \textbf{linear} model $y = a + bx$ fits;
\item if $y$ changes by the same \textbf{ratio} each step, an \textbf{exponential} model $y = a \cdot b^x$ fits; $a$ is the value at $x = 0$ and $b$ is the growth factor.
\end{itemize}
\end{rule}
\begin{example}
$x = 0, 1, 2, 3$: $y = 5, 8, 11, 14$ (difference $3$) gives $y = 5 + 3x$; $y = 5, 10, 20, 40$ (ratio $2$) gives $y = 5 \cdot 2^x$.
\end{example}`,
      steps: [
        {
          say: r`Not every trend is a line. Look at two tables with $x = 0, 1, 2, 3$. In the first, $5, 8, 11, 14$, we add 3 each time: equal differences, so linear, $y = 5 + 3x$. In the second, $5, 10, 20, 40$, we multiply by 2 each time: equal ratios, so exponential, $y = 5 \cdot 2^x$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5, 8, 11, 14$: $+3$ each step`, color: BLUE },
            { type: 'write', text: r`linear: $y = 5 + 3x$`, color: GREEN },
            { type: 'write', text: r`$5, 10, 20, 40$: $\times 2$ each step`, color: BLUE },
            { type: 'write', text: r`exponential: $y = 5 \cdot 2^x$`, color: GREEN },
          ],
        },
        {
          say: r`Here are both on one graph: the blue line keeps a constant slope, while the red exponential curve bends upward faster and faster. On the SAT, decide with two quick computations: subtract neighbors, divide neighbors.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '1 + 0.75*x', color: BLUE },
            { type: 'plot', expr: '2^x', color: RED },
            {
              type: 'write',
              text: 'differences equal → linear; ratios equal → exponential',
              color: RED,
            },
          ],
        },
        {
          say: r`Your turn. Subtract the neighbors, then divide them. Which kind of model fits?`,
          board: [{ type: 'write', text: r`$x = 0, 1, 2, 3$: $y = 3, 6, 12, 24$`, color: BLUE }],
          check: {
            question: r`For $x = 0, 1, 2, 3$ the values of $y$ are $3, 6, 12, 24$. Which type of model best fits the data?`,
            choices: [
              'Increasing exponential',
              'Increasing linear',
              'Decreasing exponential',
              'Decreasing linear',
            ],
            answerIndex: 0,
            explanation: r`The differences $3, 6, 12$ are not equal, but the ratios are all $2$. So the model is $y = 3 \cdot 2^x$, an increasing exponential.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A line of best fit is $y = 12 + 1.5x$. The predicted value at $x = 8$ is $12 + 12 = 24$.
\end{example}
\begin{example}
The weight $w$ (kg) of a puppy at age $m$ months is modeled by $w = 2.4 + 0.6m$. The estimated weight at birth is $2.4$ kg. From $m = 4$ to $m = 9$ the estimated weight increases by $0.6 \cdot 5 = 3$ kg.
\end{example}
\begin{example}
$x = 0, 1, 2, 3$ and $y = 200, 300, 450, 675$. The ratios are all $1.5$, so $y = 200(1.5)^x$, and at $x = 4$ the model predicts $675 \cdot 1.5 = 1012.5$.
\end{example}
\begin{example}[SAT hard]
A line of best fit passes through $(0, 20)$ and $(10, 45)$. Its slope is $\frac{45 - 20}{10 - 0} = 2.5$, so $y = 20 + 2.5x$, and at $x = 6$ it predicts $35$.
\end{example}
\begin{remark}[Desmos]
Enter the data in a table with columns $x_1$ and $y_1$, then type $y_1 \sim mx_1 + b$ for a linear fit or $y_1 \sim a \cdot b^{x_1}$ for an exponential fit (the symbol $\sim$ is the tilde key). Desmos reports the parameters.
\end{remark}`,
      steps: [
        {
          say: r`The example ladder. First, the easiest points on the test: a line of best fit $y = 12 + 1.5x$, predict at $x = 8$. Substitute: $1.5 \cdot 8 = 12$, plus 12 gives 24.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $y = 12 + 1.5x$, $x = 8$`, color: BLUE },
            { type: 'write', text: r`$y = 12 + 1.5 \cdot 8 = 12 + 12 = 24$`, color: GREEN },
          ],
        },
        {
          say: r`Second: a puppy's weight in kilograms is modeled by $w = 2.4 + 0.6m$, where $m$ is its age in months. The intercept 2.4 is the estimated weight at birth. And here is a favorite SAT twist: the change over several months is the slope times the number of months.`,
          board: [
            { type: 'write', text: r`2) $w = 2.4 + 0.6m$ (kg, months)`, color: BLUE },
            { type: 'write', text: r`$2.4$: estimated weight at birth` },
            { type: 'write', text: r`change $=$ slope $\times$ change in $x$`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`According to the model $w = 2.4 + 0.6m$, how many more kilograms does a puppy weigh at $9$ months than at $4$ months?`,
            choices: [r`$3$`, r`$0.6$`, r`$7.8$`, r`$5.4$`],
            answerIndex: 0,
            explanation: r`The age increases by $5$ months, so the weight increases by $0.6 \cdot 5 = 3$ kg. Check: $7.8 - 4.8 = 3$. The choice $7.8$ is the weight at $9$ months, not the difference.`,
          },
        },
        {
          say: r`Third: a table with $x = 0, 1, 2, 3$ and $y = 200, 300, 450, 675$. Differences: 100, 150, 225 — not equal. Ratios: $300 \div 200 = 1.5$, and $450 \div 300 = 1.5$, $675 \div 450 = 1.5$. Exponential: $y = 200 \cdot 1.5^x$, starting value 200, growth factor 1.5, which is $50\%$ growth per step.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $200, 300, 450, 675$`, color: BLUE },
            { type: 'write', text: r`differences $100, 150, 225$ ✗; ratios $1.5$ ✓` },
            { type: 'write', text: r`$y = 200(1.5)^x$`, color: GREEN },
            { type: 'write', text: r`$x = 4$: $675 \cdot 1.5 = 1012.5$` },
          ],
        },
        {
          say: r`SAT-hard: the line of best fit is shown only as a graph passing through $(0, 20)$ and $(10, 45)$. Slope: rise over run, $\frac{25}{10} = 2.5$. Intercept: 20. So $y = 20 + 2.5x$. Use it to predict at $x = 6$.`,
          board: [
            { type: 'write', text: r`4) line through $(0, 20)$ and $(10, 45)$`, color: BLUE },
            { type: 'write', text: r`$b = \frac{45 - 20}{10 - 0} = 2.5$, $a = 20$` },
            { type: 'write', text: r`$y = 20 + 2.5x$`, color: GREEN },
          ],
          check: {
            question: r`A line of best fit passes through $(0, 20)$ and $(10, 45)$. What value of $y$ does it predict for $x = 6$?`,
            choices: [r`$35$`, r`$27$`, r`$32.5$`, r`$15$`],
            answerIndex: 0,
            explanation: r`The slope is $2.5$ and the intercept is $20$, so $y = 20 + 2.5 \cdot 6 = 35$. The choice $15$ is just $2.5 \cdot 6$ without the intercept.`,
          },
        },
        {
          say: r`A Desmos power move. Type the data into a table — Desmos calls the columns $x_1$ and $y_1$. Then type $y_1$ tilde $m x_1 + b$, and Desmos computes the line of best fit for you. For an exponential fit, use $y_1$ tilde $a \cdot b^{x_1}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Desmos regression', color: BLUE },
            { type: 'formula', latex: r`y_1 \sim m x_1 + b` },
            { type: 'formula', latex: r`y_1 \sim a \cdot b^{x_1}` },
            { type: 'write', text: 'the tilde ~ means "fit the data"', color: GREEN },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: slope as a total]
In $w = 2.4 + 0.6m$, the slope $0.6$ is the change per \emph{one} month, not the total gain.
\end{remark}
\begin{remark}[mistake 2: reversed residual]
Residual $=$ actual $-$ predicted. A point below the line has a negative residual.
\end{remark}
\begin{remark}[mistake 3: extrapolation]
A model fitted to $x$ between $1$ and $7$ weeks predicts $1.3 + 0.7 \cdot 100 = 71.3$ km after $100$ weeks, which is not realistic. Predictions far outside the range of the data are unreliable.
\end{remark}
\begin{remark}[mistake 4: association is not causation]
A strong association in observational data does not show that $x$ causes $y$; other factors may explain both.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: reading the slope as a total — it is a change per one unit. Two: residual backwards — it is always actual minus predicted, so below the line means negative. Three: extrapolation. Our runner model, used at 100 weeks, predicts 71.3 km without stopping. Nobody believes that: a model is trustworthy only near the data it was built on.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'slope = change per ONE unit', color: RED },
            { type: 'write', text: r`residual $=$ actual $-$ predicted`, color: RED },
            { type: 'write', text: r`$x = 100$: $1.3 + 70 = 71.3$ km ✗`, color: RED },
            { type: 'write', text: 'stay near the data', color: GREEN },
          ],
        },
        {
          say: r`Trap four is the deepest: association is not causation. Cities with more ice cream sales have more drownings — because both happen in hot weather. A scatterplot alone never proves that $x$ causes $y$. We will study exactly when causal claims are allowed in the lesson on statistical claims.`,
          board: [
            { type: 'write', text: 'ice cream sales ↔ drownings' },
            { type: 'write', text: 'both caused by hot weather' },
            { type: 'write', text: 'association ≠ causation', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Final check. A scatterplot shows a strong association; decide which conclusion is really justified by it.`,
          board: [
            { type: 'write', text: 'hours of TV ↔ test score: strong negative', color: BLUE },
          ],
          check: {
            question: r`A scatterplot of data from $50$ students shows a strong negative linear association between hours of TV watched per week and test score. Which statement is best supported?`,
            choices: [
              'Students who watched more TV tended to have lower test scores.',
              'Watching TV causes test scores to decrease.',
              'Every student who watched more TV scored lower than every student who watched less.',
              'The line of best fit has a positive slope.',
            ],
            answerIndex: 0,
            explanation: r`A negative association means higher $x$ tends to go with lower $y$. It does not prove causation, it allows exceptions ("tends to"), and a negative association has a negative slope.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Describe a scatterplot by direction, form and strength.
\item A line of best fit $y = a + bx$ predicts $y$; residual $=$ actual $-$ predicted.
\item Slope: estimated change in $y$ per $1$-unit increase in $x$; intercept: estimated $y$ at $x = 0$.
\item Equal differences: linear; equal ratios: exponential $y = a \cdot b^x$.
\item Avoid extrapolation, and do not read association as causation.
\end{itemize}
\textbf{Next topic:} probability and conditional probability from two-way tables.`,
      steps: [
        {
          say: r`Let us sum up. Describe a scatterplot with three words: direction, form, strength. The line of best fit predicts; the residual, actual minus predicted, measures the error. Slope means estimated change per one unit, intercept means estimated value at zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'direction, form, strength' },
            { type: 'write', text: r`$y = a + bx$; residual $=$ actual $-$ predicted` },
          ],
        },
        {
          say: r`Differences equal — linear; ratios equal — exponential. Never trust a model far from its data, and never read a trend as cause and effect. And let Desmos fit models with the tilde. Excellent work — next, probability.`,
          board: [
            { type: 'write', text: r`equal differences: linear; equal ratios: exponential` },
            { type: 'write', text: 'no extrapolation, no causation', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
