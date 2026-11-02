import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
const at = (cx: number, cy: number, R: number, deg: number): P => [
  round(cx + R * Math.cos((deg * Math.PI) / 180)),
  round(cy + R * Math.sin((deg * Math.PI) / 180)),
];
/** A sector (pie slice) from angle `from` to angle `to` (degrees) as a closed polygon: centre + arc points. */
const sector = (cx: number, cy: number, R: number, from: number, to: number) => ({
  type: 'polygon' as const,
  points: [
    [cx, cy] as P,
    ...Array.from({ length: 13 }, (_, i) => at(cx, cy, R, from + ((to - from) * i) / 12)),
  ],
});

/** Digital SAT. Circles: arcs, sectors, radians and the equation of a circle — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-geo-circles-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Circles: Arcs, Sectors, Radians and Equations (Digital SAT)',
    objectives: [
      'Use $C = 2\\pi r$ and $A = \\pi r^2$, moving freely between radius, diameter, circumference and area',
      'Find arc lengths and sector areas as a fraction $\\frac{\\theta}{360}$ of the whole circle',
      'Convert between degrees and radians and use $s = r\\theta$',
      'Read the centre and radius from $(x - h)^2 + (y - k)^2 = r^2$ and write the equation of a circle',
      'Complete the square to find the centre and radius from $x^2 + y^2 + Dx + Ey + F = 0$',
    ],
    prerequisites: [
      'Area and circumference of a circle',
      'Squaring binomials: $(x - 3)^2 = x^2 - 6x + 9$',
      'Distance and midpoint in the coordinate plane',
      'Proportions',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Radius, diameter, circumference, area',
        goal: 'Recall the basic circle formulas from the reference sheet',
        keyPoints: ['$d = 2r$', '$C = 2\\pi r = \\pi d$', '$A = \\pi r^2$'],
        exampleIdeas: ['Diameter $14$: $C = 14\\pi$, $A = 49\\pi$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A slice of pizza',
        goal: 'See arcs and sectors as fractions of the whole circle',
        keyPoints: [
          'A $90^\\circ$ slice is $\\frac{1}{4}$ of the pizza',
          'Its crust is $\\frac{1}{4}$ of the circumference',
        ],
        exampleIdeas: ['$r = 8$: slice area $16\\pi$, crust $4\\pi$'],
      },
      {
        id: 'arcs',
        kind: 'theorem',
        title: 'Arc length and sector area',
        goal: 'Use the fraction $\\frac{\\theta}{360}$ for arcs and sectors',
        keyPoints: [
          'Arc $= \\frac{\\theta}{360} \\cdot 2\\pi r$',
          'Sector $= \\frac{\\theta}{360} \\cdot \\pi r^2$',
          'One proportion links angle, arc and sector',
        ],
        exampleIdeas: ['$r = 12$, $45^\\circ$: arc $3\\pi$'],
      },
      {
        id: 'radians',
        kind: 'define',
        title: 'Radians',
        goal: 'Define the radian, convert between degrees and radians and use $s = r\\theta$',
        keyPoints: [
          '$1$ radian: the arc equals the radius',
          '$360^\\circ = 2\\pi$, $180^\\circ = \\pi$',
          '$s = r\\theta$ for $\\theta$ in radians',
        ],
        exampleIdeas: ['$135^\\circ = \\frac{3\\pi}{4}$', '$\\frac{\\pi}{6} = 30^\\circ$'],
      },
      {
        id: 'equation',
        kind: 'theorem',
        title: 'The equation of a circle',
        goal: 'Derive $(x - h)^2 + (y - k)^2 = r^2$ from the distance formula and read centre and radius',
        keyPoints: [
          'Centre $(h, k)$, radius $r$',
          'Signs flip: $(x + 3)^2$ means $h = -3$',
          'The right side is $r^2$, not $r$',
        ],
        exampleIdeas: ['$(x - 2)^2 + (y + 1)^2 = 25$: centre $(2, -1)$, $r = 5$, $(5, 3)$ on it'],
      },
      {
        id: 'complete',
        kind: 'method',
        title: 'Completing the square',
        goal: 'Turn $x^2 + y^2 + Dx + Ey + F = 0$ into standard form',
        keyPoints: [
          'Group $x$-terms and $y$-terms, move the constant',
          'Add $(\\frac{D}{2})^2$ and $(\\frac{E}{2})^2$ to BOTH sides',
          'Check with Desmos: both equations draw the same circle',
        ],
        exampleIdeas: [
          '$x^2 + y^2 - 6x + 4y - 12 = 0$: $(3, -2)$, $r = 5$',
          '$x^2 + y^2 + 8x - 2y + 8 = 0$: $r = 3$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder from basic formulas through arcs and radians to equations of circles',
        keyPoints: [
          'Area from circumference',
          'Arc length',
          'Sector area',
          'Angle in radians from an arc',
          'Completing the square in one variable',
          'Equation from the endpoints of a diameter',
        ],
        exampleIdeas: [
          '$C = 10\\pi$: $A = 25\\pi$',
          '$r = 9$, $60^\\circ$: arc $3\\pi$',
          '$r = 6$, $120^\\circ$: sector $12\\pi$',
          'Arc $4\\pi$, $r = 6$: $\\frac{2\\pi}{3}$',
          '$x^2 + y^2 + 10y = 11$: $r = 6$',
          'Diameter $(-1, 2)$, $(5, 10)$: $(x - 2)^2 + (y - 6)^2 = 25$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the common errors with circle equations and angle units',
        keyPoints: [
          'Reading $r^2$ as $r$',
          'Wrong signs of the centre',
          'Adding to only one side when completing the square; mixing degrees and radians',
        ],
        exampleIdeas: ['$(x + 3)^2 + (y - 4)^2 = 49$: $(-3, 4)$, $r = 7$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main formulas and the completing-the-square method',
        keyPoints: [
          'A circle has $C = 2\\pi r$ and $A = \\pi r^2$, and an arc or sector with central angle $\\theta^\\circ$ is the fraction $\\frac{\\theta}{360}$ of the circumference or area.',
          'A full turn is $360^\\circ = 2\\pi$ radians, and for an angle in radians the arc length is $s = r\\theta$.',
          'The circle with centre $(h, k)$ and radius $r$ is $(x - h)^2 + (y - k)^2 = r^2$, and a general equation is brought to this form by completing the square on both sides.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
A \textbf{circle} is the set of points at a fixed distance $r$ (the \textbf{radius}) from a point (the \textbf{centre}). A \textbf{diameter} is a chord through the centre: $d = 2r$.
\end{definition}
From the reference sheet:
\[ C = 2\pi r = \pi d, \qquad A = \pi r^2. \]
\begin{example}
A circle has diameter $14$. Then $r = 7$, $C = 14\pi$ and $A = 49\pi$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Circles appear on every SAT, from simple areas to equations in the coordinate plane. Start with the basics: the radius goes from the centre to the circle, the diameter is twice the radius. The circumference is $2\pi r$ and the area is $\pi r^2$ — both on the reference sheet.`,
          board: [
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'line', from: [0, 0], to: [5, 0], color: RED },
            { type: 'point', at: [2, 0], label: 'r' },
            { type: 'line', from: [-3, 4], to: [3, -4], color: BLUE },
            { type: 'point', at: [-2, 2.7], label: 'd = 2r' },
            { type: 'write', text: r`$C = 2\pi r = \pi d$, $A = \pi r^2$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The SAT often gives the diameter or the circumference and asks for the area. Always go through the radius first. A circle has diameter 14 — what is its area?`,
          board: [{ type: 'write', text: r`always find $r$ first`, color: BLUE }],
          check: {
            question: r`A circle has a diameter of $14$. What is its area?`,
            choices: [r`$49\pi$`, r`$196\pi$`, r`$14\pi$`, r`$28\pi$`],
            answerIndex: 0,
            explanation: r`$r = 7$, so $A = \pi \cdot 7^2 = 49\pi$. $196\pi$ squares the diameter; $14\pi$ is the circumference.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A pizza with radius $8$ inches is cut into $4$ equal slices. Find the area of one slice and the length of its crust.
\end{example}
\begin{solution}
Each slice has a $90^\circ$ angle at the centre, $\frac{90}{360} = \frac{1}{4}$ of the full turn. So its area is $\frac{1}{4} \cdot 64\pi = 16\pi$ square inches, and its crust is $\frac{1}{4} \cdot 16\pi = 4\pi$ inches.
\end{solution}
A slice is a \textbf{sector}, its crust is an \textbf{arc}. Both are the same fraction of the whole circle.`,
      steps: [
        {
          say: r`A pizza with radius 8 is cut into four equal slices. How big is one slice, and how long is its crust? Look: each slice has a $90^\circ$ angle at the centre — one quarter of the full $360^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [-5, 0], to: [5, 0] },
            { type: 'line', from: [0, -5], to: [0, 5] },
            sector(0, 0, 5, 0, 90),
            { type: 'angle', vertex: [0, 0], a: [5, 0], b: [0, 5] },
            { type: 'write', text: r`$\frac{90}{360} = \frac{1}{4}$ of the pizza`, color: BLUE },
          ],
        },
        {
          say: r`So one slice is a quarter of the area, $\frac{1}{4} \cdot 64\pi = 16\pi$, and its crust is a quarter of the circumference, $\frac{1}{4} \cdot 16\pi = 4\pi$. The slice is called a sector, the crust an arc. The same fraction works for both!`,
          board: [
            { type: 'write', text: r`slice (sector): $\frac{1}{4} \cdot 64\pi = 16\pi$` },
            { type: 'write', text: r`crust (arc): $\frac{1}{4} \cdot 16\pi = 4\pi$` },
            { type: 'write', text: 'same fraction for both', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. arcs and sectors */
    {
      materialLatex: r`\begin{theorem}[arcs and sectors]
In a circle of radius $r$, a central angle of $\theta^\circ$ cuts off
\[ \text{arc length} = \frac{\theta}{360} \cdot 2\pi r, \qquad \text{sector area} = \frac{\theta}{360} \cdot \pi r^2. \]
\end{theorem}
\begin{remark}
All three ratios are equal:
\[ \frac{\theta}{360} = \frac{\text{arc}}{2\pi r} = \frac{\text{sector}}{\pi r^2}. \]
Knowing any one of the angle, the arc or the sector gives the other two.
\end{remark}
\begin{example}
In a circle of radius $12$, a central angle of $45^\circ$ cuts off an arc of $\frac{45}{360} \cdot 24\pi = 3\pi$.
\end{example}
\begin{remark}[also tested]
A tangent line is perpendicular to the radius drawn to the point of tangency. An inscribed angle is half of the central angle that cuts off the same arc.
\end{remark}`,
      steps: [
        {
          say: r`The general rule. A central angle of $\theta$ degrees takes the fraction $\frac{\theta}{360}$ of the circle. So the arc is that fraction of the circumference, and the sector is that fraction of the area.`,
          board: [
            { type: 'newPage' },
            sector(-2, -1, 5, 20, 80),
            { type: 'circle', center: [-2, -1], r: 5 },
            { type: 'angle', vertex: [-2, -1], a: at(-2, -1, 5, 20), b: at(-2, -1, 5, 80) },
            { type: 'point', at: [-1.2, 0.3], label: 'θ' },
            { type: 'formula', latex: r`\text{arc} = \frac{\theta}{360} \cdot 2\pi r` },
            { type: 'formula', latex: r`\text{sector} = \frac{\theta}{360} \cdot \pi r^2` },
          ],
        },
        {
          say: r`Even better, think of it as one proportion: angle over 360 equals arc over circumference equals sector over area. Any one of them gives the other two. That is how the SAT's backward questions are solved.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{\theta}{360} = \frac{\text{arc}}{2\pi r} = \frac{\text{sector}}{\pi r^2}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn: a circle has radius 12, and an arc has a central angle of $45^\circ$. What fraction of the circle is that, and how long is the arc?`,
          board: [
            { type: 'write', text: r`$r = 12$, $\theta = 45^\circ$, arc $= ?$`, color: BLUE },
          ],
          check: {
            question: r`A circle has radius $12$. What is the length of an arc with a central angle of $45^\circ$?`,
            choices: [r`$3\pi$`, r`$18\pi$`, r`$6\pi$`, r`$1.5\pi$`],
            answerIndex: 0,
            explanation: r`$\frac{45}{360} = \frac{1}{8}$ and $C = 24\pi$, so the arc is $\frac{24\pi}{8} = 3\pi$. $18\pi$ is the sector area, $\frac{1}{8} \cdot 144\pi$.`,
          },
        },
      ],
    },
    /* 4. radians */
    {
      materialLatex: r`\begin{definition}
An angle of \textbf{one radian} is the central angle whose arc is equal in length to the radius. In general, a central angle measures $\theta = \frac{s}{r}$ radians, where $s$ is the arc length.
\end{definition}
The full circle has arc $2\pi r$, so $360^\circ = 2\pi$ radians and $180^\circ = \pi$ radians. Hence
\[ \text{radians} = \text{degrees} \cdot \frac{\pi}{180}, \qquad \text{degrees} = \text{radians} \cdot \frac{180}{\pi}. \]
\begin{property}
For $\theta$ in radians: arc length $s = r\theta$.
\end{property}
\begin{example}
$135^\circ = 135 \cdot \frac{\pi}{180} = \frac{3\pi}{4}$, and $\frac{\pi}{6} = \frac{180}{6} = 30^\circ$.
\end{example}`,
      steps: [
        {
          say: r`The SAT reference sheet says: the number of radians of arc in a circle is $2\pi$. What is a radian? Take the radius and bend it along the circle. The angle that cuts off that arc is one radian — about $57^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 5 },
            sector(0, 0, 5, 0, 57.3),
            { type: 'point', at: [2.5, -0.6], label: 'r' },
            { type: 'point', at: [5, 2.6], label: 'arc = r' },
            { type: 'write', text: r`$1$ rad: arc $=$ radius ($\approx 57^\circ$)`, color: BLUE },
          ],
        },
        {
          say: r`The whole circle is $2\pi r$, which is $2\pi$ radii, so $360^\circ = 2\pi$ and $180^\circ = \pi$. To convert degrees to radians multiply by $\frac{\pi}{180}$. And in radians the arc length is simply $s = r\theta$ — no 360 needed.`,
          board: [
            { type: 'write', text: r`$360^\circ = 2\pi$, $180^\circ = \pi$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$135^\circ = 135 \cdot \frac{\pi}{180} = \frac{3\pi}{4}$` },
            { type: 'write', text: r`$s = r\theta$ ($\theta$ in radians)`, color: RED },
          ],
        },
        {
          say: r`Quick conversion practice. Remember: $\pi$ radians is $180^\circ$, so think "how many 180s". Convert $\frac{\pi}{6}$ radians to degrees.`,
          board: [{ type: 'write', text: r`$\frac{\pi}{6}$ rad $= \ ?^\circ$`, color: BLUE }],
          check: {
            question: r`What is $\frac{\pi}{6}$ radians in degrees?`,
            choices: [r`$30^\circ$`, r`$60^\circ$`, r`$6^\circ$`, r`$120^\circ$`],
            answerIndex: 0,
            explanation: r`Replace $\pi$ by $180^\circ$: $\frac{180}{6} = 30^\circ$.`,
          },
        },
      ],
    },
    /* 5. equation of a circle */
    {
      materialLatex: r`\begin{theorem}[equation of a circle]
The circle with centre $(h, k)$ and radius $r$ is
\[ (x - h)^2 + (y - k)^2 = r^2. \]
\end{theorem}
\begin{proof}
A point $(x, y)$ is on the circle exactly when its distance to $(h, k)$ is $r$: $\sqrt{(x - h)^2 + (y - k)^2} = r$. Squaring gives the equation.
\end{proof}
\begin{remark}
The signs inside are \emph{minus}: $(x + 3)^2 = (x - (-3))^2$ means $h = -3$. The right side is $r^2$: if it is $25$, the radius is $5$.
\end{remark}
\begin{example}
$(x - 2)^2 + (y + 1)^2 = 25$ has centre $(2, -1)$ and radius $5$. The point $(5, 3)$ is on it: $3^2 + 4^2 = 25$.
\end{example}`,
      steps: [
        {
          say: r`Now circles in the coordinate plane. A point is on the circle exactly when its distance to the centre is $r$. Write the distance formula and square it: $(x - h)^2 + (y - k)^2 = r^2$. That is the equation of a circle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`distance from $(x, y)$ to $(h, k)$ $= r$` },
            { type: 'formula', latex: r`(x - h)^2 + (y - k)^2 = r^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $(x - 2)^2 + (y + 1)^2 = 25$. Look at the signs: minus 2 means $h = 2$, plus 1 means $k = -1$. And 25 is $r^2$, so the radius is 5. Here it is on the grid.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [2, -1], r: 5 },
            { type: 'point', at: [2, -1], label: '(2, −1)' },
            { type: 'line', from: [2, -1], to: [7, -1], color: RED },
            { type: 'write', text: r`centre $(2, -1)$, $r = \sqrt{25} = 5$`, color: GREEN },
          ],
        },
        {
          say: r`To test whether a point is on the circle, plug it in and see whether you get exactly 25. Desmos can confirm it: type the equation and the point, and look. Which of these points lies on the circle?`,
          board: [{ type: 'write', text: r`$(x - 2)^2 + (y + 1)^2 = 25$`, color: BLUE }],
          check: {
            question: r`Which point lies on the circle $(x - 2)^2 + (y + 1)^2 = 25$?`,
            choices: [r`$(5, 3)$`, r`$(3, 5)$`, r`$(2, 5)$`, r`$(-2, -1)$`],
            answerIndex: 0,
            explanation: r`$(5 - 2)^2 + (3 + 1)^2 = 9 + 16 = 25$ ✓. For $(3, 5)$: $1 + 36 = 37$; for $(2, 5)$: $0 + 36$; for $(-2, -1)$: $16 + 0$.`,
          },
        },
      ],
    },
    /* 6. completing the square */
    {
      materialLatex: r`\begin{rule}[completing the square]
To find the centre and radius of $x^2 + y^2 + Dx + Ey + F = 0$:
\begin{enumerate}
\item group the $x$-terms and the $y$-terms and move $F$ to the right side;
\item add $\left(\frac{D}{2}\right)^2$ and $\left(\frac{E}{2}\right)^2$ to \textbf{both} sides;
\item write each group as a square: $(x + \frac{D}{2})^2 + (y + \frac{E}{2})^2 = \ldots$
\end{enumerate}
\end{rule}
\begin{example}
Find the centre and radius of $x^2 + y^2 - 6x + 4y - 12 = 0$.
\end{example}
\begin{solution}
\begin{align*}
(x^2 - 6x) + (y^2 + 4y) &= 12\\
(x^2 - 6x + 9) + (y^2 + 4y + 4) &= 12 + 9 + 4\\
(x - 3)^2 + (y + 2)^2 &= 25.
\end{align*}
Centre $(3, -2)$, radius $5$.
\end{solution}
\begin{remark}[Desmos]
Type the original equation into Desmos: it draws the circle directly. Graph your standard form too — if the two circles coincide, your algebra is right.
\end{remark}`,
      steps: [
        {
          say: r`The SAT's hardest circle question hides the centre: $x^2 + y^2 - 6x + 4y - 12 = 0$. We complete the square. Group the $x$-terms and the $y$-terms, and move 12 to the right. Then take half of each coefficient and square it: half of $-6$ is $-3$, squared 9; half of 4 is 2, squared 4.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + y^2 - 6x + 4y - 12 = 0$`, color: BLUE },
            { type: 'write', text: r`$(x^2 - 6x) + (y^2 + 4y) = 12$` },
            { type: 'write', text: r`$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4$` },
          ],
        },
        {
          say: r`Look carefully: we added 9 and 4 to BOTH sides. Now each bracket is a perfect square: $(x - 3)^2 + (y + 2)^2 = 25$. The centre is $(3, -2)$ and the radius is 5. Desmos tip: type the original equation, and it draws exactly this circle.`,
          board: [
            { type: 'write', text: r`$(x - 3)^2 + (y + 2)^2 = 25$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'axes' },
            { type: 'circle', center: [3, -2], r: 5 },
            { type: 'point', at: [3, -2], label: '(3, −2)' },
          ],
        },
        {
          say: r`Now you. Complete the square for $x^2 + y^2 + 8x - 2y + 8 = 0$. Half of 8 is 4, half of $-2$ is $-1$. Add their squares to both sides and find the radius.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + y^2 + 8x - 2y + 8 = 0$`, color: BLUE },
          ],
          check: {
            question: r`What is the radius of the circle $x^2 + y^2 + 8x - 2y + 8 = 0$?`,
            choices: [r`$3$`, r`$9$`, r`$\sqrt{8}$`, r`$5$`],
            answerIndex: 0,
            explanation: r`$(x^2 + 8x + 16) + (y^2 - 2y + 1) = -8 + 16 + 1 = 9$, so $(x + 4)^2 + (y - 1)^2 = 9$: centre $(-4, 1)$, $r = 3$. The trap $9$ is $r^2$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A circle has circumference $10\pi$. Find its area.
\end{example}
\begin{solution}
$2\pi r = 10\pi$, $r = 5$, $A = 25\pi$.
\end{solution}
\begin{example}
In a circle of radius $9$, find the length of an arc with central angle $60^\circ$.
\end{example}
\begin{solution}
$\frac{60}{360} \cdot 2\pi \cdot 9 = \frac{1}{6} \cdot 18\pi = 3\pi$.
\end{solution}
\begin{example}
Find the area of a sector with central angle $120^\circ$ in a circle of radius $6$.
\end{example}
\begin{solution}
$\frac{120}{360} \cdot \pi \cdot 36 = \frac{1}{3} \cdot 36\pi = 12\pi$.
\end{solution}
\begin{example}
An arc of length $4\pi$ lies on a circle of radius $6$. Find its central angle in radians.
\end{example}
\begin{solution}
$\theta = \frac{s}{r} = \frac{4\pi}{6} = \frac{2\pi}{3}$ radians ($= 120^\circ$).
\end{solution}
\begin{example}
Find the radius of the circle $x^2 + y^2 + 10y = 11$.
\end{example}
\begin{solution}
$x^2 + (y^2 + 10y + 25) = 11 + 25$, so $x^2 + (y + 5)^2 = 36$: centre $(0, -5)$, radius $6$.
\end{solution}
\begin{example}[SAT hard]
The points $(-1, 2)$ and $(5, 10)$ are the endpoints of a diameter. Write the equation of the circle.
\end{example}
\begin{solution}
The centre is the midpoint $\left(\frac{-1 + 5}{2}, \frac{2 + 10}{2}\right) = (2, 6)$. The diameter is $\sqrt{6^2 + 8^2} = 10$, so $r = 5$. Equation: $(x - 2)^2 + (y - 6)^2 = 25$.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. One: circumference $10\pi$, find the area. Go through the radius: $2\pi r = 10\pi$ gives $r = 5$, so the area is $25\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2\pi r = 10\pi \Rightarrow r = 5$`, color: BLUE },
            { type: 'write', text: r`$A = \pi \cdot 5^2 = 25\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Two: radius 9, central angle $60^\circ$. Sixty is one sixth of 360, and the circumference is $18\pi$, so the arc is $3\pi$. Simplify the fraction first — the numbers become tiny.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{60}{360} \cdot 18\pi = \frac{1}{6} \cdot 18\pi = 3\pi$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Three: a sector with central angle $120^\circ$ in a circle of radius 6. What fraction of the circle is it, and what is the full area? Combine them.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            sector(0, 0, 4, 90, 210),
            { type: 'angle', vertex: [0, 0], a: [0, 4], b: at(0, 0, 4, 210) },
            { type: 'point', at: [-1.6, 0.7], label: '120°' },
            { type: 'write', text: r`3) $r = 6$, $\theta = 120^\circ$, sector $= ?$`, color: BLUE },
          ],
          check: {
            question: r`What is the area of a sector with central angle $120^\circ$ in a circle of radius $6$?`,
            choices: [r`$12\pi$`, r`$4\pi$`, r`$36\pi$`, r`$24\pi$`],
            answerIndex: 0,
            explanation: r`$\frac{120}{360} = \frac{1}{3}$ and the full area is $36\pi$, so the sector is $12\pi$. $4\pi$ is the arc length, $\frac{1}{3} \cdot 12\pi$.`,
          },
        },
        {
          say: r`Four, radians: an arc of $4\pi$ on a circle of radius 6. In radians the angle is just arc over radius: $\frac{4\pi}{6} = \frac{2\pi}{3}$. In degrees that is $120^\circ$ — the same slice as before.`,
          board: [
            {
              type: 'write',
              text: r`4) $\theta = \frac{s}{r} = \frac{4\pi}{6} = \frac{2\pi}{3}$ rad`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 120^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Five: $x^2 + y^2 + 10y = 11$. Only $y$ needs completing: half of 10 is 5, add 25 to both sides. We get $x^2 + (y + 5)^2 = 36$, so the centre is $(0, -5)$ and the radius is 6.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $x^2 + (y^2 + 10y + 25) = 11 + 25$`, color: BLUE },
            { type: 'write', text: r`$x^2 + (y + 5)^2 = 36$` },
            { type: 'write', text: r`centre $(0, -5)$, $r = 6$`, color: GREEN },
          ],
        },
        {
          say: r`SAT-hard: $(-1, 2)$ and $(5, 10)$ are the ends of a diameter. The centre is the midpoint, and the radius is half the diameter. Find both, then choose the equation.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'point', at: [-3, -4], label: '(−1, 2)' },
            { type: 'point', at: [3, 4], label: '(5, 10)' },
            { type: 'line', from: [-3, -4], to: [3, 4], color: RED },
            { type: 'point', at: [0, 0], label: 'centre?' },
            { type: 'write', text: r`6) midpoint $= (2, 6)$, $d = \sqrt{6^2 + 8^2}$`, color: BLUE },
          ],
          check: {
            question: r`The points $(-1, 2)$ and $(5, 10)$ are the endpoints of a diameter of a circle. Which is an equation of the circle?`,
            choices: [
              r`$(x - 2)^2 + (y - 6)^2 = 25$`,
              r`$(x + 2)^2 + (y + 6)^2 = 25$`,
              r`$(x - 2)^2 + (y - 6)^2 = 100$`,
              r`$(x - 2)^2 + (y - 6)^2 = 5$`,
            ],
            answerIndex: 0,
            explanation: r`Centre $(2, 6)$; diameter $\sqrt{36 + 64} = 10$, so $r = 5$ and $r^2 = 25$. $100$ uses the diameter, $5$ forgets to square, $(x + 2)$ flips the signs.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: $r^2$ versus $r$]
In $(x - 1)^2 + (y + 2)^2 = 16$ the radius is $4$, not $16$.
\end{remark}
\begin{remark}[mistake 2: signs of the centre]
$(x + 3)^2 + (y - 4)^2 = 49$ has centre $(-3, 4)$, not $(3, -4)$: the equation always shows $x - h$ and $y - k$.
\end{remark}
\begin{remark}[mistake 3: completing the square on one side]
From $x^2 - 6x + y^2 = 7$, writing $(x - 3)^2 + y^2 = 7$ is wrong: adding $9$ on the left requires adding $9$ on the right, giving $(x - 3)^2 + y^2 = 16$, $r = 4$.
\end{remark}
\begin{remark}[mistake 4: degrees and radians]
$s = r\theta$ only works with $\theta$ in radians. For degrees use $\frac{\theta}{360} \cdot 2\pi r$.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: the right side of the equation is $r^2$. In $(x - 1)^2 + (y + 2)^2 = 16$ the radius is 4, not 16. Two: the signs of the centre flip — $(x + 3)^2$ means $h = -3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$= 16 \Rightarrow r = 4$, not $16$`, color: RED },
            { type: 'write', text: r`$(x + 3)^2 \Rightarrow h = -3$`, color: RED },
          ],
        },
        {
          say: r`Three: completing the square on one side only. From $x^2 - 6x + y^2 = 7$, a student writes $(x - 3)^2 + y^2 = 7$. But the 9 we added on the left must be added on the right too: the correct equation ends with 16, so the radius is 4. And four: $s = r\theta$ works only in radians.`,
          board: [
            { type: 'write', text: r`$(x - 3)^2 + y^2 = 7$ ✗`, color: RED },
            { type: 'write', text: r`$(x - 3)^2 + y^2 = 7 + 9 = 16$ ✓`, color: GREEN },
            { type: 'write', text: r`$s = r\theta$ only for $\theta$ in radians`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Put the first two traps together. Find the centre and the radius of this circle — and read both signs and the right side carefully.`,
          board: [{ type: 'write', text: r`$(x + 3)^2 + (y - 4)^2 = 49$`, color: BLUE }],
          check: {
            question: r`What are the centre and the radius of $(x + 3)^2 + (y - 4)^2 = 49$?`,
            choices: [
              r`$(-3, 4)$, $r = 7$`,
              r`$(3, -4)$, $r = 7$`,
              r`$(-3, 4)$, $r = 49$`,
              r`$(3, -4)$, $r = 49$`,
            ],
            answerIndex: 0,
            explanation: r`$x + 3 = x - (-3)$ and $y - 4$, so the centre is $(-3, 4)$; $r^2 = 49$ gives $r = 7$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $C = 2\pi r$, $A = \pi r^2$; always find the radius first.
\item Arc $= \frac{\theta}{360} \cdot 2\pi r$, sector $= \frac{\theta}{360} \cdot \pi r^2$; one proportion links angle, arc and sector.
\item $360^\circ = 2\pi$ rad, $180^\circ = \pi$ rad; in radians $s = r\theta$.
\item Circle: $(x - h)^2 + (y - k)^2 = r^2$, centre $(h, k)$, radius $r$.
\item From $x^2 + y^2 + Dx + Ey + F = 0$, complete the square on both sides; check with Desmos.
\end{itemize}
\textbf{Next:} mixed SAT geometry practice combining circles, triangles and coordinate geometry.`,
      steps: [
        {
          say: r`Let us sum up. Circumference $2\pi r$, area $\pi r^2$, and an arc or a sector is the fraction $\frac{\theta}{360}$ of the whole. In radians, $180^\circ$ is $\pi$, and the arc is simply $r\theta$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`arc, sector: fraction $\frac{\theta}{360}$ of $2\pi r$, $\pi r^2$`,
            },
            { type: 'write', text: r`$180^\circ = \pi$ rad, $s = r\theta$` },
          ],
        },
        {
          say: r`And in the coordinate plane: $(x - h)^2 + (y - k)^2 = r^2$, with flipped signs and $r^2$ on the right. A messy equation? Complete the square on both sides, and let Desmos confirm. That completes our SAT geometry unit — great job!`,
          board: [
            { type: 'formula', latex: r`(x - h)^2 + (y - k)^2 = r^2` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
