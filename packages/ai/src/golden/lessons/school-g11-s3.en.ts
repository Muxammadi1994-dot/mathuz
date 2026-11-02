import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Points of an ellipse (a circle in perspective): centre (cx, cy), semi-axes rx, ry, angles a0 → a1 in degrees. */
const ell = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i): P => {
    const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [round(cx + rx * Math.cos(t)), round(cy + ry * Math.sin(t))];
  });
/** A full ellipse (a visible circle). */
const oval = (cx: number, cy: number, rx: number, ry: number) => ({
  type: 'polygon' as const,
  points: ell(cx, cy, rx, ry, 0, 360, 24).slice(0, 24),
});
/** Base circle: the front half is visible (closed by a diameter), the back half is grey (hidden). */
const base = (cx: number, cy: number, rx: number, ry: number) => {
  const back = ell(cx, cy, rx, ry, 0, 180, 8);
  return [
    { type: 'polygon' as const, points: ell(cx, cy, rx, ry, 180, 360, 12) },
    ...back.slice(1).map((p, i) => ({
      type: 'line' as const,
      from: back[i]!,
      to: p,
      color: GRAY,
    })),
  ];
};

/** Grade 11. Solids: polyhedra, solids of revolution, volume and surface area — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s3',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Solids: prism, pyramid, cylinder, cone, sphere',
    objectives: [
      'Identify the elements of a prism, pyramid, cylinder, cone and sphere (height, slant height, generator, axial section)',
      'Find a right triangle inside a solid and calculate the required element with Pythagoras’ theorem',
      'Apply the formulas for lateral and total surface area',
      'Calculate the volume of a prism, cylinder, pyramid, cone and sphere',
      'Solve solid-geometry problems at national certificate exam level',
    ],
    prerequisites: [
      'Pythagoras’ theorem',
      'Areas of polygons, area of a circle and circumference',
      'Perpendicular lines and planes in space',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: plane geometry formulas',
        goal: 'Refresh the area and length formulas needed in solid geometry',
        keyPoints: [
          'Square a^2, rectangle ab, triangle (1/2)ah',
          'Area of a circle πr^2, circumference 2πr',
          'Pythagoras’ theorem c^2 = a^2 + b^2',
        ],
        exampleIdeas: ['r = 3: A = 9π, C = 6π'],
      },
      {
        id: 'prism',
        kind: 'define',
        title: 'Prism and cuboid',
        goal: 'Definition of a prism, lateral surface area of a right prism, diagonal of a cuboid',
        keyPoints: [
          'Prism: two congruent parallel polygonal bases, lateral faces are parallelograms',
          'Right prism: S_lat = P_base · h',
          'd^2 = a^2 + b^2 + c^2, diagonal of a cube a√3',
        ],
        exampleIdeas: ['2, 3, 6 → d = 7'],
      },
      {
        id: 'pyramid',
        kind: 'define',
        title: 'Regular pyramid',
        goal: 'Elements of a pyramid and its key right triangles',
        keyPoints: [
          'Regular pyramid: regular base, apex projects onto the centre of the base',
          'Slant height m: m^2 = h^2 + (a/2)^2',
          'S_lat = (1/2) P_base · m, S = S_lat + S_base',
        ],
        exampleIdeas: ['a = 6, h = 4: m = 5, S_lat = 60, S = 96', 'a = 8, h = 3: m = 5'],
      },
      {
        id: 'revolution',
        kind: 'define',
        title: 'Solids of revolution: cylinder, cone, sphere',
        goal: 'How solids of revolution are formed, their elements and surface area formulas',
        keyPoints: [
          'Cylinder: a rotated rectangle, S_lat = 2πrh, S = 2πr(r + h)',
          'Cone: a rotated right triangle, l^2 = r^2 + h^2, S_lat = πrl',
          'Sphere: S = 4πR^2; radius of a cross-section ρ = √(R^2 − d^2)',
        ],
        exampleIdeas: ['r = 3, h = 4: l = 5, S = 24π', 'cross-section 9π, d = 4: R = 5, S = 100π'],
      },
      {
        id: 'volumes',
        kind: 'theorem',
        title: 'Volume formulas',
        goal: 'Volumes of prism and cylinder, pyramid and cone, sphere; the meaning of the factor 1/3',
        keyPoints: [
          'V = S_base · h (prism, cylinder)',
          'V = (1/3) S_base · h (pyramid, cone)',
          'V = (4/3)πR^3 (sphere)',
        ],
        exampleIdeas: ['cone r = 3, h = 4: V = 12π', 'a cube splits into three equal pyramids'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Problem-solving method',
        goal: 'Find the required element from a right triangle inside the solid',
        keyPoints: [
          'Decide which element is missing from the formula',
          'Find a right triangle that contains this element',
          'Pythagoras’ theorem, then the formula',
        ],
        exampleIdeas: ['a = 4, l = 6: h^2 = l^2 − a^2/2 = 28, V = 32√7/3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: cube → axial section of a cylinder → cross-section of a sphere → rising water',
        keyPoints: [
          'Volume and surface area of a cube from its diagonal',
          'A cylinder whose axial section is a square',
          'Surface area and volume of a sphere from a cross-section',
          'Volume of a submerged solid = volume of displaced water',
        ],
        exampleIdeas: [
          'cube d = 6√3: a = 6, V = 216, S = 216',
          'cylinder, axial section 6 × 6: V = 54π, S = 54π',
          'R = 5: S = 100π, V = 500π/3',
          'container R = 6, ball r = 3: Δh = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at mistakes that often appear in exams',
        keyPoints: [
          'Using the height instead of the slant height in a cone’s lateral area: πrh',
          'Forgetting 1/3 in the volume of a pyramid or cone',
          'Using the pyramid’s height instead of its slant height',
          'Taking the surface area of a sphere as πR^2',
        ],
        exampleIdeas: [
          'r = 3, h = 4: πrh = 12π ✗, πrl = 15π ✓',
          'a = 6, h = 4: S_lat = 60, not 48',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the system of formulas together',
        keyPoints: [
          'In a solid-geometry problem, first find a right triangle inside the solid: height, slant height, generator, radius and edges are linked by Pythagoras’ theorem.',
          'The volume of a prism or cylinder is V = S_base · h, while a pyramid or cone has one third of that: V = (1/3) S_base · h; the volume of a sphere is V = (4/3)πR^3.',
          'Lateral area: P·h for a right prism, (1/2)P·m for a regular pyramid, 2πrh for a cylinder, πrl for a cone; the surface area of a sphere is 4πR^2.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In solid geometry the surface of a solid is made of flat shapes, so we need plane geometry formulas:
\begin{itemize}
\item square: $S = a^2$; rectangle: $S = ab$; triangle: $S = \frac{1}{2} a h_a$;
\item equilateral triangle: $S = \frac{a^2\sqrt{3}}{4}$; diagonal of a square: $a\sqrt{2}$;
\item circle: $S = \pi r^2$; circumference: $C = 2\pi r$;
\item Pythagoras’ theorem: $c^2 = a^2 + b^2$.
\end{itemize}`,
      steps: [
        {
          say: r`Hello everyone! Today we work with solids in space — the prism, pyramid, cylinder, cone and sphere. The surface of every solid is built from flat shapes, so first let's recall the plane geometry formulas. Pythagoras' theorem in particular will be our most-used tool today.`,
          board: [
            { type: 'write', text: 'Plane geometry', color: BLUE },
            {
              type: 'write',
              text: r`$S_{sq} = a^2$, $\ S_{\triangle} = \frac{1}{2}ah$, $\ d_{sq} = a\sqrt{2}$`,
            },
            { type: 'write', text: r`$S_{circle} = \pi r^2$, $\ C = 2\pi r$` },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A quick warm-up. What is the area of a circle with radius three? Square the radius and multiply by pi. Don't mix it up with the circumference: that is two pi r, which is six pi.`,
          board: [{ type: 'write', text: r`$r = 3$: $\ S = \ ?$, $\ C = \ ?$`, color: RED }],
          check: {
            question: r`What is the area of a circle with radius $3$?`,
            choices: [r`$9\pi$`, r`$6\pi$`, r`$3\pi$`, r`$18\pi$`],
            answerIndex: 0,
            explanation: r`$S = \pi r^2 = 9\pi$; $6\pi$ is the circumference $2\pi r$.`,
          },
        },
      ],
    },
    /* 2. prism */
    {
      materialLatex: r`\begin{definition}
A \textbf{prism} is a polyhedron with two faces (the bases) that are congruent polygons in parallel planes, while all the other faces (the lateral faces) are parallelograms. If the lateral edges are perpendicular to the base, the prism is called \textbf{right}; a right prism whose base is a regular polygon is a \textbf{regular} prism.
\end{definition}
The lateral faces of a right prism are rectangles of height $h$, so
\[ S_{lat} = P_{base} \cdot h, \qquad S_{total} = S_{lat} + 2S_{base}. \]
\begin{theorem}
The diagonal of a cuboid with dimensions $a$, $b$, $c$ satisfies $d^2 = a^2 + b^2 + c^2$. For a cube, $d = a\sqrt{3}$.
\end{theorem}
\begin{proof}
In $ABCDA_1B_1C_1D_1$ the diagonal of the base is $AC^2 = a^2 + b^2$. Since $CC_1 \perp (ABC)$, triangle $ACC_1$ is right-angled: $AC_1^2 = AC^2 + CC_1^2 = a^2 + b^2 + c^2$.
\end{proof}`,
      steps: [
        {
          say: r`Let's start with the prism. A prism has two bases — congruent polygons in parallel planes — and its lateral faces are parallelograms. The picture shows a cuboid: notice that we draw the hidden edges in grey — in solid geometry we do this instead of dashed lines.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$ABCDA_1B_1C_1D_1$ — cuboid`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [1, -5],
                [1, 1],
                [-5, 1],
              ],
              labels: ['A', 'B', 'B₁', 'A₁'],
            },
            {
              type: 'polygon',
              points: [
                [-5, 1],
                [1, 1],
                [4, 3.5],
                [-2, 3.5],
              ],
              labels: ['', '', 'C₁', 'D₁'],
            },
            {
              type: 'polygon',
              points: [
                [1, -5],
                [4, -2.5],
                [4, 3.5],
                [1, 1],
              ],
              labels: ['', 'C', '', ''],
            },
            { type: 'line', from: [-5, -5], to: [-2, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [4, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [-2, 3.5], color: GRAY },
            { type: 'point', at: [-2, -2.5], label: 'D' },
          ],
        },
        {
          say: r`In a right prism the lateral faces are rectangles whose height equals the height of the prism. If we place them side by side, we get one big rectangle: its length is the perimeter of the base and its width is $h$. So the lateral area is the perimeter times the height.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S_{lat} = P_{base} \cdot h` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`S_{total} = S_{lat} + 2S_{base}` },
          ],
        },
        {
          say: r`Now the diagonal. First the base diagonal $AC$: by Pythagoras it is $a^2 + b^2$. The edge $CC_1$ is perpendicular to the base, so triangle $ACC_1$ is right-angled. Pythagoras again: $AC_1^2 = a^2 + b^2 + c^2$. For a cube this is $a\sqrt{3}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AC^2 = a^2 + b^2$, $\ CC_1 \perp (ABC)$` },
            { type: 'formula', latex: r`d^2 = a^2 + b^2 + c^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Cube: $d = a\sqrt{3}$`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [1, -5],
                [1, 1],
                [-5, 1],
              ],
              labels: ['A', 'B', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-5, 1],
                [1, 1],
                [4, 3.5],
                [-2, 3.5],
              ],
              labels: ['', '', 'C₁', ''],
            },
            {
              type: 'polygon',
              points: [
                [1, -5],
                [4, -2.5],
                [4, 3.5],
                [1, 1],
              ],
              labels: ['', 'C', '', ''],
            },
            { type: 'line', from: [-5, -5], to: [-2, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [4, -2.5], color: GRAY },
            { type: 'line', from: [-2, -2.5], to: [-2, 3.5], color: GRAY },
            { type: 'line', from: [-5, -5], to: [4, -2.5], color: BLUE },
            { type: 'line', from: [-5, -5], to: [4, 3.5], color: RED },
          ],
          check: {
            question: r`Find the diagonal of a cuboid with dimensions $2$, $3$ and $6$.`,
            choices: ['$7$', '$11$', r`$\sqrt{13}$`, '$6$'],
            answerIndex: 0,
            explanation: r`$d^2 = 4 + 9 + 36 = 49$, $d = 7$.`,
          },
        },
      ],
    },
    /* 3. pyramid */
    {
      materialLatex: r`\begin{definition}
A pyramid whose base is a regular polygon and whose apex projects onto the centre of the base is called a \textbf{regular pyramid}. The height of a lateral face drawn from the apex is called the \textbf{slant height} ($m$).
\end{definition}
In a regular square pyramid $SABCD$ ($O$ is the centre of the base, $M$ is the midpoint of $AB$, $SO = h$, $SA = l$) there are three right triangles:
\[ \triangle SOM:\ m^2 = h^2 + \left(\frac{a}{2}\right)^2, \qquad \triangle SMA:\ l^2 = m^2 + \left(\frac{a}{2}\right)^2, \qquad \triangle SOA:\ l^2 = h^2 + \frac{a^2}{2}. \]
\begin{rule}
\[ S_{lat} = \frac{1}{2} P_{base} \cdot m, \qquad S_{total} = S_{lat} + S_{base}. \]
\end{rule}
\begin{example}
$a = 6$, $h = 4$: $m = \sqrt{16 + 9} = 5$, $S_{lat} = \frac{1}{2} \cdot 24 \cdot 5 = 60$, $S = 60 + 36 = 96$.
\end{example}`,
      steps: [
        {
          say: r`Now the regular pyramid. Its base is a square, the apex $S$ projects onto the centre $O$ of the base, and $SO$ is the height. The height $SM$ of a lateral face is called the slant height. Red is the height, green is the slant height. Never mix them up!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$SO = h$ — height`, color: RED },
            { type: 'write', text: r`$SM = m$ — slant height`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [-5, -5],
                [2, -5],
              ],
              labels: ['S', 'A', 'B'],
            },
            {
              type: 'polygon',
              points: [
                [0, 5],
                [2, -5],
                [5, -2],
              ],
              labels: ['', '', 'C'],
            },
            { type: 'line', from: [-5, -5], to: [-2, -2], color: GRAY },
            { type: 'line', from: [-2, -2], to: [5, -2], color: GRAY },
            { type: 'line', from: [0, 5], to: [-2, -2], color: GRAY },
            { type: 'point', at: [-2, -2], label: 'D' },
            { type: 'line', from: [0, 5], to: [0, -3.5], color: RED },
            { type: 'line', from: [0, -3.5], to: [-1.5, -5], color: GRAY },
            { type: 'line', from: [0, 5], to: [-1.5, -5], color: GREEN },
            { type: 'point', at: [0, -3.5], label: 'O' },
            { type: 'point', at: [-1.5, -5], label: 'M' },
          ],
        },
        {
          say: r`Three right triangles are hidden inside the pyramid. From $SOM$ we get the slant height: height squared plus half the side squared. From $SMA$ — the lateral edge. From $SOA$ — the lateral edge again, but here $OA$ is half the diagonal, $OA^2 = \frac{a^2}{2}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\triangle SOM$: $\ m^2 = h^2 + \left(\frac{a}{2}\right)^2$` },
            { type: 'write', text: r`$\triangle SMA$: $\ l^2 = m^2 + \left(\frac{a}{2}\right)^2$` },
            { type: 'write', text: r`$\triangle SOA$: $\ l^2 = h^2 + \frac{a^2}{2}$` },
            { type: 'formula', latex: r`S_{lat} = \frac{1}{2} P_{base} \cdot m` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`A regular square pyramid has base side $8$ and height $3$. Find its slant height.`,
            choices: ['$5$', r`$\sqrt{73}$`, '$4$', '$7$'],
            answerIndex: 0,
            explanation: r`$m^2 = h^2 + \left(\frac{a}{2}\right)^2 = 9 + 16 = 25$, $m = 5$.`,
          },
        },
        {
          say: r`Example: base side six, height four. Slant height: nine plus sixteen is twenty-five, so five. The lateral area is half the perimeter times the slant height: twelve times five, sixty. For the total area we add the base area, thirty-six: ninety-six.`,
          board: [
            { type: 'write', text: r`$a = 6$, $h = 4$: $\ m = \sqrt{16 + 9} = 5$`, color: BLUE },
            { type: 'write', text: r`$S_{lat} = \frac{1}{2} \cdot 24 \cdot 5 = 60$` },
            { type: 'write', text: r`$S = 60 + 36 = 96$`, color: GREEN },
          ],
        },
      ],
    },
    /* 4. revolution */
    {
      materialLatex: r`\begin{definition}
Rotating a rectangle about one of its sides gives a \textbf{cylinder}, rotating a right triangle about one of its legs gives a \textbf{cone}, and rotating a semicircle about its diameter gives a \textbf{sphere} (a solid ball).
\end{definition}
\begin{property}
\begin{itemize}
\item Cylinder ($r$, $h$): the axial section is a $2r \times h$ rectangle; $S_{lat} = 2\pi r h$, $S = 2\pi r(r + h)$.
\item Cone ($r$, $h$, slant height $l$): $l^2 = r^2 + h^2$; $S_{lat} = \pi r l$, $S = \pi r(r + l)$.
\item Sphere ($R$): $S = 4\pi R^2$. A plane at distance $d$ from the centre cuts it in a circle of radius $\rho = \sqrt{R^2 - d^2}$.
\end{itemize}
\end{property}
\begin{remark}
When the lateral surface of a cylinder is unrolled, it becomes a rectangle with sides $2\pi r$ and $h$; for a cone it becomes a circular sector of radius $l$.
\end{remark}
\begin{example}
A triangle with legs $3$ and $4$ is rotated about the leg of length $4$: $r = 3$, $h = 4$, $l = 5$, $S = \pi \cdot 3(3 + 5) = 24\pi$.
\end{example}`,
      steps: [
        {
          say: r`Now solids of revolution. If we rotate a rectangle about one of its sides, we get a cylinder. If we unroll its curved surface, we get a rectangle: one side is the circumference $2\pi r$, the other is the height. So the lateral area is $2\pi r h$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Cylinder', color: BLUE },
            { type: 'formula', latex: r`S_{lat} = 2\pi r h, \quad S = 2\pi r(r + h)` },
            { type: 'box', color: RED },
            oval(0, 4, 4, 1.2),
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [-4, -5], to: [-4, 4] },
            { type: 'line', from: [4, -5], to: [4, 4] },
            { type: 'line', from: [0, -5], to: [4, -5], color: RED },
            { type: 'line', from: [0, -5], to: [0, 4], color: BLUE },
            { type: 'point', at: [2, -4.6], label: 'r' },
            { type: 'point', at: [0, -0.5], label: 'h' },
          ],
          check: {
            question: r`What is the total surface area of a cylinder with radius $2$ and height $5$?`,
            choices: [r`$28\pi$`, r`$20\pi$`, r`$24\pi$`, r`$14\pi$`],
            answerIndex: 0,
            explanation: r`$S = 2\pi r(r + h) = 2\pi \cdot 2 \cdot 7 = 28\pi$.`,
          },
        },
        {
          say: r`If we rotate a right triangle about one of its legs, we get a cone. The height, radius and slant height form a right triangle: $l^2 = r^2 + h^2$. And in the lateral area formula it is the slant height, not the height, that appears: $\pi r l$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Cone', color: BLUE },
            { type: 'write', text: r`$l^2 = r^2 + h^2$` },
            { type: 'formula', latex: r`S_{lat} = \pi r l, \quad S = \pi r(r + l)` },
            { type: 'box', color: RED },
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [-4, -5], to: [0, 4] },
            { type: 'line', from: [4, -5], to: [0, 4], color: GREEN },
            { type: 'line', from: [0, -5], to: [4, -5], color: RED },
            { type: 'line', from: [0, -5], to: [0, 4], color: BLUE },
            { type: 'point', at: [0, 4], label: 'S' },
            { type: 'point', at: [0, -5], label: 'O' },
            { type: 'point', at: [4, -5], label: 'A' },
          ],
        },
        {
          say: r`Example: rotate a triangle with legs three and four about the leg of length four. The radius is three, the height four, the slant height five. Total area: $\pi \cdot 3 \cdot 8 = 24\pi$. The surface area of a sphere is $4\pi R^2$; a cross-section of a sphere is always a circle, and its radius is also found with Pythagoras.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$r = 3$, $h = 4$, $l = 5$: $\ S = \pi \cdot 3 \cdot (3 + 5) = 24\pi$`,
              color: GREEN,
            },
            { type: 'formula', latex: r`S_{sphere} = 4\pi R^2, \quad \rho = \sqrt{R^2 - d^2}` },
            { type: 'box', color: RED },
            { type: 'circle', center: [0, -1], r: 5 },
            ...base(0, -1, 5, 1.5),
            oval(0, 3, 3, 0.8),
            { type: 'line', from: [0, -1], to: [0, 3], color: BLUE },
            { type: 'line', from: [0, 3], to: [3, 3], color: RED },
            { type: 'line', from: [0, -1], to: [3, 3], color: GREEN },
            { type: 'point', at: [0, -1], label: 'O' },
          ],
          check: {
            question: r`A cross-section of a sphere at distance $4$ from its centre has area $9\pi$. Find the surface area of the sphere.`,
            choices: [r`$100\pi$`, r`$25\pi$`, r`$64\pi$`, r`$36\pi$`],
            answerIndex: 0,
            explanation: r`$\rho^2 = 9$, $R^2 = \rho^2 + d^2 = 9 + 16 = 25$, $S = 4\pi R^2 = 100\pi$.`,
          },
        },
      ],
    },
    /* 5. volumes (theorem) */
    {
      materialLatex: r`\begin{theorem}[volume formulas]
\begin{itemize}
\item Prism and cylinder: $V = S_{base} \cdot h$; cylinder: $V = \pi r^2 h$; cuboid: $V = abc$.
\item Pyramid and cone: $V = \frac{1}{3} S_{base} \cdot h$; cone: $V = \frac{1}{3}\pi r^2 h$.
\item Sphere: $V = \frac{4}{3}\pi R^3$.
\end{itemize}
\end{theorem}
\begin{remark}
The meaning of the factor $\frac{1}{3}$: a cube can be cut into six equal pyramids by segments from its centre to its vertices, or into three equal pyramids sharing one vertex. A pyramid is exactly three times smaller than a prism with the same base and height, and a cone is three times smaller than the matching cylinder.
\end{remark}
\begin{remark}
For similar solids, if the linear dimensions are multiplied by $k$, the surface area is multiplied by $k^2$ and the volume by $k^3$.
\end{remark}`,
      steps: [
        {
          say: r`Now volumes. The prism and cylinder are "straight" solids: volume is base area times height. For a cylinder the base is a circle, so we get $\pi r^2 h$. For a cuboid it is simply the product of the three dimensions.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`V_{prism} = S_{base} \cdot h, \quad V_{cyl} = \pi r^2 h`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`Cuboid: $V = abc$` },
          ],
        },
        {
          say: r`Pointed solids — the pyramid and the cone — are three times smaller than the prism or cylinder with the same base and height. In the picture a cone sits inside a cylinder: fill the cone with water and pour it in three times, and the cylinder is full. The volume of a sphere is $\frac{4}{3}\pi R^3$.`,
          board: [
            {
              type: 'formula',
              latex: r`V_{pyr} = \frac{1}{3} S_{base} h, \quad V_{cone} = \frac{1}{3}\pi r^2 h`,
            },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`V_{sphere} = \frac{4}{3}\pi R^3` },
            oval(0, 4, 4, 1.2),
            ...base(0, -5, 4, 1.2),
            { type: 'line', from: [-4, -5], to: [-4, 4] },
            { type: 'line', from: [4, -5], to: [4, 4] },
            { type: 'line', from: [-4, -5], to: [0, 4], color: BLUE },
            { type: 'line', from: [4, -5], to: [0, 4], color: BLUE },
          ],
          check: {
            question: r`What is the volume of a cone with radius $3$ and height $4$?`,
            choices: [r`$12\pi$`, r`$36\pi$`, r`$15\pi$`, r`$48\pi$`],
            answerIndex: 0,
            explanation: r`$V = \frac{1}{3}\pi r^2 h = \frac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$.`,
          },
        },
        {
          say: r`One more useful fact — similar solids. If all dimensions are multiplied by $k$, areas are multiplied by $k^2$ and volume by $k^3$. For example, if the edge of a cube doubles, its volume becomes eight times larger. What about when the radius of a sphere doubles?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Dimensions $\times k$:`, color: BLUE },
            { type: 'write', text: r`area $\times k^2$, volume $\times k^3$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Cube: $a \to 2a$, $\ V \to 8V$` },
          ],
          check: {
            question: r`If the radius of a sphere is doubled, how many times larger does its volume become?`,
            choices: ['$8$', '$4$', '$2$', '$6$'],
            answerIndex: 0,
            explanation: r`$V = \frac{4}{3}\pi R^3$; when $R \to 2R$, $V$ is multiplied by $2^3 = 8$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Write the formula you need and decide which element is unknown (often $h$, $m$ or $l$).
\item Find a right triangle that contains this element and the known elements.
\item Find the unknown from Pythagoras’ theorem and substitute it into the formula.
\end{enumerate}
\end{rule}
\begin{example}
A regular square pyramid has base side $4$ and lateral edge $6$. Find its volume.
\end{example}
\begin{solution}
$V = \frac{1}{3} a^2 h$; the unknown is $h$. In $\triangle SOA$, $OA = \frac{a\sqrt{2}}{2} = 2\sqrt{2}$, $h^2 = l^2 - OA^2 = 36 - 8 = 28$, $h = 2\sqrt{7}$.
\[ V = \frac{1}{3} \cdot 16 \cdot 2\sqrt{7} = \frac{32\sqrt{7}}{3}. \]
\end{solution}`,
      steps: [
        {
          say: r`Almost every solid-geometry problem is solved with one method. First write the formula and see which element is missing. Then look for a right triangle that contains this element. Pythagoras — and the formula is ready.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) formula: what is missing?', color: BLUE },
            { type: 'write', text: '2) find a right triangle', color: BLUE },
            { type: 'write', text: '3) Pythagoras → substitute into the formula', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Example: base side four, lateral edge six. For the volume we need the height. In triangle $SOA$, $OA$ is half the diagonal, $2\sqrt{2}$. Height squared: thirty-six minus eight, twenty-eight. Volume: one third times sixteen times $2\sqrt{7}$.`,
          board: [
            { type: 'write', text: r`$a = 4$, $l = 6$, $\ V = \frac{1}{3}a^2 h$, $\ h = \ ?$` },
            { type: 'write', text: r`$OA = \frac{a\sqrt{2}}{2} = 2\sqrt{2}$` },
            { type: 'write', text: r`$h^2 = 36 - 8 = 28$, $\ h = 2\sqrt{7}$` },
            {
              type: 'write',
              text: r`$V = \frac{1}{3} \cdot 16 \cdot 2\sqrt{7} = \frac{32\sqrt{7}}{3}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`A cone has slant height $13$ and radius $5$. What is its volume?`,
            choices: [r`$100\pi$`, r`$300\pi$`, r`$325\pi$`, r`$65\pi$`],
            answerIndex: 0,
            explanation: r`$h = \sqrt{169 - 25} = 12$, $V = \frac{1}{3}\pi \cdot 25 \cdot 12 = 100\pi$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
The diagonal of a cube is $6\sqrt{3}$. Find the volume and total surface area of the cube.
\end{example}
\begin{solution}
$a\sqrt{3} = 6\sqrt{3}$, $a = 6$. $V = 6^3 = 216$, $S = 6a^2 = 216$.
\end{solution}
\begin{example}
The axial section of a cylinder is a square with side $6$. Find the volume and total surface area of the cylinder.
\end{example}
\begin{solution}
$2r = 6$, $h = 6$, so $r = 3$. $V = \pi \cdot 9 \cdot 6 = 54\pi$, $S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$.
\end{solution}
\begin{example}
A cross-section of a sphere at distance $4$ from its centre has area $9\pi$. Find the volume of the sphere.
\end{example}
\begin{solution}
$\rho = 3$, $R = \sqrt{9 + 16} = 5$, $V = \frac{4}{3}\pi \cdot 125 = \frac{500\pi}{3}$.
\end{solution}
\begin{example}[exam level]
A ball of radius $3$ cm is fully submerged in water in a cylindrical container of radius $6$ cm. By how many centimetres does the water level rise?
\end{example}
\begin{solution}
The volume of the risen water equals the volume of the ball: $\pi R^2 \Delta h = \frac{4}{3}\pi r^3$, $36\pi\,\Delta h = 36\pi$, $\Delta h = 1$ cm.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. First: the diagonal of a cube is $6\sqrt{3}$. We know a cube's diagonal is $a\sqrt{3}$, so the edge is six. Volume is six cubed, 216. Total area is six squares, $6 \cdot 36 = 216$. Interesting — the same number!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $d = 6\sqrt{3}$: $\ a\sqrt{3} = 6\sqrt{3}$, $\ a = 6$`,
              color: BLUE,
            },
            { type: 'write', text: r`$V = 6^3 = 216$, $\quad S = 6 \cdot 36 = 216$`, color: GREEN },
          ],
        },
        {
          say: r`Second: the axial section of a cylinder is a square with side six. The width of the axial section is the diameter, and its height is the height of the cylinder. So the radius is three and the height is six. Volume $54\pi$, total area also $54\pi$.`,
          board: [
            {
              type: 'write',
              text: r`2) Axial section $6 \times 6$: $\ 2r = 6$, $h = 6$`,
              color: BLUE,
            },
            { type: 'write', text: r`$V = \pi \cdot 3^2 \cdot 6 = 54\pi$` },
            { type: 'write', text: r`$S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Third: the cross-section has area $9\pi$, so its radius is three. The centre of the sphere, the centre of the cross-section and a point on its circle form a right triangle: R squared is nine plus sixteen, so R is five. Volume $\frac{500\pi}{3}$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\pi\rho^2 = 9\pi \Rightarrow \rho = 3$, $\ d = 4$`,
              color: BLUE,
            },
            { type: 'write', text: r`$R = \sqrt{9 + 16} = 5$` },
            {
              type: 'write',
              text: r`$V = \frac{4}{3}\pi \cdot 125 = \frac{500\pi}{3}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`A cylinder has volume $54\pi$. What is the volume of a cone with the same base and height?`,
            choices: [r`$18\pi$`, r`$27\pi$`, r`$54\pi$`, r`$162\pi$`],
            answerIndex: 0,
            explanation: r`A cone's volume is $3$ times smaller than that of the matching cylinder: $54\pi : 3 = 18\pi$.`,
          },
        },
        {
          say: r`Now an exam-level practical problem. A ball of radius three centimetres is fully submerged in a cylindrical container of radius six centimetres. How much does the water rise? Key idea: the volume of water pushed up equals the volume of the ball.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) Container $R = 6$, ball $r = 3$, $\ \Delta h = \ ?$`,
              color: BLUE,
            },
            oval(0, 5, 5, 1.2),
            ...base(0, -6, 5, 1.2),
            { type: 'line', from: [-5, -6], to: [-5, 5] },
            { type: 'line', from: [5, -6], to: [5, 5] },
            { type: 'circle', center: [0, -3.5], r: 2.5 },
            { type: 'line', from: [-5, 0], to: [5, 0], color: GRAY },
            { type: 'line', from: [-5, 1.5], to: [5, 1.5], color: BLUE },
            { type: 'point', at: [5.5, 0.8], label: 'Δh' },
          ],
        },
        {
          say: r`The risen water is a cylinder of radius six and height $\Delta h$, with volume $36\pi\,\Delta h$. The volume of the ball: $\frac{4}{3}\pi \cdot 27 = 36\pi$. Set them equal: $36\pi\,\Delta h = 36\pi$, so the water rises by one centimetre.`,
          board: [
            { type: 'write', text: r`$\pi R^2 \Delta h = \frac{4}{3}\pi r^3$` },
            { type: 'write', text: r`$36\pi\,\Delta h = \frac{4}{3}\pi \cdot 27 = 36\pi$` },
            { type: 'write', text: r`$\Delta h = 1$ cm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`If $2$ balls of radius $3$ are submerged in the same container ($R = 6$), by how many centimetres does the water rise?`,
            choices: ['$2$', '$1$', '$4$', '$8$'],
            answerIndex: 0,
            explanation: r`$36\pi\,\Delta h = 2 \cdot 36\pi$, $\Delta h = 2$ cm.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Computing the lateral area of a cone as $\pi r h$. The formula uses the \emph{slant height}: $S_{lat} = \pi r l$. For example, with $r = 3$, $h = 4$ we get $l = 5$ and $S_{lat} = 15\pi$ (not $12\pi$).
\end{remark}
\begin{remark}[Mistake 2]
Forgetting $\frac{1}{3}$ in the volume of a pyramid or cone: for the cone with $r = 3$, $h = 4$, $V = 12\pi$; $36\pi$ is the volume of the cylinder.
\end{remark}
\begin{remark}[Mistake 3]
Using the height or the lateral edge instead of the slant height in a pyramid's lateral area. With $a = 6$, $h = 4$: $S_{lat} = \frac{1}{2} \cdot 24 \cdot 5 = 60$ (not $\frac{1}{2} \cdot 24 \cdot 4 = 48$).
\end{remark}
\begin{remark}[Mistake 4]
Taking the surface area of a sphere to be $\pi R^2$, like the area of a circle. Correct: $S = 4\pi R^2$ — four times the area of a great circle.
\end{remark}`,
      steps: [
        {
          say: r`Common mistakes. The first is using the height in a cone's lateral area. For a cone with radius three and height four, people write $\pi r h = 12\pi$. But the formula uses the slant height, which is five: the correct answer is $15\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_{lat} = \pi r h = 12\pi$ ✗`, color: RED },
            { type: 'write', text: r`$l = 5$: $\ S_{lat} = \pi r l = 15\pi$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is forgetting the one third for pointed solids: the cone's volume is $12\pi$, not $36\pi$. The fourth mistake is similar: taking the area of a sphere as $\pi R^2$. The surface of a sphere is four times the area of a great circle.`,
          board: [
            { type: 'write', text: r`$V_{cone} = \pi r^2 h = 36\pi$ ✗`, color: RED },
            { type: 'write', text: r`$V_{cone} = \frac{1}{3}\pi r^2 h = 12\pi$ ✓`, color: GREEN },
            { type: 'write', text: r`$S_{sphere} = 4\pi R^2$, not $\pi R^2$`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is using the height instead of the slant height in a pyramid. The height of a lateral face triangle is the slant height, and it is always greater than the height of the pyramid. Try it: what is the lateral area of a pyramid with base side six and height four?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_{lat} = \frac{1}{2} P \cdot h$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$S_{lat} = \frac{1}{2} P \cdot m$, $\ m > h$ ✓`,
              color: GREEN,
            },
          ],
          check: {
            question: r`In a regular square pyramid $a = 6$, $h = 4$. Find its lateral surface area.`,
            choices: ['$60$', '$48$', '$96$', '$30$'],
            answerIndex: 0,
            explanation: r`$m = \sqrt{16 + 9} = 5$, $S_{lat} = \frac{1}{2} \cdot 24 \cdot 5 = 60$. $48$ is the wrong answer obtained by using the height.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Cuboid: $d^2 = a^2 + b^2 + c^2$; regular pyramid: $m^2 = h^2 + \left(\frac{a}{2}\right)^2$; cone: $l^2 = r^2 + h^2$; cross-section of a sphere: $\rho^2 = R^2 - d^2$.
\item Lateral area: right prism $P h$, regular pyramid $\frac{1}{2} P m$, cylinder $2\pi r h$, cone $\pi r l$; sphere $4\pi R^2$.
\item Volume: prism, cylinder $S h$; pyramid, cone $\frac{1}{3} S h$; sphere $\frac{4}{3}\pi R^3$.
\item Scale factor $k$: area changes by $k^2$, volume by $k^3$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. Every solid hides a right triangle: the diagonal in a cuboid, the height and slant height in a pyramid, the slant height in a cone, the cross-section radius in a sphere. Pythagoras' theorem is the main tool of solid geometry.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`V = S_{base} h, \quad V = \frac{1}{3} S_{base} h, \quad V = \frac{4}{3}\pi R^3`,
            },
            {
              type: 'write',
              text: r`$S_{lat}$: $Ph$, $\ \frac{1}{2}Pm$, $\ 2\pi r h$, $\ \pi r l$; $\ 4\pi R^2$`,
            },
          ],
        },
        {
          say: r`Remember the volume formulas in pairs: prism and cylinder are the same, pyramid and cone are three times smaller. For lateral area, don't forget the slant height. Next lesson we move on to probability theory. Good luck!`,
          board: [
            { type: 'write', text: 'Right triangle → Pythagoras → formula', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
