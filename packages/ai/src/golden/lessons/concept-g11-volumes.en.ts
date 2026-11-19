import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A regular square pyramid (in oblique projection): base ABCD, center O, apex S. */
const pyramid = () => [
  {
    type: 'polygon' as const,
    points: [
      [-4, -3],
      [2, -3],
      [4, -1],
      [-2, -1],
    ] as P[],
    labels: ['A', 'B', 'C', 'D'],
  },
  { type: 'line' as const, from: [0, 3] as P, to: [-4, -3] as P },
  { type: 'line' as const, from: [0, 3] as P, to: [2, -3] as P },
  { type: 'line' as const, from: [0, 3] as P, to: [4, -1] as P },
  { type: 'line' as const, from: [0, 3] as P, to: [-2, -1] as P },
  { type: 'point' as const, at: [0, 3] as P, label: 'S' },
  { type: 'line' as const, from: [0, 3] as P, to: [0, -2] as P, color: RED },
  { type: 'point' as const, at: [0, -2] as P, label: 'O' },
];

/** Grade 11. Concept lesson: the volumes of a prism, a pyramid, a cylinder and a cone — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s3',
  conceptId: 'g11-volumes',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Volumes of Solids: Prism, Pyramid, Cylinder, Cone',
    objectives: [
      "Justify with Cavalieri's principle that the volume of a prism and of a cylinder is V = Sh",
      'Explain where the factor 1/3 in the volume of a pyramid and a cone comes from',
      'Find the height from the slant height, the lateral edge or the generator using the Pythagorean theorem',
      'Compute the surface area of a cylinder and a cone and the lateral surface area of a pyramid',
      'Identify the base area and the height correctly in exam problems',
    ],
    prerequisites: [
      'Areas of polygons and of a circle',
      'The Pythagorean theorem',
      'Parts of a prism, a pyramid, a cylinder and a cone',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: areas and the rectangular box',
        goal: 'Review the main area formulas and V = abc',
        keyPoints: ['S = πr², S = ½ah', 'V = abc = S_base · h'],
        exampleIdeas: ['r = 4 → 16π'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A cone cup and a cylinder cup',
        goal: 'Pose the question of comparing the volumes of a cone and a cylinder with the same base and height',
        keyPoints: ['How many cone-shaped cups fill one cylindrical cup?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'A stack of paper and cutting a cube',
        goal: 'See V = Sh with layers, and 1/3 by cutting a cube into three pyramids',
        keyPoints: [
          'If the stack is tilted, the volume does not change',
          'Cube = 3 equal pyramids',
          'V_pyr = ⅓ a² · a',
        ],
        exampleIdeas: ['A cube with edge 6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Volume and surface area formulas',
        goal: "Cavalieri's principle; the volumes of a prism, a cylinder, a pyramid and a cone; surface areas",
        keyPoints: [
          'Equal cross-sections → equal volumes',
          'V = Sh, V = πr²h',
          'V = ⅓Sh, V = ⅓πr²h',
          'S_lat = 2πrh, S_lat = πrl',
        ],
        exampleIdeas: ['A cone with r = 3, h = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding the base and the height',
        goal: 'An algorithm for volume problems; height ≠ slant height / generator',
        keyPoints: [
          'Identify the type of solid',
          'The base area S',
          'The height is perpendicular to the base, often found by Pythagoras',
        ],
        exampleIdeas: ['A cone with l = 10, r = 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Prism → surface area of a cylinder → volume and lateral area of a pyramid → the cups → an exam pyramid',
        keyPoints: [
          'Prism: legs 3, 4, height 10',
          'Cylinder r = 2, h = 5: V and the total surface area',
          'Pyramid: base side 6, h = 4',
          'Water from a cylinder r = 3, h = 4 — into a cone',
          'Base side 6√2, lateral edge 10',
        ],
        exampleIdeas: ['60', '20π, 28π', '48, 60', 'h = 12', '192'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Forgetting the ⅓, a slant height instead of the height, mixing up diameter and radius',
        keyPoints: ['Writing V_pyr = Sh', 'l or the slant height instead of h', 'd instead of r'],
        exampleIdeas: ['d = 6, h = 5 → 45π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'Prism, cylinder: V = Sh; pyramid, cone: V = ⅓Sh.',
          'The height is perpendicular to the base.',
          'S_lat of a cylinder = 2πrh, of a cone = πrl.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The main areas: triangle $S = \frac{1}{2}ah$, square $S = a^2$, circle $S = \pi r^2$, circumference $C = 2\pi r$.

The volume of a rectangular box (rectangular prism) is $V = abc$. It can also be written as $V = (ab) \cdot c = S_{\text{base}} \cdot h$: the base holds $ab$ unit cubes, and they are stacked in $c$ layers.
\begin{example}
A $2 \times 3 \times 4$ box: base area $6$, height $4$, $V = 24$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll find the volumes of solids: the prism, the pyramid, the cylinder and the cone. Everything rests on one simple idea. First, let's recall the rectangular box: its volume is the product of its three dimensions. Read it another way: the base area times the height.`,
          board: [
            { type: 'write', text: 'Rectangular box', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [1, -4],
                [1, 0],
                [-4, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -4],
                [3, -2.5],
                [3, 1.5],
                [1, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [1, 0],
                [3, 1.5],
                [-2, 1.5],
              ],
            },
            { type: 'formula', latex: r`V = abc = (ab) \cdot c = S_{\text{base}} \cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A box measuring two by three by four: the base holds six unit cubes, and there are four layers — twenty-four in total. Let's also recall areas: a triangle is half the base times the height, a circle is pi r squared. Today we'll need these formulas as base areas.`,
          board: [
            { type: 'write', text: r`$2 \times 3 \times 4$: $\ S = 6$, $\ h = 4$, $\ V = 24$` },
            {
              type: 'write',
              text: r`$S_{\triangle} = \frac{1}{2}ah$, $\ S_{\circ} = \pi r^2$, $\ C = 2\pi r$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is the area of a circle with radius four?`,
          board: [{ type: 'write', text: r`$r = 4$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`The area of a circle with radius $4$:`,
            choices: [r`$8\pi$`, r`$16\pi$`, r`$4\pi$`, r`$64\pi$`],
            answerIndex: 1,
            explanation: r`$S = \pi r^2 = \pi \cdot 16 = 16\pi$ ($8\pi$ is the circumference).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`A café has cups of two kinds: cylindrical and conical; they have the same base radius and the same height. How many times do you need to fill the conical cup to fill the cylindrical one? Most people answer "twice". But the experiment gives a different answer — why?`,
      steps: [
        {
          say: r`Now an interesting question. A café has two cups: one cylindrical, the other conical. They have the same base radius and the same height. We want to fill the cylinder by pouring water from the conical cup. How many times will we have to pour? Try to guess.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-2, -3],
                [-2, 4],
                [-7, 4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [6, -3],
                [3.5, 4],
              ],
            },
            { type: 'write', text: 'Same radius and same height', color: BLUE },
          ],
        },
        {
          say: r`Most people say "twice" — in the drawing the cone looks like half of the cylinder. But if you do the experiment, you have to pour exactly three times! Why exactly three? The same one third appears in the formula for the volume of a pyramid. Let's find the reason.`,
          board: [
            { type: 'write', text: 'Guess: 2 times? Experiment: 3 times!', color: RED },
            { type: 'write', text: r`Why $\frac{1}{3}$?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Experiment 1.} If we tilt a stack of identical sheets, its shape changes, but its volume doesn't: both the number of sheets and the area of each one stay the same. So the volume of a solid whose cross-section at every height has area $S$ is $S \cdot h$ — whether it is right or oblique.

\textbf{Experiment 2.} A cube with edge $a$ can be cut along the diagonals coming out of one vertex into three \emph{identical} pyramids. The base of each is a face of the cube ($a^2$), and the height is $a$. So $V_{\text{pyr}} = \frac{1}{3}a^3 = \frac{1}{3} \cdot a^2 \cdot a = \frac{1}{3}Sh$.`,
      steps: [
        {
          say: r`Let's do two experiments. The first: there's a stack of paper on the table. If we tilt the stack, it turns into an oblique prism. Has the volume changed? No — both the number of sheets and the area of each sheet are the same. So the volume is the base area times the height, whether the prism is right or oblique.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-3, -3],
                [-3, 3],
                [-7, 3],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0, -3],
                [4, -3],
                [7, 3],
                [3, 3],
              ],
            },
            { type: 'line', from: [-7, 0], to: [-3, 0] },
            { type: 'line', from: [1.5, 0], to: [5.5, 0] },
            { type: 'write', text: r`Same cross-sections → $V = S \cdot h$`, color: GREEN },
          ],
        },
        {
          say: r`The second experiment is cutting a cube. Take one vertex of the cube and draw diagonals from it to the other vertices. The cube falls apart into three identical pyramids! The base of each is a face of the cube, and the height is an edge of the cube. Three equal pyramids make up one cube, so each one is a third of the cube.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [1, -4],
                [1, 1],
                [-4, 1],
              ],
            },
            { type: 'line', from: [1, -4], to: [3, -2.5] },
            { type: 'line', from: [3, -2.5], to: [3, 2.5] },
            { type: 'line', from: [3, 2.5], to: [-2, 2.5] },
            { type: 'line', from: [-2, 2.5], to: [-4, 1] },
            { type: 'line', from: [1, 1], to: [3, 2.5] },
            { type: 'line', from: [-2, 2.5], to: [-4, -4], color: RED },
            { type: 'line', from: [-2, 2.5], to: [1, -4], color: RED },
            { type: 'line', from: [-2, 2.5], to: [1, 1], color: RED },
            { type: 'line', from: [-2, 2.5], to: [3, -2.5], color: RED },
            {
              type: 'formula',
              latex: r`V_{\text{pyr}} = \frac{1}{3}a^3 = \frac{1}{3} \cdot a^2 \cdot a = \frac{1}{3}Sh`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own: a cube with edge six was cut the same way into three identical pyramids. What is the volume of each pyramid?`,
          board: [{ type: 'write', text: r`Cube $a = 6$ → $3$ pyramids: $\ V = \ ?$`, color: RED }],
          check: {
            question: r`The volume of one of the three equal pyramids a cube with edge $6$ is cut into:`,
            choices: ['$216$', '$72$', '$108$', '$36$'],
            answerIndex: 1,
            explanation: r`$V_{\text{cube}} = 6^3 = 216$, and a pyramid is a third of the cube: $72 = \frac{1}{3} \cdot 36 \cdot 6$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Cavalieri's principle]
If the cross-sections of two solids by every plane parallel to the base have equal areas, then the volumes of these solids are equal.
\end{theorem}
\begin{property}[prism and cylinder]
The cross-section at every height equals the base, so
\[ V_{\text{prism}} = S \cdot h, \qquad V_{\text{cyl}} = \pi r^2 h. \]
\end{property}
\begin{property}[pyramid and cone]
Pyramids with equal bases and equal heights have equal cross-sections (a cross-section is similar to the base, $k = \frac{h - x}{h}$), so their volumes are equal. A triangular prism splits into three pyramids of equal volume (in pairs with equal bases and heights), so
\[ V_{\text{pyr}} = \frac{1}{3}Sh, \qquad V_{\text{cone}} = \frac{1}{3}\pi r^2 h. \]
\end{property}
\begin{property}[surface areas]
Cylinder: $S_{\text{lat}} = 2\pi rh$ (the net is a rectangle with sides $2\pi r$ and $h$), $S_{\text{total}} = 2\pi rh + 2\pi r^2$. Cone: $S_{\text{lat}} = \pi rl$ ($l$ is the slant height), $S_{\text{total}} = \pi r(r + l)$. Regular pyramid: $S_{\text{lat}} = \frac{1}{2}P_{\text{base}} \cdot h_a$ ($h_a$ is the slant height of a face, the apothem).
\end{property}`,
      steps: [
        {
          say: r`The paper-stack experiment has a scientific name — Cavalieri's principle: if the cross-sections of two solids at every height have equal areas, then their volumes are equal. In a prism and a cylinder, every cross-section equals the base. So the volume of both is the base area times the height. For a cylinder the base is a circle, pi r squared.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Cavalieri: equal cross-sections → equal volumes', color: BLUE },
            {
              type: 'formula',
              latex: r`V_{\text{prism}} = Sh,\qquad V_{\text{cyl}} = \pi r^2 h`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In a pyramid and a cone, the cross-section shrinks toward the top. Pyramids with the same base and height have equal cross-sections, so their volumes are equal — that's why the result for the cube holds for every pyramid. One third, times the base area, times the height. A cone is like a pyramid with a circular base: one third pi r squared h. That's the secret of the cups!`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [0, 4],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, -3], color: RED },
            { type: 'point', at: [0.2, 0.3], label: 'h' },
            { type: 'point', at: [1.4, -3.8], label: 'r' },
            {
              type: 'formula',
              latex: r`V_{\text{pyr}} = \frac{1}{3}Sh,\qquad V_{\text{cone}} = \frac{1}{3}\pi r^2 h`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We'll also need surface areas. If we unroll the lateral surface of a cylinder, we get a rectangle: one side is the circumference and the other is the height — in total, two pi r h. The lateral surface area of a cone is pi r l, where l is the slant height. For the total surface area, we add the areas of the bases.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Cylinder: $\ S_{\text{lat}} = 2\pi rh$, $\ S_{\text{total}} = 2\pi rh + 2\pi r^2$`,
            },
            {
              type: 'write',
              text: r`Cone: $\ S_{\text{lat}} = \pi rl$, $\ S_{\text{total}} = \pi r(r + l)$`,
            },
            {
              type: 'write',
              text: r`Pyramid: $\ S_{\text{lat}} = \frac{1}{2}P \cdot h_a$ ($h_a$ — slant height)`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The base radius of a cone is three, and the height is four. What is its volume?`,
          board: [{ type: 'write', text: r`Cone: $r = 3$, $\ h = 4$`, color: RED }],
          check: {
            question: r`The volume of a cone with $r = 3$, $h = 4$:`,
            choices: [r`$36\pi$`, r`$12\pi$`, r`$4\pi$`, r`$15\pi$`],
            answerIndex: 1,
            explanation: r`$V = \frac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$ ($36\pi$ is the volume of a cylinder with the same dimensions).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[solving a volume problem]
\begin{enumerate}
\item Identify the type of solid: "$Sh$" (prism, cylinder) or "$\frac{1}{3}Sh$" (pyramid, cone).
\item Find the base area (triangle, square, circle…).
\item Find the height: it is \emph{perpendicular} to the base. The height is often found from a right triangle with the Pythagorean theorem: in a cone $h^2 + r^2 = l^2$; in a regular pyramid $h^2 + \left(\frac{a}{2}\right)^2 = h_a^2$ (through the slant height) or $h^2 + R^2 = b^2$ (through the lateral edge, $R$ is the radius of the circle circumscribed about the base).
\item Substitute into the formula.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now the algorithm. First, identify the type of solid: a prism and a cylinder have S times h, a pyramid and a cone have one third of S times h. Second, the base area. Third, and hardest, the height. The height is perpendicular to the base; the slant height of a cone, a lateral edge or the slant height of a pyramid's face is not the height!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $Sh$ or $\frac{1}{3}Sh$?`, color: BLUE },
            { type: 'write', text: r`2) The base area $S$`, color: BLUE },
            { type: 'write', text: r`3) The height $h \perp$ the base`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`We usually find the height from a right triangle. Look at the cross-section of a cone through its axis: the height, the radius and the slant height form a right triangle, and the slant height is the hypotenuse. In a pyramid, such a triangle is formed by the height, the distance from the center of the base to the midpoint of a side, and the slant height of a face.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [0, 1],
              ],
            },
            { type: 'line', from: [0, 1], to: [0, -3], color: RED },
            { type: 'angle', vertex: [0, -3], a: [3, -3], b: [0, 1] },
            { type: 'point', at: [1.8, -0.7], label: 'l' },
            { type: 'formula', latex: r`h^2 + r^2 = l^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn: the slant height of a cone is ten, and the base radius is six. First find the height, then the volume.`,
          board: [
            { type: 'write', text: r`$l = 10$, $\ r = 6$: $\ h = \ ?$, $\ V = \ ?$`, color: RED },
          ],
          check: {
            question: r`The volume of a cone with $l = 10$, $r = 6$:`,
            choices: [r`$120\pi$`, r`$96\pi$`, r`$288\pi$`, r`$360\pi$`],
            answerIndex: 1,
            explanation: r`$h = \sqrt{100 - 36} = 8$, $\ V = \frac{1}{3}\pi \cdot 36 \cdot 8 = 96\pi$. ($120\pi$ is a mistake: the slant height was taken as the height.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The base of a right prism is a right triangle with legs $3$ and $4$, and the height of the prism is $10$. Find the volume.
\end{example}
\begin{solution}
$S = \frac{1}{2} \cdot 3 \cdot 4 = 6$, $\ V = 6 \cdot 10 = 60$.
\end{solution}
\begin{example}
A cylinder: $r = 2$, $h = 5$. Find the volume and the total surface area.
\end{example}
\begin{solution}
$V = \pi \cdot 4 \cdot 5 = 20\pi$; $\ S = 2\pi \cdot 2 \cdot 5 + 2\pi \cdot 4 = 20\pi + 8\pi = 28\pi$.
\end{solution}
\begin{example}
The base side of a regular square pyramid is $6$, and the height is $4$. Find the volume and the lateral surface area.
\end{example}
\begin{solution}
$V = \frac{1}{3} \cdot 36 \cdot 4 = 48$. Slant height: $h_a = \sqrt{4^2 + 3^2} = 5$, $\ S_{\text{lat}} = \frac{1}{2} \cdot 24 \cdot 5 = 60$.
\end{solution}
\begin{example}
The water from a cylinder with radius $3$ and height $4$ was poured entirely into a conical container with radius $3$, and it filled it to the top. What is the height of the cone?
\end{example}
\begin{solution}
$\pi \cdot 9 \cdot 4 = \frac{1}{3}\pi \cdot 9 \cdot H$, $\ H = 12$ — three times as tall.
\end{solution}
\begin{example}[exam level]
The base side of a regular square pyramid is $6\sqrt{2}$, and the lateral edge is $10$. Find the volume.
\end{example}
\begin{solution}
The diagonal of the base is $6\sqrt{2} \cdot \sqrt{2} = 12$; half of it is $AO = 6$. $SO = \sqrt{10^2 - 6^2} = 8$. $\ S = (6\sqrt{2})^2 = 72$, $\ V = \frac{1}{3} \cdot 72 \cdot 8 = 192$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is a prism: the base is a right triangle with legs three and four, and the height is ten. The base area is half of three times four, six. The volume is sixty. The second is a cylinder with radius two and height five. The volume is pi times four times five, twenty pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $S = \frac{1}{2} \cdot 3 \cdot 4 = 6$, $\ V = 6 \cdot 10 = 60$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`2) Cylinder $r = 2$, $\ h = 5$: $\ V = \pi \cdot 4 \cdot 5 = 20\pi$`,
              color: BLUE,
            },
            { type: 'write', text: r`$S_{\text{total}} = 2\pi rh + 2\pi r^2 = \ ?$` },
          ],
          check: {
            question: r`The total surface area of the cylinder ($r = 2$, $h = 5$):`,
            choices: [r`$20\pi$`, r`$24\pi$`, r`$28\pi$`, r`$40\pi$`],
            answerIndex: 2,
            explanation: r`$2\pi \cdot 2 \cdot 5 + 2\pi \cdot 2^2 = 20\pi + 8\pi = 28\pi$.`,
          },
        },
        {
          say: r`The third is a regular square pyramid: base side six, height four. The volume: a third of thirty-six times four — forty-eight. For the lateral surface area we need the slant height — the height of a lateral face. It forms a right triangle with the height of the pyramid and half the base side: four and three, so the slant height is five. The lateral surface area is half the perimeter times the slant height: sixty.`,
          board: [
            ...pyramid(),
            { type: 'line', from: [0, 3], to: [-1, -3], color: GREEN },
            { type: 'point', at: [-1, -3], label: 'M' },
            {
              type: 'write',
              text: r`3) $a = 6$, $\ SO = 4$: $\ V = \frac{1}{3} \cdot 36 \cdot 4 = 48$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$SM = \sqrt{4^2 + 3^2} = 5$, $\ S_{\text{lat}} = \frac{1}{2} \cdot 24 \cdot 5 = 60$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The fourth — back to the cups. The water from a cylinder with radius three and height four filled a cone with radius three. Set the volumes equal: pi times nine times four equals one third of pi times nine times capital H. Capital H is twelve, that is, three times as tall. One more confirmation: with the same base and height, a cone is one third of a cylinder.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\pi \cdot 9 \cdot 4 = \frac{1}{3}\pi \cdot 9 \cdot H$`,
              color: BLUE,
            },
            { type: 'write', text: r`$H = 12$ — $3$ times as tall`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. A regular square pyramid: base side six root two, lateral edge ten. The height isn't given. The height falls to the center of the base. The height, the lateral edge and half the diagonal form a right triangle. The diagonal is the side times root two, that is, twelve, and half of it is six. Now find the height and the volume.`,
          board: [
            ...pyramid(),
            { type: 'line', from: [-4, -3], to: [4, -1], color: BLUE },
            { type: 'write', text: r`5) $AB = 6\sqrt{2}$, $\ SA = 10$`, color: BLUE },
            { type: 'write', text: r`$AC = 6\sqrt{2} \cdot \sqrt{2} = 12$, $\ AO = 6$` },
            { type: 'write', text: r`$SO = \sqrt{10^2 - 6^2} = \ ?$` },
          ],
          check: {
            question: r`What is the volume of the pyramid?`,
            choices: ['$576$', '$240$', '$192$', '$96$'],
            answerIndex: 2,
            explanation: r`$SO = 8$, $\ S_{\text{base}} = (6\sqrt{2})^2 = 72$, $\ V = \frac{1}{3} \cdot 72 \cdot 8 = 192$ ($576 = 72 \cdot 8$ — the $\frac{1}{3}$ was forgotten).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Forgetting the $\frac{1}{3}$ for a pyramid and a cone: "$V = Sh$" is the volume of a prism (cylinder), which is $3$ times the volume of the pyramid.
\end{remark}
\begin{remark}[mistake 2]
Taking the slant height of a cone, a lateral edge or the slant height of a pyramid's face as the height. If a cone has $l = 10$, $r = 6$, then $h = 8$, not $10$. The height is a segment perpendicular to the base.
\end{remark}
\begin{remark}[mistake 3]
Substituting the diameter instead of the radius: for a cylinder with diameter $6$ and height $5$, writing "$V = \pi \cdot 36 \cdot 5 = 180\pi$" is \emph{wrong}. $r = 3$: $V = \pi \cdot 9 \cdot 5 = 45\pi$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is forgetting the one third for a pyramid and a cone. Then the answer comes out three times too big, and it's usually among the options as a trap. The second is taking a slant height as the height. Slant heights are slanted, but the height drops perpendicularly onto the base.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$V_{\text{pyr}} = Sh$ ✗ $\qquad \frac{1}{3}Sh$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$h = l$ ✗ $\qquad h = \sqrt{l^2 - r^2}$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is mixing up the diameter and the radius. If the problem says "diameter six", the radius is three. In the formula the radius is squared, so this mistake makes the answer four times too big! When reading a problem, underline the word "diameter".`,
          board: [
            { type: 'write', text: r`"Diameter $6$" → $r = 3$`, color: GREEN },
            {
              type: 'write',
              text: r`$d$ instead of $r$: the answer is $4$ times too big!`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. The diameter of the base of a cylinder is six, and the height is five. What is the volume?`,
          board: [{ type: 'write', text: r`Cylinder: $d = 6$, $\ h = 5$`, color: RED }],
          check: {
            question: r`The volume of a cylinder with diameter $6$ and height $5$:`,
            choices: [r`$180\pi$`, r`$45\pi$`, r`$30\pi$`, r`$15\pi$`],
            answerIndex: 1,
            explanation: r`$r = 3$: $V = \pi \cdot 9 \cdot 5 = 45\pi$ ($180\pi$ — the diameter was substituted; $15\pi$ — an extra $\frac{1}{3}$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Prism and cylinder: $V = Sh$; for a cylinder $V = \pi r^2 h$.
\item Pyramid and cone: $V = \frac{1}{3}Sh$; for a cone $V = \frac{1}{3}\pi r^2 h$.
\item Cavalieri's principle: solids with equal cross-sections have equal volumes.
\item Surface areas: cylinder $S_{\text{lat}} = 2\pi rh$, cone $S_{\text{lat}} = \pi rl$, regular pyramid $S_{\text{lat}} = \frac{1}{2}P h_a$.
\item The height is perpendicular to the base; it is most often found with the Pythagorean theorem.
\end{itemize}
\textbf{Next:} the volume of a sphere $V = \frac{4}{3}\pi R^3$ and its surface area $S = 4\pi R^2$, the frustum of a cone and of a pyramid, combinations of solids.`,
      steps: [
        {
          say: r`Let's sum up. There are two families of solids: the prism and the cylinder — base area times height; the pyramid and the cone — one third of that. We saw this one third by cutting a cube into three equal pyramids. The height is always perpendicular to the base and is most often found with the Pythagorean theorem.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`V_{\text{prism}} = Sh,\qquad V_{\text{cyl}} = \pi r^2 h`,
            },
            {
              type: 'formula',
              latex: r`V_{\text{pyr}} = \frac{1}{3}Sh,\qquad V_{\text{cone}} = \frac{1}{3}\pi r^2 h`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$h \perp$ the base; $\ h^2 + r^2 = l^2$` },
          ],
        },
        {
          say: r`Volumes of solids almost always appear in the solid geometry part of the National Certificate exam. Next lesson we'll study the volume and surface area of a sphere — Cavalieri's principle works there too. In the exercises, first make a drawing and pick out the right triangle that gives you the height. Good luck!`,
          board: [
            { type: 'write', text: r`Next: sphere $V = \frac{4}{3}\pi R^3$, $\ S = 4\pi R^2$` },
            { type: 'write', text: 'For the height — a right triangle!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
