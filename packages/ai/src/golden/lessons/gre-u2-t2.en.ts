import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

const QC = [
  'Quantity A is greater',
  'Quantity B is greater',
  'The two quantities are equal',
  'The relationship cannot be determined',
];

/** GRE Quantitative. Coordinate geometry: the coordinate plane, slope, distance and midpoint, equations of lines, intercepts, parallel and perpendicular lines, intersections — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u2-t2',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Coordinate geometry (GRE Quantitative)',
    objectives: [
      'Locate points and read the signs of coordinates in the four quadrants',
      'Compute slope, distance and midpoint from two points',
      'Write and read equations of lines, find intercepts and intersection points',
      'Use slopes of parallel and perpendicular lines',
      'Avoid GRE traps: flipped slope, sign errors with negative coordinates, reciprocal instead of negative reciprocal',
    ],
    prerequisites: ['Linear equations and systems', 'Square roots', 'The Pythagorean theorem'],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'The coordinate plane on the GRE',
        goal: 'Recall the axes, the quadrants and the signs of coordinates',
        keyPoints: [
          'A point is $(x, y)$',
          'Quadrants I to IV counterclockwise; signs $(+,+)$, $(-,+)$, $(-,-)$, $(+,-)$',
          'GRE figures are not necessarily drawn to scale',
        ],
        exampleIdeas: ['$(3, 2)$ in I', '$(-3, 5)$ in II'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A comparison decided by quadrants',
        goal: 'Show that the position of a point alone can answer a Quantitative Comparison',
        keyPoints: ['In quadrant II, $x < 0 < y$'],
        exampleIdeas: ['$(a, b)$ in quadrant II; A: $a$, B: $b$'],
      },
      {
        id: 'formulas',
        kind: 'define',
        title: 'Slope, distance and midpoint',
        goal: 'Define the slope and derive the distance formula from the Pythagorean theorem',
        keyPoints: [
          '$m = \\frac{y_2 - y_1}{x_2 - x_1}$',
          '$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$',
          'Midpoint $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$',
        ],
        exampleIdeas: ['$(1, 1)$ to $(5, 4)$: $d = 5$', '$(-1, 2)$ to $(5, 10)$: $d = 10$'],
      },
      {
        id: 'lines',
        kind: 'method',
        title: 'Equations of lines and intercepts',
        goal: 'Move between slope-intercept and standard form and find the intercepts',
        keyPoints: [
          '$y = mx + b$: slope $m$, $y$-intercept $b$',
          'Point-slope: $y - y_1 = m(x - x_1)$',
          '$x$-intercept: put $y = 0$; $y$-intercept: put $x = 0$',
        ],
        exampleIdeas: ['$2x + 3y = 12$: slope $-\\frac{2}{3}$, intercepts $(6, 0)$, $(0, 4)$'],
      },
      {
        id: 'parallel',
        kind: 'theorem',
        title: 'Parallel and perpendicular lines',
        goal: 'Use equal slopes for parallel lines and negative reciprocal slopes for perpendicular lines',
        keyPoints: [
          'Parallel: $m_1 = m_2$',
          'Perpendicular: $m_1 m_2 = -1$',
          'Horizontal lines have slope $0$; vertical lines have no slope',
        ],
        exampleIdeas: ['perpendicular to $y = 2x + 1$ through $(4, 1)$: $y = -\\frac{1}{2}x + 3$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hardest',
        goal: 'A ladder: slope, a missing endpoint, an intersection, a triangle area, a QC on intercepts, a point on a line',
        keyPoints: [
          'Slope from two points',
          'Midpoint backwards',
          'Intersection = system',
          'Area of the triangle cut off by a line',
          'QC: compare intercepts',
          'Points on a line differ by the slope',
        ],
        exampleIdeas: [
          '$(-2, 5)$, $(4, -7)$: $m = -2$',
          'midpoint $(3, -1)$, $A(-1, 4)$: $B(7, -6)$',
          '$y = x + 1$ and $y = -2x + 7$ meet at $(2, 3)$',
          '$2x + 3y = 12$ and the axes: area $12$',
          'line through $(1, 3)$ and $(4, -3)$',
          '$(a, b)$, $(a + 2, c)$ on $y = 3x - 2$: $c - b = 6$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps in coordinate geometry',
        goal: 'See the classic errors and how to avoid them',
        keyPoints: [
          'Run over rise instead of rise over run',
          'Sign errors when subtracting negative coordinates',
          'Reciprocal instead of negative reciprocal',
          'Mixing up slope $0$ and undefined slope',
        ],
        exampleIdeas: [
          '$y_2 - y_1 = 4 - (-2) = 6$',
          'perpendicular to slope $\\frac{2}{3}$: $-\\frac{3}{2}$',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the coordinate toolkit and say what to drill next',
        keyPoints: [
          'The signs of the coordinates tell the quadrant, and slope is rise over run, $m = \\frac{y_2 - y_1}{x_2 - x_1}$, computed in the same order on top and bottom.',
          'The distance between two points is the Pythagorean theorem on the coordinate differences, and the midpoint is the average of the coordinates.',
          'A line $y = mx + b$ is read off by its slope and intercepts; parallel lines have equal slopes, perpendicular lines have slopes with product $-1$, and intersection points are solutions of a system.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Two perpendicular number lines, the $x$-axis and the $y$-axis, meet at the origin $O(0, 0)$. Every point is given by an ordered pair $(x, y)$. The axes divide the plane into four quadrants, numbered counterclockwise:
\begin{itemize}
\item I: $x > 0$, $y > 0$; \quad II: $x < 0$, $y > 0$;
\item III: $x < 0$, $y < 0$; \quad IV: $x > 0$, $y < 0$.
\end{itemize}
Points on the axes belong to no quadrant.
\end{definition}
\begin{remark}
GRE figures are not necessarily drawn to scale, but coordinate grids usually are; still, compute rather than measure.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Coordinate geometry questions on the GRE join algebra and geometry. The basics: two axes, the origin, and a point given as $(x, y)$ — first how far right, then how far up. Look at the four points on the board.`,
          board: [
            { type: 'axes' },
            { type: 'point', at: [3, 2], label: 'A(3, 2)' },
            { type: 'point', at: [-4, 1], label: 'B(-4, 1)' },
            { type: 'point', at: [-2, -3], label: 'C(-2, -3)' },
            { type: 'point', at: [5, -4], label: 'D(5, -4)' },
          ],
        },
        {
          say: r`The quadrants go counterclockwise from the upper right. In quadrant I both coordinates are positive; in II $x$ is negative and $y$ positive; in III both are negative; in IV $x$ is positive and $y$ negative. A point on an axis lies in no quadrant.`,
          board: [
            { type: 'write', text: r`I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Quick warm-up. Read the signs of the coordinates, not the picture: which sign does $x$ have, and which does $y$ have?`,
          board: [{ type: 'write', text: r`$(-3, 5)$: which quadrant?`, color: BLUE }],
          check: {
            question: r`In which quadrant does the point $(-3, 5)$ lie?`,
            choices: ['II', 'I', 'III', 'IV'],
            answerIndex: 0,
            explanation: r`$x = -3 < 0$ and $y = 5 > 0$: signs $(-,+)$, quadrant II.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Quantitative Comparison]
The point $(a, b)$ lies in quadrant II. Quantity A: $a$. Quantity B: $b$.
\end{example}
\begin{solution}
In quadrant II, $a < 0$ and $b > 0$, so $a < b$ for every such point. Quantity B is greater. No numbers are needed — only signs.
\end{solution}`,
      steps: [
        {
          say: r`A typical GRE comparison: the point $(a, b)$ is in quadrant II. Quantity A is $a$, Quantity B is $b$. There are no numbers at all. Can we still decide?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [-4, 3], label: '(a, b)' },
            { type: 'write', text: r`$(a, b)$ in II. A: $a$, B: $b$`, color: BLUE },
          ],
        },
        {
          say: r`Yes! In quadrant II, $a$ is negative and $b$ is positive. Every negative number is less than every positive one, so B is greater, whatever the exact point. Signs of coordinates are often all a QC needs.`,
          board: [
            { type: 'write', text: r`$a < 0 < b$ → B is greater`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. formulas */
    {
      materialLatex: r`\begin{definition}
The \textbf{slope} of the line through $(x_1, y_1)$ and $(x_2, y_2)$, $x_1 \ne x_2$, is
\[ m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\text{rise}}{\text{run}}. \]
\end{definition}
\begin{theorem}[distance and midpoint]
\[ d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right). \]
\end{theorem}
\begin{proof}
The horizontal leg of the right triangle with hypotenuse $PQ$ is $|x_2 - x_1|$ and the vertical leg is $|y_2 - y_1|$; apply the Pythagorean theorem.
\end{proof}
\begin{example}
$P(1, 1)$, $Q(5, 4)$: legs $4$ and $3$, $d = \sqrt{16 + 9} = 5$; slope $\frac{3}{4}$; midpoint $(3, 2.5)$.
\end{example}`,
      steps: [
        {
          say: r`Take two points, $P(1, 1)$ and $Q(5, 4)$. Draw the right triangle under the segment: the run is $5 - 1 = 4$, the rise is $4 - 1 = 3$. Slope is rise over run: $\frac{3}{4}$. And the distance is the hypotenuse: $\sqrt{16 + 9} = 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 1],
                [5, 1],
                [5, 4],
              ],
              labels: ['P', 'R', 'Q'],
            },
            {
              type: 'write',
              text: r`run $= 4$, rise $= 3$: $m = \frac{3}{4}$, $d = 5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`So the formulas are just this picture. Slope: difference of $y$'s over difference of $x$'s, in the same order. Distance: Pythagoras. Midpoint: the average of the coordinates. With awkward numbers, the calculator's square-root key finishes the distance.`,
          board: [
            { type: 'formula', latex: r`m = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'formula', latex: r`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}` },
            {
              type: 'formula',
              latex: r`M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn. Find the two differences first: 6 and 8. Does that remind you of a famous right triangle?`,
          board: [{ type: 'write', text: r`$(-1, 2)$ and $(5, 10)$: distance?`, color: BLUE }],
          check: {
            question: r`What is the distance between the points $(-1, 2)$ and $(5, 10)$?`,
            choices: [r`$10$`, r`$14$`, r`$\sqrt{52}$`, r`$8$`],
            answerIndex: 0,
            explanation: r`$\sqrt{(5 - (-1))^2 + (10 - 2)^2} = \sqrt{36 + 64} = \sqrt{100} = 10$ — a $6$-$8$-$10$ triangle. The choice $14$ adds the legs.`,
          },
        },
      ],
    },
    /* 4. lines */
    {
      materialLatex: r`\begin{rule}[forms of a line]
\begin{itemize}
\item slope-intercept form $y = mx + b$: slope $m$, $y$-intercept $b$;
\item point-slope form $y - y_1 = m(x - x_1)$ through $(x_1, y_1)$;
\item standard form $Ax + By = C$: solve for $y$ to read the slope $-\frac{A}{B}$.
\end{itemize}
The $x$-intercept is found by putting $y = 0$, the $y$-intercept by putting $x = 0$.
\end{rule}
\begin{example}
$2x + 3y = 12$: $y = -\frac{2}{3}x + 4$, slope $-\frac{2}{3}$. Intercepts: $x = 0 \Rightarrow y = 4$; $y = 0 \Rightarrow x = 6$.
\end{example}`,
      steps: [
        {
          say: r`Lines. The most readable form is $y = mx + b$: $m$ is the slope, $b$ is where the line crosses the $y$-axis. If you know a point and the slope, start from point-slope form, $y - y_1 = m(x - x_1)$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`y = mx + b` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`y - y_1 = m(x - x_1)` },
          ],
        },
        {
          say: r`The GRE often gives standard form, like $2x + 3y = 12$. For the intercepts, cover one variable: $x = 0$ gives $y = 4$, $y = 0$ gives $x = 6$. For the slope, solve for $y$: $y = -\frac{2}{3}x + 4$. Look at the graph — down 2 for every 3 to the right.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '(12 - 2*x)/3', color: BLUE },
            { type: 'point', at: [0, 4], label: '(0, 4)' },
            { type: 'point', at: [6, 0], label: '(6, 0)' },
            {
              type: 'write',
              text: r`$2x + 3y = 12 \Rightarrow y = -\frac{2}{3}x + 4$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. Solve for $y$ and read the coefficient of $x$. Be careful with the minus sign in front of $4y$.`,
          board: [{ type: 'write', text: r`$3x - 4y = 8$: slope?`, color: BLUE }],
          check: {
            question: r`What is the slope of the line $3x - 4y = 8$?`,
            choices: [r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`, r`$3$`, r`$-2$`],
            answerIndex: 0,
            explanation: r`$-4y = -3x + 8$, so $y = \frac{3}{4}x - 2$: slope $\frac{3}{4}$. The choice $-2$ is the $y$-intercept.`,
          },
        },
      ],
    },
    /* 5. parallel and perpendicular */
    {
      materialLatex: r`\begin{theorem}
Two non-vertical lines with slopes $m_1$ and $m_2$ are
\begin{itemize}
\item parallel if and only if $m_1 = m_2$ (and they are different lines);
\item perpendicular if and only if $m_1 m_2 = -1$, that is $m_2 = -\frac{1}{m_1}$.
\end{itemize}
A horizontal line $y = c$ has slope $0$; a vertical line $x = c$ has no (undefined) slope.
\end{theorem}
\begin{example}
The line perpendicular to $y = 2x + 1$ through $(4, 1)$ has slope $-\frac{1}{2}$: $y - 1 = -\frac{1}{2}(x - 4)$, so $y = -\frac{1}{2}x + 3$.
\end{example}`,
      steps: [
        {
          say: r`Parallel lines rise at the same rate, so they have equal slopes. Perpendicular lines have slopes that are negative reciprocals: flip the fraction AND change the sign. Their product is $-1$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`parallel: $m_1 = m_2$`, color: BLUE },
            { type: 'write', text: r`perpendicular: $m_1 m_2 = -1$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`horizontal: $m = 0$; vertical: no slope` },
          ],
        },
        {
          say: r`Example: the line perpendicular to $y = 2x + 1$ through $(4, 1)$. Its slope is $-\frac{1}{2}$. Point-slope: $y - 1 = -\frac{1}{2}(x - 4)$, so $y = -\frac{1}{2}x + 3$. Look at the graph: the two lines meet at a right angle.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'plot', expr: '-x/2 + 3', color: GREEN },
            { type: 'point', at: [4, 1], label: '(4, 1)' },
            {
              type: 'write',
              text: r`$y - 1 = -\frac{1}{2}(x - 4) \Rightarrow y = -\frac{1}{2}x + 3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. A parallel line keeps the slope; find $b$ by substituting the point.`,
          board: [
            { type: 'write', text: r`$\parallel y = -3x + 5$, through $(2, 1)$`, color: BLUE },
          ],
          check: {
            question: r`Which is an equation of the line through $(2, 1)$ parallel to $y = -3x + 5$?`,
            choices: [
              r`$y = -3x + 7$`,
              r`$y = -3x - 5$`,
              r`$y = \frac{1}{3}x + \frac{1}{3}$`,
              r`$y = 3x - 5$`,
            ],
            answerIndex: 0,
            explanation: r`The slope stays $-3$: $1 = -3 \cdot 2 + b$, so $b = 7$. Check: $-6 + 7 = 1$ ✓. The choice with slope $\frac{1}{3}$ is the perpendicular line.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The slope of the line through $(-2, 5)$ and $(4, -7)$ is $\frac{-7 - 5}{4 - (-2)} = \frac{-12}{6} = -2$.
\end{example}
\begin{example}[numeric entry]
$M(3, -1)$ is the midpoint of $AB$ and $A(-1, 4)$. Find $B$.
\end{example}
\begin{solution}
$\frac{-1 + x}{2} = 3 \Rightarrow x = 7$; $\frac{4 + y}{2} = -1 \Rightarrow y = -6$. So $B(7, -6)$.
\end{solution}
\begin{example}
The lines $y = x + 1$ and $y = -2x + 7$ meet where $x + 1 = -2x + 7$, so $x = 2$, $y = 3$: the point $(2, 3)$.
\end{example}
\begin{example}
The line $2x + 3y = 12$ and the coordinate axes bound a right triangle with legs $6$ and $4$; its area is $\frac{1}{2} \cdot 6 \cdot 4 = 12$.
\end{example}
\begin{example}[Quantitative Comparison]
Line $k$ passes through $(1, 3)$ and $(4, -3)$. Quantity A: the $x$-intercept of $k$. Quantity B: the $y$-intercept of $k$.
\end{example}
\begin{solution}
$m = \frac{-6}{3} = -2$, $y = -2x + 5$. The $y$-intercept is $5$, the $x$-intercept is $2.5$. Quantity B is greater.
\end{solution}
\begin{example}
The points $(a, b)$ and $(a + 2, c)$ lie on $y = 3x - 2$. Then $c - b = 3 \cdot 2 = 6$.
\end{example}`,
      steps: [
        {
          say: r`The ladder. First: the slope through $(-2, 5)$ and $(4, -7)$. Same order top and bottom: $\frac{-7 - 5}{4 - (-2)}$. Careful with the double minus: $4 + 2 = 6$. So $m = \frac{-12}{6} = -2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $(-2, 5)$, $(4, -7)$: slope?`, color: BLUE },
            {
              type: 'write',
              text: r`$m = \frac{-7 - 5}{4 - (-2)} = \frac{-12}{6} = -2$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second, numeric entry: the midpoint of $AB$ is $(3, -1)$ and $A$ is $(-1, 4)$. Find $B$. Write the midpoint formula for each coordinate and solve backwards: $x = 7$, $y = -6$. A quick sanity check: from $A$ to $M$ is 4 right and 5 down; do it again and you land on $B$.`,
          board: [
            { type: 'write', text: r`2) $M(3, -1)$, $A(-1, 4)$. $B$?`, color: BLUE },
            { type: 'write', text: r`$\frac{-1 + x}{2} = 3 \Rightarrow x = 7$` },
            { type: 'write', text: r`$\frac{4 + y}{2} = -1 \Rightarrow y = -6$` },
            { type: 'write', text: r`$B(7, -6)$`, color: GREEN },
          ],
        },
        {
          say: r`Third: where do $y = x + 1$ and $y = -2x + 7$ meet? An intersection point satisfies both equations, so set the right sides equal: $3x = 6$, $x = 2$, and $y = 3$. On the graph you see exactly that point.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x + 1', color: BLUE },
            { type: 'plot', expr: '-2*x + 7', color: GREEN },
            { type: 'point', at: [2, 3], label: '(2, 3)' },
            {
              type: 'write',
              text: r`3) $x + 1 = -2x + 7 \Rightarrow x = 2$, $y = 3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Fourth: the line $2x + 3y = 12$ cuts a triangle off the first quadrant. Its legs are the intercepts, 6 and 4, and it has a right angle at the origin. So the area is half of 6 times 4. Work it out.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [6, 0],
                [0, 4],
              ],
              labels: ['O', '(6, 0)', '(0, 4)'],
            },
            { type: 'write', text: r`4) area $= \frac{1}{2} \cdot 6 \cdot 4$`, color: BLUE },
          ],
          check: {
            question: r`What is the area of the triangle bounded by the line $2x + 3y = 12$ and the two coordinate axes?`,
            choices: [r`$12$`, r`$24$`, r`$10$`, r`$6$`],
            answerIndex: 0,
            explanation: r`The intercepts are $(6, 0)$ and $(0, 4)$, so the legs are $6$ and $4$ and the area is $\frac{1}{2} \cdot 6 \cdot 4 = 12$. The choice $24$ forgets the $\frac{1}{2}$.`,
          },
        },
        {
          say: r`Fifth, a Quantitative Comparison. Line $k$ passes through $(1, 3)$ and $(4, -3)$. Find the slope, write the equation, then compute both intercepts and compare.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $k$: $(1, 3)$, $(4, -3)$`, color: BLUE },
            { type: 'write', text: r`A: $x$-intercept, B: $y$-intercept` },
            { type: 'write', text: r`$m = \frac{-3 - 3}{4 - 1} = -2$` },
          ],
          check: {
            question: r`Line $k$ passes through $(1, 3)$ and $(4, -3)$. Quantity A: the $x$-intercept of $k$. Quantity B: the $y$-intercept of $k$.`,
            choices: QC,
            answerIndex: 1,
            explanation: r`$y - 3 = -2(x - 1)$ gives $y = -2x + 5$. The $y$-intercept is $5$; setting $y = 0$ gives the $x$-intercept $2.5$. B is greater.`,
          },
        },
        {
          say: r`Last rung, the most abstract. $(a, b)$ and $(a + 2, c)$ are on $y = 3x - 2$. No numbers? No problem: the slope says $y$ grows by 3 for every 1 step in $x$. Two steps right means 6 up, so $c - b = 6$. Or substitute: $c - b = 3(a + 2) - 3a = 6$.`,
          board: [
            { type: 'write', text: r`6) $(a, b)$, $(a + 2, c)$ on $y = 3x - 2$` },
            { type: 'write', text: r`$c - b = m \cdot \Delta x = 3 \cdot 2 = 6$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: run over rise]
Slope is $\frac{\Delta y}{\Delta x}$, not $\frac{\Delta x}{\Delta y}$, and the order of the points must be the same on top and bottom.
\end{remark}
\begin{remark}[trap 2: negative coordinates]
$4 - (-2) = 6$, not $2$. Write the brackets.
\end{remark}
\begin{remark}[trap 3: perpendicular slopes]
The slope perpendicular to $\frac{2}{3}$ is $-\frac{3}{2}$: flip AND change the sign. $\frac{3}{2}$ alone is wrong.
\end{remark}
\begin{remark}[trap 4: horizontal versus vertical]
$y = 3$ is horizontal with slope $0$; $x = 3$ is vertical with undefined slope.
\end{remark}`,
      steps: [
        {
          say: r`The traps. Trap one: run over rise — slope is $y$ over $x$, rise over run. Trap two: subtracting negative coordinates — $4 - (-2)$ is 6, so always write the brackets.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$m = \frac{\Delta y}{\Delta x}$, not $\frac{\Delta x}{\Delta y}$`,
              color: RED,
            },
            { type: 'write', text: r`$4 - (-2) = 6$, not $2$`, color: RED },
          ],
        },
        {
          say: r`Trap three: for a perpendicular slope, flip the fraction AND change the sign. Trap four: $y = 3$ is a horizontal line with slope zero, but $x = 3$ is vertical with no slope at all. See both on the board.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '3', color: BLUE },
            { type: 'line', from: [3, -7], to: [3, 7], color: RED },
            { type: 'write', text: r`$y = 3$: $m = 0$; $x = 3$: undefined`, color: GREEN },
          ],
        },
        {
          say: r`A final check on trap three. Flip, and change the sign — both steps, every time.`,
          board: [{ type: 'write', text: r`$\perp y = \frac{2}{3}x - 1$: slope?`, color: BLUE }],
          check: {
            question: r`What is the slope of a line perpendicular to $y = \frac{2}{3}x - 1$?`,
            choices: [r`$-\frac{3}{2}$`, r`$\frac{3}{2}$`, r`$-\frac{2}{3}$`, r`$1$`],
            answerIndex: 0,
            explanation: r`$\frac{2}{3} \cdot \left(-\frac{3}{2}\right) = -1$. The choice $\frac{3}{2}$ only flips; $-\frac{2}{3}$ only changes the sign.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Quadrants by signs: I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$.
\item $m = \frac{y_2 - y_1}{x_2 - x_1}$, $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, midpoint $=$ average of coordinates.
\item $y = mx + b$; intercepts by setting $x = 0$ or $y = 0$; parallel: equal slopes; perpendicular: $m_1 m_2 = -1$; intersection $=$ system.
\end{itemize}
\textbf{What to drill next:} Quantitative Comparisons on slopes and intercepts, triangles and areas in the coordinate plane, and questions where a point lies on a line; then plane geometry (triangles and circles).`,
      steps: [
        {
          say: r`Let us sum up. Signs of coordinates give the quadrant. Slope is rise over run, in the same order top and bottom. Distance is Pythagoras, and the midpoint is the average of the coordinates.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$m = \frac{y_2 - y_1}{x_2 - x_1}$, $d$ = Pythagoras` },
            { type: 'write', text: 'midpoint = average of coordinates' },
          ],
        },
        {
          say: r`Lines: read $y = mx + b$, get intercepts by setting a variable to zero. Parallel means equal slopes, perpendicular means product $-1$, and intersections are systems. Next, drill QC on slopes and intercepts. Fantastic work!`,
          board: [
            { type: 'write', text: r`$\parallel$: $m_1 = m_2$; $\perp$: $m_1 m_2 = -1$` },
            { type: 'write', text: 'intersection = solve the system', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
