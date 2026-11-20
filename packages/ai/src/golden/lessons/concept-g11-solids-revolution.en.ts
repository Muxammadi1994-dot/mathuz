import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Concept lesson: solids of revolution — cylinder, cone, sphere and their surface areas — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s3',
  conceptId: 'g11-solids-revolution',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Solids of Revolution and Their Surfaces',
    objectives: [
      'Explain which shape is rotated to obtain a cylinder, a cone and a sphere',
      'Derive the lateral surface area formulas of the cylinder and the cone from their nets',
      'Find the slant height of a cone with the Pythagorean theorem',
      'Compute the surface area of a sphere and the radius of a cross-section of a ball',
      'Solve problems with an axial cross-section and a net',
    ],
    prerequisites: [
      'Circumference and area of a circle',
      'Area of a sector',
      'The Pythagorean theorem',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: circle, disk and sector',
        goal: 'Review the formulas C = 2πr, S = πr², and the sector area S = ½ · l · R',
        keyPoints: ['C = 2πr', 'S = πr²', 'Sector: S = ½ · (arc length) · R'],
        exampleIdeas: ['R = 5, arc 6π → S = 15π'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A label for a can and a paper party hat',
        goal: 'Show the need to find the area of a curved surface',
        keyPoints: [
          'Can: r = 4 cm, h = 10 cm — the area of the label?',
          'A cone-shaped hat — how much paper?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Unrolling a surface onto a plane',
        goal: 'The lateral surface of a cylinder is a rectangle; of a cone, a sector',
        keyPoints: [
          'Cylinder: 2πr × h',
          'Cone: a sector of radius l with arc 2πr',
          'S = ½ · 2πr · l = πrl',
        ],
        exampleIdeas: ['r = 3, h = 5 → 30π'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Solids of revolution and surface area formulas',
        goal: 'Definitions; formulas for the cylinder, cone and sphere; a cross-section of a ball',
        keyPoints: [
          'Rectangle → cylinder; right triangle → cone; semicircle → ball',
          'S = 2πr(r + h)',
          'l² = r² + h², S = πr(r + l)',
          'S = 4πR²',
          'ρ = √(R² − d²)',
        ],
        exampleIdeas: ['R = 3 → 36π'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How to solve a problem',
        goal: 'Find the axis of rotation → r, h, l → formula',
        keyPoints: [
          'Which side is it rotated about?',
          'Legs 3 and 4, about 4: r = 3, h = 4, l = 5',
          'S = π · 3 · (3 + 5) = 24π',
        ],
        exampleIdeas: ['About 3: 36π'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Can → hat → axial cross-section → cross-section of a ball → net',
        keyPoints: [
          'r = 4, h = 10',
          'r = 6, h = 8',
          'The axial cross-section is a square with side 6',
          'Cross-section area 9π, distance 4',
          'The net is a semicircle of radius 10',
        ],
        exampleIdeas: ['80π and 112π', '60π', '54π', '100π', '75π'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'h instead of l in a cone, the sphere area as πR², the diameter instead of the radius',
        keyPoints: ['S_lat = πrh ✗', 'Sphere: πR² ✗, 4/3 πR³ is the volume', 'd = 10 → R = 5'],
        exampleIdeas: ['d = 10 → S = 100π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'Cylinder: S_lat = 2πrh.',
          'Cone: S_lat = πrl, l² = r² + h².',
          'Sphere: S = 4πR².',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The circumference of a circle of radius $r$ is $C = 2\pi r$, and the area of the disk is $S = \pi r^2$. The area of a \textbf{sector} of radius $R$ with arc length $l$ is
\[ S = \frac{1}{2}\, l\, R, \]
since the sector is the fraction $\frac{l}{2\pi R}$ of the disk: $\pi R^2 \cdot \frac{l}{2\pi R} = \frac{lR}{2}$ (it looks like the triangle area formula: the "base" is the arc, the "height" is the radius).`,
      steps: [
        {
          say: r`Hello! Today we'll study solids of revolution — the cylinder, the cone and the sphere, and especially their surface areas. First, let's recall the circle: its circumference is two pi r, and the area of the disk is pi r squared. We'll need them at every step today.`,
          board: [
            { type: 'write', text: 'Circle and disk', color: BLUE },
            { type: 'formula', latex: r`C = 2\pi r, \qquad S = \pi r^2` },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`One more formula — the area of a sector. A sector is a part of a disk bounded by two radii and an arc. Its area is half the product of the arc length and the radius. It looks like the area of a triangle: the arc instead of the base, the radius instead of the height. Why? A sector is the same fraction of the disk as its arc is of the whole circle.`,
          board: [
            {
              type: 'polygon',
              points: [
                [0, -3],
                [-4.33, -0.5],
                [-3.54, 0.54],
                [-2.5, 1.33],
                [-1.29, 1.83],
                [0, 2],
                [1.29, 1.83],
                [2.5, 1.33],
                [3.54, 0.54],
                [4.33, -0.5],
              ],
            },
            { type: 'point', at: [0, -3], label: 'O' },
            { type: 'point', at: [2.6, -1.6], label: 'R' },
            { type: 'point', at: [0, 2.6], label: 'l' },
            {
              type: 'formula',
              latex: r`S_{\text{sector}} = \frac{1}{2}\, l\, R = \pi R^2 \cdot \frac{l}{2\pi R}`,
            },
          ],
        },
        {
          say: r`Let's check. The radius of a sector is five, and the arc length is six pi. What is its area?`,
          board: [{ type: 'write', text: r`$R = 5$, $\ l = 6\pi$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`The area of a sector of radius $5$ with arc length $6\pi$:`,
            choices: [r`$30\pi$`, r`$15\pi$`, r`$25\pi$`, r`$\frac{15}{\pi}$`],
            answerIndex: 1,
            explanation: r`$S = \frac{1}{2} \cdot 6\pi \cdot 5 = 15\pi$. ($30\pi$ forgets the $\frac{1}{2}$, and $25\pi$ is the area of the whole disk.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A cylindrical can has radius $4$ cm and height $10$ cm. How much paper is needed for a label that covers its whole lateral surface?
\end{example}
\begin{example}
A cone-shaped party hat is made with base radius $6$ cm and height $8$ cm. How much paper is needed?
\end{example}
These surfaces are curved — they can't be split into rectangles or triangles. But they can be cut and \emph{unrolled} onto a plane!`,
      steps: [
        {
          say: r`Two practical questions. The first: a can is shaped like a cylinder with radius four centimeters and height ten centimeters. How much paper do we need to stick a label on its side? The second: a cone-shaped party hat with base radius six and height eight. How much paper will it take?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-1.5, 3.0],
                [-1.69, 3.27],
                [-2.23, 3.49],
                [-3.04, 3.65],
                [-4.0, 3.7],
                [-4.96, 3.65],
                [-5.77, 3.49],
                [-6.31, 3.27],
                [-6.5, 3.0],
                [-6.31, 2.73],
                [-5.77, 2.51],
                [-4.96, 2.35],
                [-4.0, 2.3],
                [-3.04, 2.35],
                [-2.23, 2.51],
                [-1.69, 2.73],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1.5, -3.0],
                [-1.69, -2.73],
                [-2.23, -2.51],
                [-3.04, -2.35],
                [-4.0, -2.3],
                [-4.96, -2.35],
                [-5.77, -2.51],
                [-6.31, -2.73],
                [-6.5, -3.0],
                [-6.31, -3.27],
                [-5.77, -3.49],
                [-4.96, -3.65],
                [-4.0, -3.7],
                [-3.04, -3.65],
                [-2.23, -3.49],
                [-1.69, -3.27],
              ],
            },
            { type: 'line', from: [-6.5, 3], to: [-6.5, -3] },
            { type: 'line', from: [-1.5, 3], to: [-1.5, -3] },
            { type: 'point', at: [-0.8, 0], label: 'h = 10' },
            { type: 'point', at: [-2.8, -2.5], label: 'r = 4' },
            { type: 'line', from: [-4, -3], to: [-1.5, -3], color: RED },
            {
              type: 'write',
              text: r`Can: $r = 4$, $\ h = 10$ → label $= \ ?$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`Hat: $r = 6$, $\ h = 8$ → paper $= \ ?$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`The problem is that these surfaces are curved — we can't split them into rectangles and triangles and add up the areas. But there's a trick: a surface can be cut and unrolled onto a plane. If you peel the label off a can and flatten it — it's a flat sheet of paper! Let's do exactly that.`,
          board: [
            { type: 'write', text: 'A curved surface → how do we find its area?', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Idea: cut it and unroll it onto a plane', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Cylinder.} If we cut the lateral surface along an element and unroll it, we get a rectangle: one side is the circumference of the base $2\pi r$, the other is the height $h$. So $S_{\text{lat}} = 2\pi r h$.

\textbf{Cone.} If we cut the lateral surface along a slant line from the apex and unroll it, we get a sector: its radius is the slant height $l$, and its arc length is the circumference of the base $2\pi r$. By the sector area formula:
\[ S_{\text{lat}} = \frac{1}{2} \cdot 2\pi r \cdot l = \pi r l. \]`,
      steps: [
        {
          say: r`First the cylinder. Cut the label along a vertical line and flatten it on the plane. We get a rectangle! Its height is the height of the can, h. And its width is the distance we cover going once around the can, that is, the circumference of the base, two pi r. The area is two pi r h.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-1.5, 3.0],
                [-1.69, 3.27],
                [-2.23, 3.49],
                [-3.04, 3.65],
                [-4.0, 3.7],
                [-4.96, 3.65],
                [-5.77, 3.49],
                [-6.31, 3.27],
                [-6.5, 3.0],
                [-6.31, 2.73],
                [-5.77, 2.51],
                [-4.96, 2.35],
                [-4.0, 2.3],
                [-3.04, 2.35],
                [-2.23, 2.51],
                [-1.69, 2.73],
              ],
            },
            { type: 'line', from: [-6.5, 3], to: [-6.5, -3] },
            { type: 'line', from: [-1.5, 3], to: [-1.5, -3] },
            { type: 'line', from: [-6.5, -3], to: [-1.5, -3], color: GRAY },
            { type: 'line', from: [-4, 2.3], to: [-4, -3.7], color: RED },
            {
              type: 'polygon',
              points: [
                [0, -3],
                [7.5, -3],
                [7.5, 3],
                [0, 3],
              ],
            },
            { type: 'point', at: [3.75, -3.7], label: '2πr' },
            { type: 'point', at: [8, 0], label: 'h' },
            { type: 'formula', latex: r`S_{\text{lat}} = 2\pi r \cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now the cone. We also cut it along a slant line — from the apex to the base — and unroll it. This time we get a sector! The radius of the sector is the slant height of the cone, l, that is, the distance from the apex to the circle of the base. The arc length is the circumference of the base, two pi r. The area of the sector is half the arc times the radius: half of two pi r times l — pi r l.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-2.6, -3.0],
                [-2.78, -2.73],
                [-3.3, -2.51],
                [-4.08, -2.35],
                [-5.0, -2.3],
                [-5.92, -2.35],
                [-6.7, -2.51],
                [-7.22, -2.73],
                [-7.4, -3.0],
                [-7.22, -3.27],
                [-6.7, -3.49],
                [-5.92, -3.65],
                [-5.0, -3.7],
                [-4.08, -3.65],
                [-3.3, -3.49],
                [-2.78, -3.27],
              ],
            },
            { type: 'line', from: [-5, 4], to: [-7.4, -3] },
            { type: 'line', from: [-5, 4], to: [-2.6, -3], color: RED },
            { type: 'line', from: [-5, 4], to: [-5, -3], color: GRAY },
            { type: 'point', at: [-3.2, 0.8], label: 'l' },
            { type: 'point', at: [-4.6, 0], label: 'h' },
            {
              type: 'polygon',
              points: [
                [3, 1.5],
                [-1.28, 2.89],
                [-1.5, 1.5],
                [-1.28, 0.11],
                [-0.64, -1.15],
                [0.35, -2.14],
                [1.61, -2.78],
                [3.0, -3.0],
                [4.39, -2.78],
                [5.65, -2.14],
                [6.64, -1.15],
                [7.28, 0.11],
                [7.5, 1.5],
                [7.28, 2.89],
              ],
            },
            { type: 'point', at: [3, 4], label: 'arc = 2πr' },
            { type: 'point', at: [1.2, 2.6], label: 'l' },
            {
              type: 'formula',
              latex: r`S_{\text{lat}} = \frac{1}{2} \cdot 2\pi r \cdot l = \pi r l`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now apply it yourself. The radius of a cylinder is three, and the height is five. What is its lateral surface area?`,
          board: [
            {
              type: 'write',
              text: r`Cylinder: $r = 3$, $\ h = 5$: $\ S_{\text{lat}} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The lateral surface area of a cylinder with $r = 3$, $h = 5$:`,
            choices: [r`$15\pi$`, r`$30\pi$`, r`$45\pi$`, r`$48\pi$`],
            answerIndex: 1,
            explanation: r`$S_{\text{lat}} = 2\pi \cdot 3 \cdot 5 = 30\pi$. ($15\pi = \pi r h$ forgets the $2$; $45\pi = \pi r^2 h$ is the volume; $48\pi$ is the total surface area $2\pi r(r + h)$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\begin{itemize}
\item A \textbf{cylinder} is the solid obtained by rotating a rectangle about one of its sides; $r$ is the radius of the base, $h$ is the height.
\item A \textbf{cone} is the solid obtained by rotating a right triangle about a leg; $r$ is the radius of the base (the other leg), $h$ is the height (the leg on the axis of rotation), $l$ is the slant height (the hypotenuse).
\item A \textbf{ball} is the solid obtained by rotating a semicircle about its diameter; its surface is a \textbf{sphere}.
\end{itemize}
\end{definition}
\textbf{Formulas.}
\begin{itemize}
\item Cylinder: $S_{\text{lat}} = 2\pi r h$, $\ S_{\text{total}} = 2\pi r h + 2\pi r^2 = 2\pi r(r + h)$.
\item Cone: $l^2 = r^2 + h^2$, $\ S_{\text{lat}} = \pi r l$, $\ S_{\text{total}} = \pi r(r + l)$.
\item Sphere: $S = 4\pi R^2$ (Archimedes: the area of a sphere equals the lateral surface area of the cylinder circumscribed about it: $2\pi R \cdot 2R$).
\end{itemize}
A cross-section of a ball by a plane at distance $d$ from the center is a disk of radius $\rho = \sqrt{R^2 - d^2}$ (the Pythagorean theorem).`,
      steps: [
        {
          say: r`Now the precise definitions. Why are these called solids of revolution? If you rotate a rectangle about one of its sides, you get a cylinder. If you rotate a right triangle about a leg, you get a cone: the leg on the axis is the height, the other leg is the radius of the base, and the hypotenuse is the slant height. If you rotate a semicircle about its diameter, you get a ball, and its surface is a sphere.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Rectangle → cylinder', color: BLUE },
            {
              type: 'write',
              text: 'Right triangle (about a leg) → cone',
              color: BLUE,
            },
            { type: 'write', text: 'Semicircle (about its diameter) → ball', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, -4],
                [3, -4],
                [0, 2],
              ],
            },
            { type: 'angle', vertex: [0, -4], a: [3, -4], b: [0, 2] },
            { type: 'line', from: [0, 3], to: [0, -5], color: RED },
            { type: 'point', at: [1.5, -4.6], label: 'r' },
            { type: 'point', at: [-0.6, -1], label: 'h' },
            { type: 'point', at: [1.9, -0.6], label: 'l' },
          ],
        },
        {
          say: r`The formulas. The total surface area of a cylinder is the lateral surface plus two bases: two pi r h plus two pi r squared. In a cone, we find the slant height by Pythagoras: l squared equals r squared plus h squared. The lateral surface area is pi r l, and for the total we add one base.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Cylinder:', color: BLUE },
            {
              type: 'formula',
              latex: r`S_{\text{lat}} = 2\pi r h, \qquad S_{\text{total}} = 2\pi r(r + h)`,
            },
            { type: 'write', text: 'Cone:', color: BLUE },
            {
              type: 'formula',
              latex: r`l^2 = r^2 + h^2, \qquad S_{\text{lat}} = \pi r l, \qquad S_{\text{total}} = \pi r(r + l)`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The area of a sphere is four pi r squared. Archimedes found it: the area of a sphere equals the lateral surface area of the circumscribed cylinder — the circumference of the base is two pi r, the height is two r, and the product is four pi r squared. Archimedes was so proud of this discovery that he asked for a sphere and a cylinder to be carved on his tombstone. And a cross-section of a ball is a disk whose radius, by Pythagoras, is the square root of r squared minus d squared.`,
          board: [
            { type: 'formula', latex: r`S_{\text{sphere}} = 4\pi R^2 = 2\pi R \cdot 2R` },
            { type: 'box', color: GREEN },
            { type: 'circle', center: [0, -3], r: 3 },
            { type: 'line', from: [0, -3], to: [0, -1.2], color: GRAY },
            { type: 'line', from: [-2.4, -1.2], to: [2.4, -1.2], color: RED },
            { type: 'line', from: [0, -3], to: [2.4, -1.2], color: BLUE },
            { type: 'point', at: [-0.5, -2.1], label: 'd' },
            { type: 'point', at: [1.4, -2.6], label: 'R' },
            { type: 'point', at: [1.2, -0.7], label: 'ρ' },
            { type: 'write', text: r`Cross-section: $\rho = \sqrt{R^2 - d^2}$` },
          ],
        },
        {
          say: r`Let's check. What is the surface area of a sphere of radius two?`,
          board: [{ type: 'write', text: r`$R = 2$: $\ S_{\text{sphere}} = \ ?$`, color: RED }],
          check: {
            question: r`The surface area of a sphere of radius $2$:`,
            choices: [r`$4\pi$`, r`$16\pi$`, r`$8\pi$`, r`$\frac{32\pi}{3}$`],
            answerIndex: 1,
            explanation: r`$S = 4\pi \cdot 2^2 = 16\pi$. ($4\pi$ is the area of a great circle $\pi R^2$, $8\pi = 4\pi R$ forgets the square, and $\frac{32\pi}{3} = \frac{4}{3}\pi R^3$ is the volume of the ball.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[solving a problem]
\begin{enumerate}
\item Identify the solid and make a drawing: which shape is rotated, and about which axis.
\item Pick out $r$, $h$, $l$ (or $R$, $d$): the side on the axis is the height, the side perpendicular to the axis is the radius.
\item Find what's missing with the Pythagorean theorem.
\item Use the formula for the surface area asked for (lateral or total).
\end{enumerate}
\end{rule}
\begin{example}
A right triangle with legs $3$ and $4$ is rotated about the leg of length $4$. Find the total surface area of the resulting cone.
\end{example}
\begin{solution}
The leg $4$ is on the axis: $h = 4$; the radius is the other leg: $r = 3$; the slant height is the hypotenuse: $l = 5$. $\ S = \pi \cdot 3 \cdot (3 + 5) = 24\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Now the order of steps. First and most important: which shape is rotated, and about which axis. The side lying on the axis is the height; the side perpendicular to the axis is the radius. Then we find what's missing by Pythagoras and compute the surface area we need: lateral or total — read the question carefully.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) About which axis?', color: RED },
            { type: 'write', text: '2) On the axis — h, perpendicular to the axis — r' },
            { type: 'write', text: '3) Pythagoras: l or ρ' },
            { type: 'write', text: '4) Lateral or total surface area?', color: GREEN },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`An example: a triangle with legs three and four is rotated about the leg of length four. Four is on the axis — that's the height. Three is perpendicular to the axis, so it's the radius. The slant height is the hypotenuse, five. The total surface area: pi times three times three plus five — twenty-four pi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [0, -3],
                [3, -3],
                [0, 1],
              ],
            },
            { type: 'angle', vertex: [0, -3], a: [3, -3], b: [0, 1] },
            { type: 'line', from: [0, 2], to: [0, -4], color: RED },
            { type: 'point', at: [1.5, -3.6], label: 'r = 3' },
            { type: 'point', at: [-1, -1], label: 'h = 4' },
            { type: 'point', at: [2.2, -0.6], label: 'l = 5' },
            { type: 'formula', latex: r`S = \pi r(r + l) = \pi \cdot 3 \cdot (3 + 5) = 24\pi` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you: rotate the same triangle about the other leg — the one of length three. Now the radius and the height swap places. What is the total surface area?`,
          board: [
            {
              type: 'write',
              text: r`About the leg $3$: $\ S_{\text{total}} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`A triangle with legs $3$ and $4$ is rotated about the leg $3$. The total surface area of the cone:`,
            choices: [r`$24\pi$`, r`$20\pi$`, r`$36\pi$`, r`$15\pi$`],
            answerIndex: 2,
            explanation: r`Now $h = 3$, $r = 4$, $l = 5$: $S = \pi \cdot 4 \cdot (4 + 5) = 36\pi$. ($20\pi = \pi r l$ is only the lateral surface; $24\pi$ is the answer for the previous axis.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Can: $r = 4$ cm, $h = 10$ cm. The area of the label and the total surface area of the can.
\end{example}
\begin{solution}
$S_{\text{lat}} = 2\pi \cdot 4 \cdot 10 = 80\pi \approx 251$ cm$^2$. $\ S_{\text{total}} = 2\pi \cdot 4 \cdot (4 + 10) = 112\pi$ cm$^2$.
\end{solution}
\begin{example}
Hat: $r = 6$ cm, $h = 8$ cm. How much paper is needed?
\end{example}
\begin{solution}
$l = \sqrt{36 + 64} = 10$, $\ S_{\text{lat}} = \pi \cdot 6 \cdot 10 = 60\pi \approx 188$ cm$^2$.
\end{solution}
\begin{example}
The axial cross-section of a cylinder is a square with side $6$. Find the total surface area.
\end{example}
\begin{solution}
The axial cross-section is a $2r \times h$ rectangle: $2r = 6$, $h = 6$, $r = 3$. $\ S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$.
\end{solution}
\begin{example}
The cross-section of a ball by a plane at distance $4$ from the center has area $9\pi$. Find the area of the sphere.
\end{example}
\begin{solution}
$\pi\rho^2 = 9\pi$, $\rho = 3$; $\ R = \sqrt{3^2 + 4^2} = 5$; $\ S = 4\pi \cdot 25 = 100\pi$.
\end{solution}
\begin{example}[exam level]
The net of the lateral surface of a cone is a semicircle of radius $10$. Find the total surface area of the cone.
\end{example}
\begin{solution}
The radius of the sector is the slant height: $l = 10$. The arc of the semicircle, $\pi \cdot 10 = 10\pi$, is the circumference of the base: $2\pi r = 10\pi$, $r = 5$. $\ S = \pi \cdot 5 \cdot (5 + 10) = 75\pi$.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first is the can from the start of the lesson. The label is the lateral surface: two pi times four times ten, eighty pi, about two hundred fifty-one square centimeters. The total surface area of the can is two pi times four times fourteen, one hundred twelve pi. The second is the hat: first the slant height — six and eight make a Pythagorean triple, so the slant height is ten. The lateral surface area is pi times six times ten, sixty pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $S_{\text{lat}} = 2\pi \cdot 4 \cdot 10 = 80\pi \approx 251$ cm$^2$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$S_{\text{total}} = 2\pi \cdot 4 \cdot 14 = 112\pi$ cm$^2$`,
            },
            {
              type: 'write',
              text: r`2) $l = \sqrt{36 + 64} = 10$, $\ S_{\text{lat}} = \pi \cdot 6 \cdot 10 = 60\pi$`,
              color: BLUE,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third: the axial cross-section of a cylinder is a square with side six. The axial cross-section is the rectangle you get by cutting the cylinder through its axis: its width is the diameter, and its height is the height of the cylinder. Find the radius and the height, then compute the total surface area.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [0, 3.6], to: [0, -3.6], color: GRAY },
            { type: 'point', at: [0, -3.6], label: '2r = 6' },
            { type: 'point', at: [3.8, 0], label: 'h = 6' },
            {
              type: 'write',
              text: r`3) Axial cross-section: $2r \times h$ — a square with side $6$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`The total surface area of a cylinder whose axial cross-section is a square with side $6$:`,
            choices: [r`$36\pi$`, r`$54\pi$`, r`$72\pi$`, r`$144\pi$`],
            answerIndex: 1,
            explanation: r`$r = 3$, $h = 6$: $S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$. ($36\pi$ is only the lateral surface; $144\pi = 2\pi \cdot 6 \cdot 12$ takes the diameter as the radius.)`,
          },
        },
        {
          say: r`The fourth: a cross-section of a ball. The cross-section has area nine pi, so its radius is three. The distance from the center to the cross-section is four. The center of the ball, the center of the cross-section and a point on its edge form a right triangle: legs three and four, and the hypotenuse is the radius of the ball, five. The area of the sphere is four pi times twenty-five, one hundred pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\pi\rho^2 = 9\pi \Rightarrow \rho = 3$, $\ d = 4$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`R = \sqrt{\rho^2 + d^2} = \sqrt{9 + 16} = 5, \qquad S = 4\pi \cdot 25 = 100\pi`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. The net of the lateral surface of a cone is a semicircle of radius ten. Remember today's discovery: the radius of the sector in the net is the slant height, and the arc is the circumference of the base. The arc of the semicircle is pi times ten. Find the radius of the base and compute the total surface area.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [-4.33, 0.5],
                [-2.5, 2.33],
                [0, 3],
                [2.5, 2.33],
                [4.33, 0.5],
                [5, -2],
              ],
            },
            { type: 'point', at: [0, -2], label: 'O' },
            { type: 'point', at: [2.5, -2.6], label: 'l = 10' },
            { type: 'write', text: r`5) Arc: $\pi \cdot 10 = 2\pi r$`, color: BLUE },
          ],
          check: {
            question: r`The net of the lateral surface is a semicircle of radius $10$. The total surface area of the cone:`,
            choices: [r`$50\pi$`, r`$75\pi$`, r`$100\pi$`, r`$25\pi$`],
            answerIndex: 1,
            explanation: r`$l = 10$, $\ 2\pi r = 10\pi \Rightarrow r = 5$. $\ S = \pi \cdot 5 \cdot (5 + 10) = 75\pi$. ($50\pi$ is only the lateral surface, equal to the area of the semicircle: $\frac{1}{2}\pi \cdot 100$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Using the height instead of the slant height in a cone: "$S_{\text{lat}} = \pi r h$" is \emph{wrong}. The radius of the sector in the net is the slant height $l$: $S_{\text{lat}} = \pi r l$. For the hat it's not $\pi \cdot 6 \cdot 8 = 48\pi$ but $60\pi$.
\end{remark}
\begin{remark}[mistake 2]
Confusing the area of a sphere with the area of a great circle ($\pi R^2$) or with the volume of a ball ($\frac{4}{3}\pi R^3$). The area of a sphere is $4\pi R^2$, that is, four great circles.
\end{remark}
\begin{remark}[mistake 3]
Taking the diameter as the radius: if the "diameter is $10$", then $R = 5$. Also, the total surface of a cylinder includes two bases, while a cone has one.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is using the height for the lateral surface of a cone. Remember the net: the radius of the sector is the slant height, because it runs along the surface from the apex to the circle of the base. The height lies inside the cone, not on the surface! For the hat, it's not forty-eight pi but sixty pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S_{\text{lat}} = \pi r h$ ✗ $\quad$ $S_{\text{lat}} = \pi r l$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`Hat: $\pi \cdot 6 \cdot 8 = 48\pi$ ✗, $\ \pi \cdot 6 \cdot 10 = 60\pi$ ✓`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second mistake is taking the area of a sphere to be pi r squared, or mixing it up with the volume formula. The area of a sphere is four great circles, four pi r squared. The third mistake is taking the diameter as the radius: if the diameter is ten, the radius is five. And one more: a cylinder has two bases, a cone has one.`,
          board: [
            {
              type: 'write',
              text: r`Sphere: $4\pi R^2$ ✓; $\ \pi R^2$ ✗; $\ \frac{4}{3}\pi R^3$ is the volume`,
              color: BLUE,
            },
            { type: 'write', text: r`$d = 10 \Rightarrow R = 5$`, color: RED },
            { type: 'write', text: 'Cylinder — 2 bases, cone — 1 base', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The diameter of a ball is ten. What is the area of the sphere? All three of today's mistakes are among the answers.`,
          board: [
            { type: 'write', text: r`Diameter $10$: $\ S_{\text{sphere}} = \ ?$`, color: RED },
          ],
          check: {
            question: r`The area of a sphere with diameter $10$:`,
            choices: [r`$400\pi$`, r`$25\pi$`, r`$\frac{500\pi}{3}$`, r`$100\pi$`],
            answerIndex: 3,
            explanation: r`$R = 5$, $\ S = 4\pi \cdot 25 = 100\pi$. ($400\pi$ takes the diameter as the radius, $25\pi$ is the area of a great circle, and $\frac{500\pi}{3}$ is the volume of the ball.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Cylinder: $S_{\text{lat}} = 2\pi r h$ (the net is a rectangle), $\ S_{\text{total}} = 2\pi r(r + h)$.
\item Cone: $l^2 = r^2 + h^2$, $\ S_{\text{lat}} = \pi r l$ (the net is a sector), $\ S_{\text{total}} = \pi r(r + l)$.
\item Sphere: $S = 4\pi R^2$; the radius of a cross-section is $\rho = \sqrt{R^2 - d^2}$.
\item On the axis of rotation — the height; perpendicular to the axis — the radius.
\end{itemize}
\textbf{Next topics:} volumes of solids of revolution, the frustum of a cone, inscribed and circumscribed spheres.`,
      steps: [
        {
          say: r`Let's sum up. We found the lateral surface areas of the cylinder and the cone from their nets: for the cylinder a rectangle, two pi r h; for the cone a sector, pi r l, where l is the slant height, found by Pythagoras. The area of a sphere is four pi r squared. In a problem, first find the axis of rotation: the height is on the axis, the radius is perpendicular to it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\text{Cylinder: } S_{\text{lat}} = 2\pi r h, \qquad \text{Cone: } S_{\text{lat}} = \pi r l`,
            },
            { type: 'formula', latex: r`l^2 = r^2 + h^2, \qquad S_{\text{sphere}} = 4\pi R^2` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: 'On the axis — h, perpendicular to the axis — r',
              color: GREEN,
            },
          ],
        },
        {
          say: r`The idea of a net — flattening a curved surface onto a plane — is used every day by engineers and tailors. Next lesson we'll work on the volumes of these solids and the frustum of a cone. Good luck!`,
          board: [
            { type: 'write', text: 'Next: volumes, the frustum of a cone' },
            {
              type: 'write',
              text: 'Curved surface → net → flat shape',
              color: GREEN,
            },
          ],
        },
      ],
    },
  ],
};
