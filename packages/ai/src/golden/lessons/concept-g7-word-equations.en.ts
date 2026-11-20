import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 7. Concept lesson: solving word problems with equations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s8',
  conceptId: 'g7-word-equations',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Solving Word Problems with Equations',
    objectives: [
      'Translate the text of a problem into mathematical language ("… more than", "… times as many")',
      'Choose the unknown and express the other quantities in terms of it',
      'Set up an equation by expressing one quantity in two ways',
      'Use a table in motion, work and cost problems',
      'Check the root against the meaning of the problem and answer the question that was asked',
    ],
    prerequisites: [
      'Linear equations in one unknown',
      'Expanding brackets',
      'The motion formula s = v · t',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: equations and mathematical language',
        goal: 'Solving a linear equation and translating words into expressions',
        keyPoints: ['3(x − 2) = x + 8 → x = 7', '"5 more" → x + 5, "3 times as much" → 3x'],
        exampleIdeas: ['Akmal is 3 years older than Bobur; together they are 27'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When will the father be 3 times as old as his son?',
        goal: 'Show that guess and check is slow and unreliable',
        keyPoints: ['The father is 40, the son is 10'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'From guess and check to an equation',
        goal: 'Try values in a table and notice what makes the two sides "equal"',
        keyPoints: ['Try x = 1, 3, 5', '40 + x = 3(10 + x)', 'One quantity — two expressions'],
        exampleIdeas: ['x = 5'],
      },
      {
        id: 'plan',
        kind: 'define',
        title: 'A plan for setting up an equation',
        goal: 'A five-step plan and the logic behind it',
        keyPoints: [
          '1) choose x and its units',
          '2) everything else in terms of x',
          '3) one quantity in two ways → equation',
          '4) solve',
          '5) check, write the answer',
        ],
        exampleIdeas: ['3 notebooks and 2 pens cost 13,000 soums, a pen costs 1500 soums more'],
      },
      {
        id: 'table',
        kind: 'method',
        title: 'The table method: motion, work, cost',
        goal: 'Set up an equation from a table v · t = s',
        keyPoints: [
          'Rows are the participants, columns are v, t, s',
          'Boat: 3(x + 2) = 4(x − 2)',
          'Work: rate · time = work',
        ],
        exampleIdeas: ['Moving toward each other: 3x + 3(x + 10) = 300'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Consecutive numbers → ages → work → catching up → desks',
        keyPoints: [
          'Three consecutive numbers with sum 72',
          'Father and son',
          'Workers who take 6 and 3 hours',
          'A cyclist and a motorcyclist',
          '2 and 3 students per desk',
        ],
        exampleIdeas: ['23, 24, 25', '5 years', '2 hours', '1 hour', '39 students'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Answering the wrong question, mixing units, a root that makes no sense',
        keyPoints: [
          'x = 17 is the desks, but the question asks for students',
          '40 minutes ≠ 40 hours',
          'A number of people cannot be 7.5',
        ],
        exampleIdeas: ['60 km/h, 40 minutes → 40 km'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the plan together',
        keyPoints: [
          'x — what it is and in what units.',
          'One quantity expressed in two ways gives an equation.',
          'Check the root against the meaning and answer the question.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Solving a linear equation: expand the brackets, move the terms with the unknown to one side and the numbers to the other (changing the sign):
\[ 3(x - 2) = x + 8, \quad 3x - 6 = x + 8, \quad 2x = 14, \quad x = 7. \]
\textbf{Mathematical language:} "$5$ more than $x$" — $x + 5$; "$5$ less than $x$" — $x - 5$; "$3$ times $x$" — $3x$; "half of $x$" — $\frac{x}{2}$; "$a$ is $4$ more than $b$" — $a - b = 4$.`,
      steps: [
        {
          say: r`Hello! Today we'll master one of the most useful skills in mathematics — solving word problems with equations. First, let's recall how to solve an equation. Three times x minus two equals x plus eight. We expand the brackets, move the x terms to the left and the numbers to the right: two x equals fourteen, x equals seven.`,
          board: [
            { type: 'write', text: 'Solving an equation', color: BLUE },
            { type: 'formula', latex: r`3(x - 2) = x + 8` },
            {
              type: 'formula',
              latex: r`3x - 6 = x + 8 \;\Rightarrow\; 2x = 14 \;\Rightarrow\; x = 7`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now let's translate words into mathematical language. "Five more than x" is x plus five. "Five less" is x minus five. "Three times as much" is three x. "Half" is x divided by two. We'll need this little dictionary at every step today.`,
          board: [
            {
              type: 'write',
              text: r`"$5$ more" → $x + 5$; $\quad$ "$5$ less" → $x - 5$`,
            },
            {
              type: 'write',
              text: r`"$3$ times as much" → $3x$; $\quad$ "half" → $\frac{x}{2}$`,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's check. Akmal is three years older than Bobur, and together they are twenty-seven years old. If Bobur is x years old, which equation fits the problem?`,
          board: [{ type: 'write', text: r`Bobur is $x$ years old. The equation?`, color: RED }],
          check: {
            question: r`Akmal is $3$ years older than Bobur, and together they are $27$ years old. If Bobur is $x$ years old, the equation is:`,
            choices: [
              r`$x + 3x = 27$`,
              r`$x + (x + 3) = 27$`,
              r`$(x + 3) - x = 27$`,
              r`$x + (x - 3) = 27$`,
            ],
            answerIndex: 1,
            explanation: r`Akmal is $x + 3$ years old, and the sum is $x + (x + 3) = 27$, so $x = 12$ — Bobur is $12$ and Akmal is $15$. $3x$ would mean "$3$ times as old".`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A father is $40$ years old, and his son is $10$. In how many years will the father be $3$ times as old as his son?
\end{example}
Right now the father is $4$ times as old as his son. Each year both get one year older: the \emph{difference} in ages ($30$ years) stays the same, but the \emph{ratio} changes. The answer is hard to guess: with arithmetic alone it isn't clear "what to divide by what".`,
      steps: [
        {
          say: r`Here's a problem. A father is forty years old, and his son is ten. Right now the father is four times as old as his son. In how many years will he be three times as old? Each year both get one year older — how does the ratio change?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Father $40$, son $10$: now $4$ times`, color: BLUE },
            { type: 'write', text: r`In how many years — $3$ times as old?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Here it isn't immediately clear what number to divide by what. We could try guessing, but that's slow, and if the numbers are fractions it doesn't work at all. We need a reliable way to calculate with an unknown number — that's an equation. Today we'll learn to set up an equation for any problem like this.`,
          board: [
            { type: 'write', text: 'Arithmetic: divide what by what? ✗', color: GRAY },
            { type: 'write', text: 'Guess and check: slow and unreliable', color: GRAY },
            { type: 'write', text: 'Equation: a universal method', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`First let's try guessing: in $x$ years the father will be $40 + x$ and the son $10 + x$ years old.
\begin{center}
\begin{tabular}{cccc}
$x$ & father: $40 + x$ & son $\cdot 3$: $3(10 + x)$ & \\
$1$ & $41$ & $33$ & greater \\
$3$ & $43$ & $39$ & greater \\
$5$ & $45$ & $45$ & equal!
\end{tabular}
\end{center}
Each time we compared one quantity — the father's age — in two ways: directly ($40 + x$) and as "three times the son's age" ($3(10 + x)$). Setting them equal, we get an equation:
\[ 40 + x = 3(10 + x), \quad 40 + x = 30 + 3x, \quad 2x = 10, \quad x = 5. \]`,
      steps: [
        {
          say: r`First let's try guessing. In x years the father will be forty plus x, and the son ten plus x. In one year: the father is forty-one, three times the son's age is thirty-three — the father is still greater. In three years: forty-three and thirty-nine. In five years: forty-five and forty-five — equal! The answer is five years.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`In $x$ years: father $40 + x$, son $10 + x$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = 1$: $\ 41$ and $3 \cdot 11 = 33$` },
            { type: 'write', text: r`$x = 3$: $\ 43$ and $3 \cdot 13 = 39$` },
            { type: 'write', text: r`$x = 5$: $\ 45$ and $3 \cdot 15 = 45$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Now pay attention: what were we comparing each time? The father's age, in two ways: on one hand it's forty plus x, on the other it's three times the son's age. Set these two expressions equal — and the equation is ready! Solving it, we get x equals five right away, with no guessing at all.`,
          board: [
            { type: 'write', text: "The father's age in two ways:", color: BLUE },
            { type: 'formula', latex: r`40 + x = 3(10 + x)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`40 + x = 30 + 3x \;\Rightarrow\; 2x = 10 \;\Rightarrow\; x = 5`,
            },
          ],
        },
        {
          say: r`Now you choose. If the question were "in how many years will the father be twice as old as his son", which equation would be correct?`,
          board: [{ type: 'write', text: r`"twice as old" — the equation?`, color: RED }],
          check: {
            question: r`The father is $40$, the son is $10$. The equation for "in $x$ years the father is twice as old as the son":`,
            choices: [
              r`$40 + x = 2 \cdot 10 + x$`,
              r`$2(40 + x) = 10 + x$`,
              r`$40 + x = 2(10 + x)$`,
              r`$40 = 2(10 + x)$`,
            ],
            answerIndex: 2,
            explanation: r`The father's age $40 + x$ equals twice the son's age $10 + x$: $40 + x = 2(10 + x)$, so $x = 20$ ($60 = 2 \cdot 30$). Without brackets, $2 \cdot 10 + x$ doubles only the $10$ — a mistake.`,
          },
        },
      ],
    },
    /* 4. plan */
    {
      materialLatex: r`\begin{rule}[a plan for setting up an equation]
\begin{enumerate}
\item Choose the unknown and write it down: "$x$ is …", with its units (usually the quantity asked for, or the smallest one).
\item Express the other quantities in terms of $x$.
\item Express one quantity in two ways and set them equal — that's the equation.
\item Solve the equation.
\item Check the root against the meaning (positive, a whole number, fits the conditions) and answer the question that was \emph{asked}.
\end{enumerate}
\end{rule}
\textbf{Why does it work?} An equation is a statement that two ways of writing the same quantity are equal. If $x$ is the true answer to the problem, the equality holds; by solving the equation, we find exactly that $x$.
\begin{example}
$3$ notebooks and $2$ pens cost $13{,}000$ soums. A pen costs $1500$ soums more than a notebook. How much does a notebook cost?
\end{example}
\begin{solution}
Let $x$ soums be the price of a notebook; then a pen costs $x + 1500$. The total cost in two ways: $3x + 2(x + 1500) = 13{,}000$, $\ 5x + 3000 = 13{,}000$, $\ x = 2000$. Check: a pen costs $3500$; $\ 6000 + 7000 = 13{,}000$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Let's write what we found as a plan. First: choose the unknown and be sure to write down what x is and in what units. Second: express all the other quantities in terms of x. Third — the most important: write one quantity in two ways and set them equal. Fourth: solve. Fifth: check, and answer exactly the question that was asked.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A plan for setting up an equation', color: BLUE },
            { type: 'write', text: r`1) $x$ — what is it? (with units)` },
            { type: 'write', text: r`2) Everything else in terms of $x$` },
            { type: 'write', text: '3) One quantity in two ways → equation', color: RED },
            { type: 'write', text: '4) Solve  5) Check and answer' },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Why does this work? An equation is a statement that two ways of writing the same thing are equal. For the true answer, this equality must hold. So by solving the equation, we find exactly the answer. Most often, the quantity written in two ways is a "total", a "distance", an "age" or an "amount of work".`,
          board: [
            { type: 'write', text: 'Equation = two ways of writing one quantity', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: '"Total", "distance", "age", "work"', color: GRAY },
          ],
        },
        {
          say: r`Let's try the plan. Three notebooks and two pens cost thirteen thousand soums, and a pen costs one thousand five hundred soums more than a notebook. Let x be the price of a notebook in soums. A pen is x plus one thousand five hundred. We write the total cost in two ways: three x plus the price of two pens — and thirteen thousand.`,
          board: [
            { type: 'write', text: r`$x$ soums — notebook, $\ x + 1500$ — pen`, color: BLUE },
            { type: 'formula', latex: r`3x + 2(x + 1500) = 13{,}000` },
            { type: 'formula', latex: r`5x + 3000 = 13{,}000` },
          ],
        },
        {
          say: r`Finish solving the equation. How much does a notebook cost?`,
          board: [{ type: 'write', text: r`$5x = \ ?$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`How much does a notebook cost?`,
            choices: [r`$2000$ soums`, r`$2600$ soums`, r`$3500$ soums`, r`$2300$ soums`],
            answerIndex: 0,
            explanation: r`$5x = 10{,}000$, $\ x = 2000$. Check: a pen costs $3500$, $\ 3 \cdot 2000 + 2 \cdot 3500 = 6000 + 7000 = 13{,}000$ ✓. ($3500$ is the price of a pen, and $2600 = 13{,}000 : 5$ ignores the extra cost of the pen.)`,
          },
        },
      ],
    },
    /* 5. table */
    {
      materialLatex: r`In motion, work and cost problems, the quantities are related as $A = B \cdot C$: $s = v \cdot t$, $\ \text{work} = \text{rate} \cdot \text{time}$, $\ \text{cost} = \text{price} \cdot \text{quantity}$. We make a table: the rows are the participants, the columns are $v$, $t$, $s$.
\begin{example}
In $3$ hours downstream a boat covers the same distance as in $4$ hours upstream. The speed of the current is $2$ km/h. Find the boat's own speed.
\end{example}
\begin{solution}
Let $x$ km/h be the boat's own speed.
\begin{center}
\begin{tabular}{lccc}
 & $v$ & $t$ & $s$ \\
downstream & $x + 2$ & $3$ & $3(x + 2)$ \\
upstream & $x - 2$ & $4$ & $4(x - 2)$
\end{tabular}
\end{center}
The distances are equal: $3(x + 2) = 4(x - 2)$, $\ 3x + 6 = 4x - 8$, $\ x = 14$ km/h. Check: $3 \cdot 16 = 48 = 4 \cdot 12$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`In motion, work and cost problems, a table helps. In these problems one quantity is the product of the other two: distance equals speed times time. We write the participants in the rows and speed, time and distance in the columns. The boat problem: three hours downstream, four hours upstream, the current's speed is two. Let x be the boat's own speed.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [7, -2],
                [7, 4],
                [-7, 4],
              ],
            },
            { type: 'line', from: [-7, 2], to: [7, 2], color: GRAY },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'line', from: [-3, -2], to: [-3, 4], color: GRAY },
            { type: 'line', from: [0.5, -2], to: [0.5, 4], color: GRAY },
            { type: 'line', from: [3, -2], to: [3, 4], color: GRAY },
            { type: 'point', at: [-1.3, 3], label: 'v' },
            { type: 'point', at: [1.7, 3], label: 't' },
            { type: 'point', at: [5, 3], label: 's' },
            { type: 'point', at: [-6.5, 1], label: 'downstream' },
            { type: 'point', at: [-1.3, 1], label: 'x + 2' },
            { type: 'point', at: [1.7, 1], label: '3' },
            { type: 'point', at: [5, 1], label: '3(x + 2)' },
            { type: 'point', at: [-6.5, -1], label: 'upstream' },
            { type: 'point', at: [-1.3, -1], label: 'x − 2' },
            { type: 'point', at: [1.7, -1], label: '4' },
            { type: 'point', at: [5, -1], label: '4(x − 2)' },
            {
              type: 'write',
              text: r`$s = v \cdot t$: last column $= v \cdot t$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Which quantity is written twice? The distance — the boat covered the same route there and back. So we set the two expressions in the last column equal: three times x plus two equals four times x minus two. Expanding the brackets: x is fourteen kilometers per hour. Let's check: three times sixteen is forty-eight, four times twelve is forty-eight. Correct!`,
          board: [
            { type: 'write', text: 'The distances are equal:', color: BLUE },
            { type: 'formula', latex: r`3(x + 2) = 4(x - 2)` },
            {
              type: 'formula',
              latex: r`3x + 6 = 4x - 8 \;\Rightarrow\; x = 14 \text{ km/h}`,
            },
            { type: 'write', text: r`Check: $3 \cdot 16 = 48 = 4 \cdot 12$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Now you. Two cars leave at the same time from two cities three hundred kilometers apart and drive toward each other. One car is ten kilometers per hour faster than the other. They meet after three hours. Find the speed of the slower car. Here the total distance is written in two ways.`,
          board: [
            {
              type: 'write',
              text: r`$300$ km, toward each other, met after $3$ h`,
              color: BLUE,
            },
            { type: 'formula', latex: r`3x + 3(x + 10) = 300` },
          ],
          check: {
            question: r`The speed of the slower car:`,
            choices: [r`$50$ km/h`, r`$45$ km/h`, r`$55$ km/h`, r`$100$ km/h`],
            answerIndex: 1,
            explanation: r`$6x + 30 = 300$, $\ 6x = 270$, $\ x = 45$ km/h (the other is $55$). Check: $3 \cdot 45 + 3 \cdot 55 = 135 + 165 = 300$ ✓. $50 = 300 : 6$ ignores the difference in speeds.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The sum of three consecutive natural numbers is $72$. Find the numbers.
\end{example}
\begin{solution}
Let $x$ be the smallest: $x + (x + 1) + (x + 2) = 72$, $\ 3x + 3 = 72$, $\ x = 23$. The numbers are $23, 24, 25$.
\end{solution}
\begin{example}
A father is $40$ and his son is $10$. In how many years will the father be $3$ times as old as his son?
\end{example}
\begin{solution}
$40 + x = 3(10 + x)$, $\ x = 5$ years.
\end{solution}
\begin{example}
The first worker can do a job in $6$ hours, the second in $3$ hours. How many hours will it take them working together?
\end{example}
\begin{solution}
The whole job is $1$. The rates are $\frac{1}{6}$ and $\frac{1}{3}$ (of the job per hour). In $x$ hours: $\frac{x}{6} + \frac{x}{3} = 1$, $\ \frac{x}{2} = 1$, $\ x = 2$ hours.
\end{solution}
\begin{example}
A cyclist sets off at $12$ km/h. $2$ hours later a motorcyclist sets off after him at $36$ km/h. In how many hours will the motorcyclist catch up with the cyclist?
\end{example}
\begin{solution}
Let $t$ h be the motorcyclist's travel time; the cyclist's is $t + 2$. The distances are equal: $36t = 12(t + 2)$, $\ 24t = 24$, $\ t = 1$ h.
\end{solution}
\begin{example}[exam level]
If the students sit $2$ to a desk, $5$ students have no seat; if they sit $3$ to a desk, $4$ desks are left empty. How many students are in the class?
\end{example}
\begin{solution}
Let $x$ be the number of desks. The number of students in two ways: $2x + 5 = 3(x - 4)$, $\ 2x + 5 = 3x - 12$, $\ x = 17$. Students: $2 \cdot 17 + 5 = 39$. Check: $3 \cdot 13 = 39$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: the sum of three consecutive natural numbers is seventy-two. Let x be the smallest; the next ones are x plus one and x plus two. We write the sum in two ways: three x plus three — and seventy-two. x is twenty-three. The numbers are twenty-three, twenty-four, twenty-five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $x$ — the smallest: $x$, $x + 1$, $x + 2$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`x + (x + 1) + (x + 2) = 72 \;\Rightarrow\; 3x = 69 \;\Rightarrow\; x = 23`,
            },
            { type: 'write', text: r`Answer: $23, 24, 25$`, color: GREEN },
          ],
        },
        {
          say: r`The second: the father and son from the start of the lesson. We've already set up the equation: forty plus x equals three times ten plus x. Solve it yourself and choose the answer.`,
          board: [
            { type: 'write', text: r`2) $x$ years — the waiting time`, color: BLUE },
            { type: 'formula', latex: r`40 + x = 3(10 + x)` },
          ],
          check: {
            question: r`In how many years will the father be $3$ times as old as his son?`,
            choices: [r`in $5$ years`, r`in $10$ years`, r`in $15$ years`, r`in $20$ years`],
            answerIndex: 0,
            explanation: r`$40 + x = 30 + 3x$, $\ 2x = 10$, $\ x = 5$. Check: $45 = 3 \cdot 15$ ✓. (In $20$ years the father will be twice as old.)`,
          },
        },
        {
          say: r`The third is a work problem. The first worker can do a job in six hours, the second in three. We take the whole job as one. In an hour the first does one sixth of the job, the second one third. In x hours together: x sixths plus x thirds is the whole job, one. Half of x equals one — x is two hours.`,
          board: [
            {
              type: 'write',
              text: r`3) Work $= 1$; rates: $\frac{1}{6}$ and $\frac{1}{3}$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\frac{x}{6} + \frac{x}{3} = 1 \;\Rightarrow\; \frac{x}{2} = 1 \;\Rightarrow\; x = 2 \text{ h}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth is a catch-up problem. A cyclist sets off at twelve kilometers per hour, and two hours later a motorcyclist sets off after him at thirty-six. Let t be the motorcyclist's travel time; the cyclist rode two hours longer: t plus two. When they meet, they have covered the same distance: thirty-six t equals twelve times t plus two. t is one hour. Each of them covered thirty-six kilometers.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -1], to: [7, -1], color: GRAY },
            { type: 'point', at: [-7, -1], label: 'Start' },
            { type: 'point', at: [2.3, -1], label: '24 km' },
            { type: 'point', at: [7, -1], label: '36 km' },
            { type: 'line', from: [-7, 0], to: [7, 0], color: BLUE },
            { type: 'line', from: [-7, -2], to: [7, -2], color: RED },
            {
              type: 'write',
              text: r`4) Bicycle: $12(t + 2)$; motorcycle: $36t$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`36t = 12(t + 2) \;\Rightarrow\; 24t = 24 \;\Rightarrow\; t = 1 \text{ h}`,
            },
          ],
        },
        {
          say: r`And an exam-level problem. If the students sit two to a desk, five of them have no seat; if they sit three to a desk, four desks are left empty. Let x be the number of desks. We write the number of students in two ways: two x plus five — and three times x minus four. Find x, but read the question carefully: it asks for the number of students!`,
          board: [
            { type: 'write', text: r`5) $x$ — the number of desks`, color: BLUE },
            { type: 'formula', latex: r`2x + 5 = 3(x - 4)` },
          ],
          check: {
            question: r`How many students are in the class?`,
            choices: ['$17$', '$39$', '$29$', '$51$'],
            answerIndex: 1,
            explanation: r`$2x + 5 = 3x - 12$, $\ x = 17$ — that's the number of desks. Students: $2 \cdot 17 + 5 = 39$; check: $3 \cdot (17 - 4) = 39$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Answering the wrong question: in the desk problem $x = 17$ is the number of desks, but the question asks for the number of students ($39$). That's why we \emph{write down} what $x$ means and reread the question at the end.
\end{remark}
\begin{remark}[mistake 2]
Mixing units: if the speed is given in km/h and the time in minutes, then "$60 \cdot 40 = 2400$ km" is \emph{wrong}. First convert to the same units: $40$ minutes $= \frac{2}{3}$ of an hour, $\ 60 \cdot \frac{2}{3} = 40$ km.
\end{remark}
\begin{remark}[mistake 3]
Not checking the root against the meaning: the number of people, desks or objects must be a natural number; a speed, an age or a price must be positive. For example, if you get $x = 7.5$ students, the equation was set up incorrectly.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is answering the wrong question. In the desk problem we got x equals seventeen, and many people stop there. But seventeen is the desks, and the question asks for students! So always write down what x is, and reread the question at the end.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 17$ — the answer? ✗`, color: RED },
            {
              type: 'write',
              text: r`$x$ is the desks; the question asks for students: $39$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is mixing units. If the speed is given in kilometers per hour and the time in minutes, you can't just multiply them. First convert to the same units: twenty minutes is a third of an hour. The third mistake is not checking the root against the meaning. If you get seven and a half students or a negative speed, there's a mistake in the equation.`,
          board: [
            {
              type: 'write',
              text: r`$20$ min $= \frac{1}{3}$ h, $\ 40$ min $= \frac{2}{3}$ h`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
            { type: 'write', text: r`$x = 7.5$ students ✗ → check the equation`, color: RED },
            {
              type: 'write',
              text: 'Counts are natural numbers; speed, age, price are positive',
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. A train traveled for forty minutes at sixty kilometers per hour. How far did it go? Pay attention to the units.`,
          board: [
            {
              type: 'write',
              text: r`$v = 60$ km/h, $\ t = 40$ min, $\ s = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The distance covered in $40$ minutes at $60$ km/h:`,
            choices: [r`$2400$ km`, r`$40$ km`, r`$90$ km`, r`$24$ km`],
            answerIndex: 1,
            explanation: r`$40$ minutes $= \frac{40}{60} = \frac{2}{3}$ h, $\ s = 60 \cdot \frac{2}{3} = 40$ km. ($2400$ — the minutes weren't converted to hours; $90 = 60 : \frac{2}{3}$ — division instead of multiplication.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item After choosing the unknown, write down \emph{what} it means and in what units.
\item Express the other quantities in terms of $x$; in motion, work and cost problems, use a table.
\item Express one quantity in two ways and set them equal: a "total", a "distance", an "age", "work".
\item Check the root against the meaning and answer the question that was asked.
\end{itemize}
\textbf{Next topics:} problems solved with systems of equations (two unknowns), problems that lead to quadratic equations.`,
      steps: [
        {
          say: r`Let's sum up. To solve a word problem, first choose x and write down what it means. Express everything else in terms of x — in motion and work problems a table helps. Then write one quantity in two ways and set them equal. After solving the equation, check the answer against the meaning of the problem.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`1) $x$ — what is it?  2) Everything in terms of $x$` },
            { type: 'write', text: '3) One quantity — two expressions → equation', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: '4) Solve  5) Check and answer the question' },
          ],
        },
        {
          say: r`This plan works exactly the same way in problems with two unknowns, and later in problems that lead to quadratic equations. Word problems appear on the National Certificate exam every year — and all of them are solved with these five steps. Good luck!`,
          board: [
            { type: 'write', text: 'Next: problems with systems of equations' },
            { type: 'write', text: 'At the end, reread the question!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
