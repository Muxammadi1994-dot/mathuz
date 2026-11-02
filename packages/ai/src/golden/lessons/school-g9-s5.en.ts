import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

/** Grade 9. Coordinate geometry: equations of a straight line and a circle — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s5',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Coordinate geometry: equations of lines and circles',
    objectives: [
      'Use the formulas for the distance between two points and the midpoint of a segment',
      r`Find the equation of the line through two points in the form $y = mx + c$`,
      'Express the conditions for parallel and perpendicular lines using gradients',
      r`Derive the equation of a circle $(x - a)^2 + (y - b)^2 = r^2$ from the distance formula`,
      'Find the centre and radius of a circle by completing the square',
    ],
    prerequisites: [
      'The coordinate plane',
      'The linear function $y = mx + c$',
      'Pythagoras’ theorem',
      'Completing the square',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: distance and midpoint',
        goal: 'Refresh the basic formulas in coordinates',
        keyPoints: [
          r`$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ — from Pythagoras’ theorem`,
          r`Midpoint: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$`,
        ],
        exampleIdeas: ['$A(1, 2)$, $B(4, 6)$: $d = 5$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'The idea of describing a geometric shape with an equation',
        keyPoints: [
          'A tower sends a signal within a 5 km radius — which points are on the boundary?',
          'A computer "sees" a shape only through numbers',
        ],
        exampleIdeas: ['GPS, radar'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Points 5 units from the centre',
        goal: r`Let the student notice for themselves that $x^2 + y^2 = 25$`,
        keyPoints: ['$(5, 0)$, $(3, 4)$, $(0, 5)$, $(-4, 3)$', r`For each one $x^2 + y^2 = 25$`],
        exampleIdeas: [r`$9 + 16 = 25$`],
      },
      {
        id: 'line',
        kind: 'define',
        title: 'The equation of a straight line',
        goal: 'Gradient, the equation through two points, parallel and perpendicular lines',
        keyPoints: [
          r`$m = \frac{y_2 - y_1}{x_2 - x_1}$, $c = y_1 - mx_1$`,
          r`Parallel: $m_1 = m_2$; perpendicular: $m_1 m_2 = -1$`,
          'General form: $Ax + By + C = 0$',
        ],
        exampleIdeas: ['$A(1, 2)$, $B(2, 5)$: $y = 3x - 1$'],
      },
      {
        id: 'circle',
        kind: 'theorem',
        title: 'The equation of a circle',
        goal: 'Derive the equation from the distance formula; the completing-the-square method',
        keyPoints: [
          r`$(x - a)^2 + (y - b)^2 = r^2$`,
          r`Completing the square in $x^2 + y^2 + Dx + Ey + F = 0$`,
          'Position of a point: compare its distance with $r$',
        ],
        exampleIdeas: [r`$(x + 1)^2 + (y - 2)^2 = 9$: centre $(-1, 2)$, $r = 3$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'Step by step: line → perpendicular → circle → completing the square → intersection',
        keyPoints: [
          'The line through two points',
          'A perpendicular line',
          'A circle from its centre and a point',
          'Intersection of a line and a circle',
        ],
        exampleIdeas: [
          '$A(-1, 5)$, $B(3, -3)$: $y = -2x + 3$',
          r`$y = -\frac{1}{2}x + 4$`,
          r`$(x - 2)^2 + (y + 3)^2 = 25$`,
          '$(3, 4)$ and $(-4, -3)$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they happen',
        keyPoints: [
          'Getting the signs of the centre wrong',
          'Taking $r^2$ as $r$',
          'Mixing up the order of subtraction in the gradient',
        ],
        exampleIdeas: [r`in $(x + 3)^2$, $a = -3$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key ideas together and link them to the next topics',
        keyPoints: [
          r`The equation of a straight line is $y = mx + c$, where from two points $m = \frac{y_2 - y_1}{x_2 - x_1}$; parallel lines have $m_1 = m_2$, perpendicular lines have $m_1 m_2 = -1$.`,
          r`The equation of a circle with centre $(a, b)$ and radius $r$ is $(x - a)^2 + (y - b)^2 = r^2$ — another way of writing the distance formula (Pythagoras’ theorem).`,
          r`Coordinate geometry turns a geometric problem into algebraic equations: for example, the intersection points of a line and a circle are found by solving a system.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`On the coordinate plane, the distance between the points $A(x_1, y_1)$ and $B(x_2, y_2)$ comes from Pythagoras' theorem: the legs are $|x_2 - x_1|$ and $|y_2 - y_1|$, and the hypotenuse is $AB$.
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
The coordinates of the midpoint of $AB$ are the means of the coordinates of the endpoints:
\[ M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right). \]
\begin{example}
$A(1, 2)$, $B(4, 6)$: $AB = \sqrt{3^2 + 4^2} = 5$, midpoint $M(2.5, 4)$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we're learning to solve geometry problems with algebra — this is called coordinate geometry. First let's remember the distance between the points $A(1, 2)$ and $B(4, 6)$. Between them there's a right-angled triangle with legs 3 and 4.`,
          board: [
            { type: 'write', text: 'The distance formula', color: BLUE },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 2],
                [4, 2],
                [4, 6],
              ],
            },
            pt([1, 2], 'A'),
            pt([4, 6], 'B'),
            { type: 'formula', latex: r`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}` },
            { type: 'write', text: r`$AB = \sqrt{3^2 + 4^2} = 5$`, color: GREEN },
          ],
        },
        {
          say: r`The midpoint is even simpler: we take the mean of the coordinates. Come on, check for yourself: where is the midpoint of the segment joining $(-2, 3)$ and $(4, -1)$?`,
          board: [
            {
              type: 'formula',
              latex: r`M\left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)`,
            },
          ],
          check: {
            question: r`What is the midpoint of the segment between $(-2, 3)$ and $(4, -1)$?`,
            choices: ['$(1, 1)$', '$(3, 2)$', '$(1, 2)$', '$(2, 1)$'],
            answerIndex: 0,
            explanation: r`$x = \frac{-2 + 4}{2} = 1$, $y = \frac{3 + (-1)}{2} = 1$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A mobile phone tower stands at the origin and sends a signal within a radius of $5$ km. How can we describe all the points on the edge of the signal? Along which straight road does a traveller move to enter the signal zone?
\end{example}
A computer, GPS or radar "sees" a shape not as a picture but as an \emph{equation}: a point belongs to the shape if its coordinates satisfy the equation. Today we'll write the equations of a straight line and a circle.`,
      steps: [
        {
          say: r`A real-life question. A phone tower is at the origin, and it sends a signal within a 5-kilometre radius. The edge of the signal is a circle. But a GPS navigator doesn't see pictures — it only works with numbers. How do we "explain" a circle to it?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tower: radius 5 km', color: BLUE },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            pt([0, 0], 'O'),
          ],
        },
        {
          say: r`The answer is — with an equation! A point lies on the shape if its coordinates satisfy the equation. Today we'll learn to write the equations of two key shapes — a straight line and a circle.`,
          board: [
            { type: 'write', text: 'Shape = equation', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Equations of a line and a circle' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's find points with whole-number coordinates that are $5$ units from the centre $O(0, 0)$:
\begin{center}
\begin{tabular}{ccc}
Point & $x^2 + y^2$ & $OM$ \\
$(5, 0)$ & $25 + 0 = 25$ & $5$ \\
$(3, 4)$ & $9 + 16 = 25$ & $5$ \\
$(0, 5)$ & $0 + 25 = 25$ & $5$ \\
$(-4, 3)$ & $16 + 9 = 25$ & $5$
\end{tabular}
\end{center}
By the distance formula $OM = \sqrt{x^2 + y^2}$. Squaring the condition $OM = 5$ gives $x^2 + y^2 = 25$: \emph{all} the points of the circle, and only they, satisfy this equation.`,
      steps: [
        {
          say: r`Let's find them ourselves. Which points are 5 units from the centre? $(5, 0)$ and $(0, 5)$ — obviously. Also $(3, 4)$: the distance is the square root of 9 plus 16, which is 5. And $(-4, 3)$ too!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            pt([5, 0], '(5, 0)'),
            pt([3, 4], '(3, 4)'),
            pt([0, 5], '(0, 5)'),
            pt([-4, 3], '(-4, 3)'),
          ],
        },
        {
          say: r`Now let's work out $x^2 + y^2$ for each point. 25 plus 0, 9 plus 16, 16 plus 9 — 25 every time! That's no coincidence: if the distance is 5, the distance squared is 25.`,
          board: [
            { type: 'write', text: r`$5^2 + 0^2 = 25$` },
            { type: 'write', text: r`$3^2 + 4^2 = 25$` },
            { type: 'write', text: r`$(-4)^2 + 3^2 = 25$` },
            { type: 'write', text: r`$x^2 + y^2 = 25$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`So we've found the equation of the circle: $x^2 + y^2 = 25$. Now check: which of these points lies on this circle?`,
          board: [{ type: 'write', text: r`Which point is on $x^2 + y^2 = 25$?`, color: BLUE }],
          check: {
            question: r`Which point lies on the circle $x^2 + y^2 = 25$?`,
            choices: ['$(-3, -4)$', '$(2, 4)$', '$(5, 5)$', '$(1, 4)$'],
            answerIndex: 0,
            explanation: r`$(-3)^2 + (-4)^2 = 9 + 16 = 25$ ✓. The others: $4 + 16 = 20$, $25 + 25 = 50$, $1 + 16 = 17$.`,
          },
        },
      ],
    },
    /* 4. line */
    {
      materialLatex: r`\begin{definition}
An equation of the form $y = mx + c$ is called the \textbf{equation of a straight line}; $m$ is the \textbf{gradient} (slope) and $c$ is the $y$-intercept — where the line crosses the $y$-axis. General form: $Ax + By + C = 0$.
\end{definition}
For the straight line through $A(x_1, y_1)$ and $B(x_2, y_2)$ ($x_1 \ne x_2$):
\[ m = \frac{y_2 - y_1}{x_2 - x_1}, \qquad c = y_1 - mx_1. \]
\begin{property}
The lines $y = m_1 x + c_1$ and $y = m_2 x + c_2$ are \textbf{parallel} $\iff$ $m_1 = m_2$, $c_1 \ne c_2$; \textbf{perpendicular} $\iff$ $m_1 m_2 = -1$.
\end{property}
\begin{remark}
A vertical line is written as $x = k$; it has no gradient.
\end{remark}`,
      steps: [
        {
          say: r`First, the straight line. Its equation is $y = mx + c$. Here $m$ is the gradient of the line: it tells us how much $y$ changes when $x$ increases by one. And $c$ is the point where the line crosses the $y$-axis.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The equation of a straight line', color: BLUE },
            { type: 'formula', latex: r`y = mx + c` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`m = \frac{y_2 - y_1}{x_2 - x_1}, \quad c = y_1 - mx_1` },
          ],
        },
        {
          say: r`Example: the line through $A(1, 2)$ and $B(2, 5)$. For $m$, we divide the difference in $y$ by the difference in $x$: 3. Then $c = 2 - 3 \cdot 1 = -1$. The equation is $y = 3x - 1$. On the graph, both points lie on the line.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '3*x - 1', color: BLUE },
            pt([1, 2], 'A'),
            pt([2, 5], 'B'),
            { type: 'write', text: r`$m = \frac{5 - 2}{2 - 1} = 3$, $c = 2 - 3 = -1$` },
            { type: 'write', text: r`$y = 3x - 1$`, color: GREEN },
          ],
        },
        {
          say: r`How two lines sit relative to each other depends on their gradients. If the gradients are equal, the lines are parallel. If their product is minus one, they're perpendicular. For example, a line perpendicular to $m = 2$ has gradient $-\frac{1}{2}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Parallel: $m_1 = m_2$`, color: BLUE },
            { type: 'write', text: r`Perpendicular: $m_1 \cdot m_2 = -1$`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'plot', expr: '2*x - 3', color: BLUE },
            { type: 'plot', expr: '-0.5*x + 4', color: RED },
          ],
          check: {
            question: r`What is the gradient of the line through $(0, 1)$ and $(2, 7)$?`,
            choices: ['$3$', r`$\frac{1}{3}$`, '$4$', '$-3$'],
            answerIndex: 0,
            explanation: r`$m = \frac{7 - 1}{2 - 0} = \frac{6}{2} = 3$.`,
          },
        },
      ],
    },
    /* 5. circle */
    {
      materialLatex: r`\begin{theorem}
The equation of the circle with centre $C(a, b)$ and radius $r$ is:
\[ (x - a)^2 + (y - b)^2 = r^2. \]
\end{theorem}
\begin{proof}
A point $M(x, y)$ lies on the circle $\iff$ $CM = r$. By the distance formula $CM = \sqrt{(x - a)^2 + (y - b)^2}$. Both sides are non-negative, so we square: $(x - a)^2 + (y - b)^2 = r^2$.
\end{proof}
\begin{rule}
In an equation of the form $x^2 + y^2 + Dx + Ey + F = 0$ we complete the square in $x$ and in $y$. For example:
\[ x^2 - 4x + y^2 + 6y = 12 \;\Rightarrow\; (x - 2)^2 + (y + 3)^2 = 12 + 4 + 9 = 25. \]
Centre $(2, -3)$, $r = 5$.
\end{rule}
\begin{remark}
For a point $M$ work out $d = CM$: $d < r$ — inside the circle, $d = r$ — on the circle, $d > r$ — outside.
\end{remark}`,
      steps: [
        {
          say: r`Now the general case: the centre isn't at the origin but at the point $C(a, b)$. A point $M(x, y)$ lies on the circle if the distance $CM$ equals $r$. We write the distance formula and square it — and there's the equation of the circle!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$M(x, y)$ on the circle $\iff CM = r$` },
            { type: 'write', text: r`$\sqrt{(x - a)^2 + (y - b)^2} = r$` },
            { type: 'formula', latex: r`(x - a)^2 + (y - b)^2 = r^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $(x + 1)^2 + (y - 2)^2 = 9$. Careful: $x + 1$ is $x - (-1)$, so the x-coordinate of the centre is minus one. The centre is $(-1, 2)$, and the radius is the square root of 9 — that's 3. Let's draw it.`,
          board: [
            { type: 'axes' },
            { type: 'circle', center: [-1, 2], r: 3 },
            pt([-1, 2], 'C'),
            { type: 'write', text: r`$(x + 1)^2 + (y - 2)^2 = 9$` },
            { type: 'write', text: r`Centre $(-1, 2)$, $r = 3$`, color: GREEN },
          ],
        },
        {
          say: r`If the equation is given with the brackets expanded, we complete the square. Add 4 to $x^2 - 4x$ and we get $(x - 2)^2$; add 9 to $y^2 + 6y$ and we get $(y + 3)^2$. Don't forget to add those numbers to the right-hand side too!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + y^2 - 4x + 6y - 12 = 0$`, color: BLUE },
            { type: 'write', text: r`$(x^2 - 4x + 4) + (y^2 + 6y + 9) = 12 + 4 + 9$` },
            { type: 'write', text: r`$(x - 2)^2 + (y + 3)^2 = 25$`, color: GREEN },
          ],
          check: {
            question: r`What are the centre and radius of the circle $(x - 4)^2 + (y + 5)^2 = 49$?`,
            choices: [r`$(4, -5)$, $r = 7$`, r`$(-4, 5)$, $r = 7$`, r`$(4, -5)$, $r = 49$`],
            answerIndex: 0,
            explanation: r`From $(x - a)^2$, $a = 4$; from $(y + 5)^2 = (y - (-5))^2$, $b = -5$; $r = \sqrt{49} = 7$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the equation of the straight line through $A(-1, 5)$ and $B(3, -3)$.
\end{example}
\begin{solution}
$m = \frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2$, $c = 5 - (-2)(-1) = 3$. Answer: $y = -2x + 3$.
\end{solution}
\begin{example}
Find the equation of the straight line through $M(2, 3)$ that is perpendicular to $y = 2x + 1$.
\end{example}
\begin{solution}
$m = -\frac{1}{2}$, $c = 3 - \left(-\frac{1}{2}\right)\cdot 2 = 4$. Answer: $y = -\frac{1}{2}x + 4$.
\end{solution}
\begin{example}
Find the equation of the circle with centre $C(2, -3)$ that passes through $P(5, 1)$.
\end{example}
\begin{solution}
$r^2 = CP^2 = (5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25$. Answer: $(x - 2)^2 + (y + 3)^2 = 25$.
\end{solution}
\begin{example}[exam level]
Find the points where the line $y = x + 1$ meets the circle $x^2 + y^2 = 25$.
\end{example}
\begin{solution}
Substitute for $y$: $x^2 + (x + 1)^2 = 25 \Rightarrow 2x^2 + 2x - 24 = 0 \Rightarrow x^2 + x - 12 = 0$, $x_1 = 3$, $x_2 = -4$. Answer: $(3, 4)$ and $(-4, -3)$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: the line through $A(-1, 5)$ and $B(3, -3)$. For $m$: the difference in $y$ is minus 8, the difference in $x$ is 4, so $m = -2$. We find $c$ using point $A$: 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $A(-1, 5)$, $B(3, -3)$`, color: BLUE },
            { type: 'write', text: r`$m = \frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2$` },
            { type: 'write', text: r`$c = 5 - (-2)\cdot(-1) = 3$` },
            { type: 'write', text: r`$y = -2x + 3$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 3', color: GREEN },
            pt([-1, 5], 'A'),
            pt([3, -3], 'B'),
          ],
        },
        {
          say: r`The second: the line through $M(2, 3)$ perpendicular to $y = 2x + 1$. Since it's perpendicular, $m \cdot 2 = -1$, so $m = -\frac{1}{2}$. Now you find $c$!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $M(2, 3)$, $\perp\ y = 2x + 1$`, color: BLUE },
            { type: 'write', text: r`$m \cdot 2 = -1 \Rightarrow m = -\frac{1}{2}$` },
            { type: 'write', text: r`$3 = -\frac{1}{2}\cdot 2 + c$` },
          ],
          check: {
            question: r`The line $y = -\frac{1}{2}x + c$ passes through $M(2, 3)$. What is $c$?`,
            choices: ['$4$', '$2$', '$3$', '$-4$'],
            answerIndex: 0,
            explanation: r`$3 = -\frac{1}{2}\cdot 2 + c = -1 + c$, so $c = 4$: $y = -\frac{1}{2}x + 4$.`,
          },
        },
        {
          say: r`The third is a circle. The centre is $C(2, -3)$, and the circle passes through $P(5, 1)$. The radius is the distance $CP$. Its square: 3 squared plus 4 squared — 25. The equation is ready!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $C(2, -3)$, $P(5, 1)$`, color: BLUE },
            { type: 'write', text: r`$r^2 = (5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25$` },
            { type: 'write', text: r`$(x - 2)^2 + (y + 3)^2 = 25$`, color: GREEN },
            { type: 'axes' },
            { type: 'circle', center: [2, -3], r: 5 },
            pt([2, -3], 'C'),
            pt([5, 1], 'P'),
          ],
        },
        {
          say: r`Here's the interesting part: this circle is exactly the same as the equation $x^2 + y^2 - 4x + 6y - 12 = 0$ we completed the square on earlier! One circle can be written in two different forms. Now you try.`,
          board: [{ type: 'write', text: r`$= x^2 + y^2 - 4x + 6y - 12 = 0$` }],
          check: {
            question: r`What is the radius of the circle $x^2 + y^2 + 2x - 8y + 8 = 0$?`,
            choices: ['$3$', '$9$', r`$\sqrt{8}$`, '$5$'],
            answerIndex: 0,
            explanation: r`$(x + 1)^2 + (y - 4)^2 = -8 + 1 + 16 = 9$, so $r = 3$.`,
          },
        },
        {
          say: r`And an exam problem: where does the line $y = x + 1$ cross the circle $x^2 + y^2 = 25$? An intersection point satisfies both equations — so we set up a system and substitute for $y$. We get a quadratic equation.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\begin{cases} y = x + 1 \\ x^2 + y^2 = 25 \end{cases}` },
            { type: 'write', text: r`$x^2 + (x + 1)^2 = 25$` },
            { type: 'write', text: r`$2x^2 + 2x - 24 = 0$` },
            { type: 'write', text: r`$x^2 + x - 12 = 0$` },
          ],
        },
        {
          say: r`By Vieta's theorem the roots are 3 and minus 4. The matching $y$ values are 4 and minus 3. Look at the graph: the line crosses the circle at exactly these two points. Algebra answered a geometry question!`,
          board: [
            { type: 'write', text: r`$x_1 = 3,\ x_2 = -4$` },
            { type: 'write', text: r`$(3, 4)$ and $(-4, -3)$`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'plot', expr: 'x + 1', color: RED },
            pt([3, 4], 'P'),
            pt([-4, -3], 'Q'),
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Getting the signs of the centre wrong: for $(x + 3)^2 + (y - 1)^2 = 16$ the centre is \emph{not} $(3, -1)$. The equation is $(x - (-3))^2 + (y - 1)^2 = 4^2$, so the centre is $(-3, 1)$.
\end{remark}
\begin{remark}[Mistake 2]
Taking $r^2$ as $r$: in $(x - 1)^2 + y^2 = 16$, $r = 4$, not $16$.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up the order of subtraction in the gradient: for $A(1, 2)$, $B(3, 8)$, $m = \frac{8 - 2}{1 - 3} = -3$ is \emph{wrong}. Use the same order on top and bottom: $m = \frac{8 - 2}{3 - 1} = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first is the sign of the centre. People see $(x + 3)^2$ and say the x-coordinate of the centre is 3. But the formula has a minus: $x + 3 = x - (-3)$. So the x-coordinate is minus 3!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x + 3)^2 + (y - 1)^2 = 16$`, color: BLUE },
            { type: 'write', text: r`Centre $(3, -1)$ ✗`, color: RED },
            { type: 'write', text: r`Centre $(-3, 1)$, $r = 4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Mistake two: taking the number on the right as the radius. It's the radius squared! If it's 16, the radius is 4. Mistake three: mixing up the order of the points on the top and bottom of $m$ — that ruins the sign.`,
          board: [
            { type: 'write', text: r`$r^2 = 16 \Rightarrow r = 4$, not $16$!`, color: RED },
            {
              type: 'write',
              text: r`$m = \frac{8 - 2}{1 - 3}$ ✗ $\quad m = \frac{8 - 2}{3 - 1} = 3$ ✓`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now let's check: without falling into these traps, find the centre and radius of this circle.`,
          board: [{ type: 'write', text: r`$(x - 3)^2 + (y + 4)^2 = 16$`, color: BLUE }],
          check: {
            question: r`What are the centre and radius of the circle $(x - 3)^2 + (y + 4)^2 = 16$?`,
            choices: [
              r`$(3, -4)$, $r = 4$`,
              r`$(-3, 4)$, $r = 4$`,
              r`$(3, -4)$, $r = 16$`,
              r`$(3, 4)$, $r = 4$`,
            ],
            answerIndex: 0,
            explanation: r`$a = 3$, $b = -4$ (because $y + 4 = y - (-4)$), $r = \sqrt{16} = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Distance: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; the midpoint is the mean of the coordinates.
\item Straight line: $y = mx + c$, $m = \frac{y_2 - y_1}{x_2 - x_1}$; parallel — $m_1 = m_2$, perpendicular — $m_1 m_2 = -1$.
\item Circle: $(x - a)^2 + (y - b)^2 = r^2$; from an expanded equation, complete the square.
\item Intersection points are the solutions of a system of equations.
\end{itemize}
\textbf{Coming up next:} the distance from a point to a line $d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$, vectors and transformations in coordinates.`,
      steps: [
        {
          say: r`Let's sum up. The equation of a straight line is $y = mx + c$, and the gradient is found from two points. Parallel lines have equal gradients; for perpendicular lines the product is minus one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`y = mx + c, \quad m = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'write', text: r`$\parallel$: $m_1 = m_2$ · $\perp$: $m_1 m_2 = -1$` },
          ],
        },
        {
          say: r`The equation of a circle is just another way of writing the distance formula — Pythagoras' theorem again. Coordinate geometry turns geometry into algebra. Now do the exercises — good luck!`,
          board: [
            { type: 'formula', latex: r`(x - a)^2 + (y - b)^2 = r^2` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Next: point-to-line distance, transformations' },
          ],
        },
      ],
    },
  ],
};
