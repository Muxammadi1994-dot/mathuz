import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** How a point in space is drawn on the board (cabinet projection): Ox points towards us, down-left, shortened. */
const pr = (x: number, y: number, z: number): P => [-1 + y - 0.5 * x, -2 + z - 0.5 * x];
const ln = (a: P, b: P, color?: string) => ({ type: 'line' as const, from: a, to: b, color });
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

/** A three-dimensional coordinate system in perspective. */
const axes3d = (len = 6) => [
  ln(pr(-2, 0, 0), pr(0, 0, 0), GRAY),
  ln(pr(0, -2, 0), pr(0, 0, 0), GRAY),
  ln(pr(0, 0, -2), pr(0, 0, 0), GRAY),
  ln(pr(0, 0, 0), pr(len, 0, 0)),
  ln(pr(0, 0, 0), pr(0, len, 0)),
  ln(pr(0, 0, 0), pr(0, 0, len)),
  pt(pr(len, 0, 0), 'x'),
  pt(pr(0, len, 0), 'y'),
  pt(pr(0, 0, len), 'z'),
  pt(pr(0, 0, 0), 'O'),
];

/** An a×b×c cuboid (one vertex at O) — to show the coordinates of a point. */
const box = (a: number, b: number, c: number) => {
  const v = (x: number, y: number, z: number) => pr(x * a, y * b, z * c);
  const e: [number, number, number, number, number, number][] = [
    [1, 0, 0, 1, 1, 0],
    [0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1],
    [0, 1, 0, 0, 1, 1],
    [0, 0, 1, 1, 0, 1],
    [0, 0, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1],
  ];
  return e.map(([x1, y1, z1, x2, y2, z2]) => ln(v(x1, y1, z1), v(x2, y2, z2), GRAY));
};

/** Cube ABCDA₁B₁C₁D₁ (edge 1, drawn as 4 units): A is the origin, AB along Ox, AD along Oy, AA₁ along Oz. */
const C: Record<string, [number, number, number]> = {
  A: [0, 0, 0],
  B: [1, 0, 0],
  C: [1, 1, 0],
  D: [0, 1, 0],
  A1: [0, 0, 1],
  B1: [1, 0, 1],
  C1: [1, 1, 1],
  D1: [0, 1, 1],
};
const cv = (k: string): P => {
  const [x, y, z] = C[k]!;
  return pr(4 * x, 4 * y, 4 * z);
};
const ce = (a: string, b: string, color?: string) => ln(cv(a), cv(b), color);
const NAMES: Record<string, string> = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  A1: 'A₁',
  B1: 'B₁',
  C1: 'C₁',
  D1: 'D₁',
};
/** The edges at vertex A (on the axes) are at the back — grey. */
const cube = () => [
  ln(cv('B'), pr(6, 0, 0), GRAY),
  ln(cv('D'), pr(0, 6, 0), GRAY),
  ln(cv('A1'), pr(0, 0, 6), GRAY),
  pt(pr(6, 0, 0), 'x'),
  pt(pr(0, 6, 0), 'y'),
  pt(pr(0, 0, 6), 'z'),
  ...[
    ['B', 'C'],
    ['C', 'D'],
    ['B', 'B1'],
    ['C', 'C1'],
    ['D', 'D1'],
    ['A1', 'B1'],
    ['B1', 'C1'],
    ['C1', 'D1'],
    ['D1', 'A1'],
  ].map(([a, b]) => ce(a!, b!)),
  ...[
    ['A', 'B'],
    ['A', 'D'],
    ['A', 'A1'],
  ].map(([a, b]) => ce(a!, b!, GRAY)),
  ...Object.keys(C).map((k) => pt(cv(k), NAMES[k]!)),
];

/** Grade 10. Coordinates and vectors in space — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s5',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Coordinates and vectors in space',
    objectives: [
      'Draw a three-dimensional Cartesian coordinate system and read the coordinates of a point',
      'Find the components of a vector, its magnitude, the distance between two points and the midpoint of a segment',
      'Use the dot product to find the angle between vectors and to test for perpendicularity',
      'Find the normal vector from the equation of a plane and the distance from a point to a plane',
      'Solve angle and distance problems in a cube using the coordinate method',
    ],
    prerequisites: [
      'Vectors and coordinates in the plane (Grade 9)',
      'Pythagoras’ theorem',
      'Perpendicularity in space, the parts of a cube',
      'The dot product (in the plane)',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'From the plane to space',
        goal: 'Recall the coordinate formulas in the plane',
        keyPoints: [
          'In the plane, a point is given by two coordinates',
          '|AB| = √((x₂−x₁)² + (y₂−y₁)²)',
          'Vector components: end minus start',
        ],
        exampleIdeas: ['A(1, 1), B(4, 5) → |AB| = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A problem solved without tricks',
        goal: 'The angle between skew face diagonals of a cube — showing why coordinates are needed',
        keyPoints: [
          'AB₁ and BC₁ are skew lines',
          'A synthetic solution needs a translation trick',
          'The coordinate method — just calculation',
        ],
        exampleIdeas: ['The angle between AB₁ and BC₁ in a cube'],
      },
      {
        id: 'system',
        kind: 'define',
        title: 'The coordinate system in space',
        goal: 'Three axes, the coordinate planes, the coordinates of a point',
        keyPoints: [
          'Ox, Oy, Oz — three mutually perpendicular axes',
          'A(x, y, z): the “route” from the origin to the point',
          'In the plane Oxy, z = 0; on the axis Oz, x = y = 0',
        ],
        exampleIdeas: ['A(2, 4, 3) — a vertex of a cuboid'],
      },
      {
        id: 'formulas',
        kind: 'theorem',
        title: 'Vector, distance, midpoint',
        goal: 'Derive the main coordinate formulas in space',
        keyPoints: [
          'Vector AB = (x₂−x₁, y₂−y₁, z₂−z₁)',
          '|OA|² = x² + y² + z² — Pythagoras twice',
          'The midpoint — the mean of the coordinates',
        ],
        exampleIdeas: ['A(2, 3, 6) → |OA| = 7'],
      },
      {
        id: 'dot',
        kind: 'theorem',
        title: 'The dot product and angles',
        goal: 'The dot product formula, the cosine of the angle, the condition for perpendicularity',
        keyPoints: [
          'a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cos φ',
          'cos φ = a·b / (|a||b|)',
          'a ⊥ b ⇔ a·b = 0',
        ],
        exampleIdeas: ['(1, 2, 3) and (4, −5, 2) are perpendicular'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The coordinate method and the equation of a plane',
        goal: 'Placing a cube in a coordinate system, the normal vector, the distance from a point to a plane',
        keyPoints: [
          'Put the system at a convenient vertex',
          'ax + by + cz + d = 0 — normal vector (a, b, c)',
          'd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)',
        ],
        exampleIdeas: ['3x − y + 4z − 5 = 0 → n(3, −1, 4)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'Distance → perpendicularity → obtuse angle → angle in a cube → distance in a cube',
        keyPoints: [
          'Distance and midpoint',
          'Finding a parameter from the perpendicularity condition',
          'A negative cosine — an obtuse angle',
          'The angle between skew lines in a cube',
          'The distance from a point to a plane in a cube',
        ],
        exampleIdeas: [
          'A(1, 2, −1), B(3, −2, 3) → |AB| = 6, M(2, 0, 1)',
          'a(2, m, −1) ⊥ b(3, 1, 4) → m = −2',
          'a(1, 0, 1), b(−1, 1, 0) → 120°',
          'In a cube, AB₁ and BC₁ → 60°',
          'In a cube with edge 2, d(A, (A₁BD)) = 2√3/3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes',
        keyPoints: [
          'Finding a vector as “start minus end”',
          'Forgetting the z-coordinate',
          'Taking an obtuse angle from a negative cosine for the angle between lines',
        ],
        exampleIdeas: ['cos φ = −1/2: 120° between the vectors, 60° between the lines'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main formulas together',
        keyPoints: [
          'In space a point is given by three coordinates, the components of a vector are found by subtracting the coordinates of the start from those of the end, and its magnitude is the square root of the sum of three squares.',
          'The dot product equals a₁b₁ + a₂b₂ + a₃b₃: if it is zero, the vectors are perpendicular; otherwise cos φ = a·b / (|a||b|) gives the angle.',
          'In the coordinate method we place the figure conveniently and turn a solid-geometry problem into calculation: the plane ax + by + cz + d = 0 has normal (a, b, c), and the distance from a point to it is |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In Grade 9 we worked with coordinates and vectors in the plane. If $A(x_1, y_1)$ and $B(x_2, y_2)$, then:
\[\overrightarrow{AB}=(x_2-x_1,\ y_2-y_1),\qquad |AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.\]
\begin{remark}
The components of a vector are always found by subtracting \textbf{the coordinates of the start from the coordinates of the end}. And the distance formula is just Pythagoras' theorem.
\end{remark}
Today we take exactly the same ideas into space — the three-dimensional world.`,
      steps: [
        {
          say: r`Hello everyone! Today we add a new and very powerful tool to solid geometry — coordinates. First let's recall the plane: a point is given by two numbers, and the components of a vector are found by subtracting the start from the end. The distance formula is Pythagoras' theorem.`,
          board: [
            { type: 'write', text: 'In the plane (Grade 9):', color: BLUE },
            { type: 'write', text: r`$A(x_1,y_1)$, $B(x_2,y_2)$` },
            { type: 'write', text: r`$\overrightarrow{AB}=(x_2-x_1,\ y_2-y_1)$` },
            { type: 'formula', latex: r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's warm up with one quick exercise. Find the distance between the points $A(1,1)$ and $B(4,5)$. The differences are 3 and 4 — a familiar triangle, isn't it?`,
          board: [
            { type: 'write', text: r`$A(1,1)$, $B(4,5)$: $\overrightarrow{AB}=(3,4)$` },
            { type: 'write', text: r`$|AB|=\sqrt{9+16}=\ ?$`, color: RED },
          ],
          check: {
            question: r`What is the distance between the points $A(1,1)$ and $B(4,5)$?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$25$'],
            answerIndex: 0,
            explanation: r`$\sqrt{3^2+4^2}=\sqrt{25}=5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
In the cube $ABCDA_1B_1C_1D_1$, find the angle between the face diagonals $AB_1$ and $BC_1$.
\end{example}
\begin{remark}
$AB_1$ and $BC_1$ are skew lines. A synthetic solution requires translating $BC_1$ to $AD_1$ and spotting the equilateral triangle $AB_1D_1$. The coordinate method gives the answer with no tricks at all, just calculation — we'll see this in the lesson.
\end{remark}`,
      steps: [
        {
          say: r`Here's a problem. In a cube there are two face diagonals: $AB_1$ and $BC_1$. They are skew — they don't meet and don't lie in one plane. What is the angle between them? It's hard to guess from the picture, isn't it?`,
          board: [{ type: 'newPage' }, ...cube(), ce('A', 'B1', RED), ce('B', 'C1', BLUE)],
        },
        {
          say: r`There is a synthetic way, but it needs a trick: translate $BC_1$ so that it becomes $AD_1$. You can't always find a trick like that. Today we'll learn a method that turns this problem into a simple calculation — the coordinate method.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AB_1$ and $BC_1$ — skew`, color: BLUE },
            { type: 'write', text: 'Synthetic: a translation trick' },
            { type: 'write', text: 'Coordinates: just calculation!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. system (define) */
    {
      materialLatex: r`\begin{definition}
Three mutually perpendicular axes meeting at a common point $O$ — the $x$-axis $Ox$, the $y$-axis $Oy$ and the $z$-axis $Oz$ — form a \textbf{three-dimensional Cartesian coordinate system}. $Oxy$, $Oyz$, $Oxz$ are the \textbf{coordinate planes}.
\end{definition}
\begin{definition}
Through the point $A$ draw planes parallel to $Oyz$, $Oxz$, $Oxy$; they cut the axes at the points corresponding to the numbers $x$, $y$, $z$. $(x, y, z)$ are the \textbf{coordinates} of $A$: $A(x, y, z)$.
\end{definition}
\begin{property}
\begin{itemize}
\item Points in the plane $Oxy$ have $z=0$; in $Oxz$, $y=0$; in $Oyz$, $x=0$.
\item Points on the $x$-axis are $(x, 0, 0)$, on the $y$-axis $(0, y, 0)$, on the $z$-axis $(0, 0, z)$.
\end{itemize}
\end{property}
\begin{remark}
In a drawing, the $Oy$ and $Oz$ axes are drawn horizontal and vertical as usual, and the $Ox$ axis is drawn slanting "towards us" and shortened (perspective).
\end{remark}`,
      steps: [
        {
          say: r`To pin down a point in space, we need three numbers: where you're standing in a room is fixed by your distances from two walls and your height above the floor. So we take three mutually perpendicular axes: $Ox$, $Oy$ and $Oz$. Look — the $Ox$ axis is drawn slanting towards us. That's perspective.`,
          board: [{ type: 'newPage' }, ...axes3d(6)],
        },
        {
          say: r`Now let's plot the point $A(2,4,3)$. From $O$ we go 2 along the $x$-axis, then 4 parallel to $y$ — we've reached the point $A'$ in the plane $Oxy$. Then 3 units up. In fact, $A$ is a vertex of a cuboid with edges 2, 4 and 3.`,
          board: [
            { type: 'newPage' },
            ...axes3d(6),
            ...box(2, 4, 3),
            ln(pr(2, 4, 0), pr(2, 4, 3), RED),
            pt(pr(2, 4, 0), "A'"),
            pt(pr(2, 4, 3), 'A(2, 4, 3)'),
            pt(pr(2, 0, 0), '2'),
            pt(pr(0, 4, 0), '4'),
            pt(pr(0, 0, 3), '3'),
          ],
        },
        {
          say: r`Important properties: points in the plane $Oxy$ have $z$-coordinate zero, and points on the $z$-axis have both $x$ and $y$ equal to zero. For example, $A'$, the projection of $A$ onto $Oxy$, is $(2,4,0)$. Check yourself: which point lies on the $y$-axis?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$Oxy$: $z=0$, $\ Oxz$: $y=0$, $\ Oyz$: $x=0$`, color: BLUE },
            { type: 'write', text: r`$Ox$: $(x,0,0)$, $\ Oy$: $(0,y,0)$, $\ Oz$: $(0,0,z)$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$A(2,4,3) \to A'(2,4,0)$`, color: GREEN },
          ],
          check: {
            question: r`Which point lies on the $y$-axis?`,
            choices: ['$(0,-3,0)$', '$(-3,0,0)$', '$(0,0,-3)$', '$(3,-3,0)$'],
            answerIndex: 0,
            explanation: r`A point on the $y$-axis has $x=0$ and $z=0$. The point $(3,-3,0)$ lies in the plane $Oxy$, but not on the axis.`,
          },
        },
      ],
    },
    /* 4. formulas (theorem) */
    {
      materialLatex: r`\begin{theorem}
If $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, then:
\[\overrightarrow{AB}=(x_2-x_1,\ y_2-y_1,\ z_2-z_1),\qquad |AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2},\]
and the midpoint of $AB$ is $M\left(\frac{x_1+x_2}{2},\ \frac{y_1+y_2}{2},\ \frac{z_1+z_2}{2}\right)$.
\end{theorem}
\begin{proof}
First we find $|OA|$ for $A(x, y, z)$. Let $A'(x, y, 0)$ be the projection of $A$ onto $Oxy$. By the formula in the plane, $OA'^2=x^2+y^2$. $AA' \perp (Oxy)$, so $AA' \perp OA'$ and $\triangle OA'A$ is right-angled:
\[OA^2=OA'^2+A'A^2=x^2+y^2+z^2.\]
$|AB|$ is the magnitude of $\overrightarrow{AB}$, whose components are the differences, so the formula is the same.
\end{proof}
\begin{property}
Vectors are added and multiplied by a number component by component: $\vec a+\vec b=(a_1+b_1, a_2+b_2, a_3+b_3)$, $k\vec a=(ka_1, ka_2, ka_3)$; $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$.
\end{property}`,
      steps: [
        {
          say: r`The formulas are the same as in the plane — we just add a third coordinate. Vector: end minus start, now with three differences. The midpoint of a segment: the mean of each coordinate.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A(x_1,y_1,z_1)$, $B(x_2,y_2,z_2)$`, color: BLUE },
            { type: 'formula', latex: r`\overrightarrow{AB}=(x_2-x_1,\ y_2-y_1,\ z_2-z_1)` },
            {
              type: 'formula',
              latex: r`M\left(\frac{x_1+x_2}{2},\ \frac{y_1+y_2}{2},\ \frac{z_1+z_2}{2}\right)`,
            },
          ],
        },
        {
          say: r`Let's prove the length formula — it's Pythagoras twice. $A'$ is the "shadow" of $A$ on the floor. For $OA'$ on the floor, the plane formula gives $x^2+y^2$. $AA'$ is vertical, so it is perpendicular to $OA'$, and triangle $OA'A$ is right-angled. Pythagoras again — and $z^2$ is added.`,
          board: [
            { type: 'newPage' },
            ...axes3d(6),
            ...box(2, 4, 3),
            ln(pr(0, 0, 0), pr(2, 4, 0), BLUE),
            ln(pr(2, 4, 0), pr(2, 4, 3), GREEN),
            ln(pr(0, 0, 0), pr(2, 4, 3), RED),
            { type: 'angle', vertex: pr(2, 4, 0), a: pr(0, 0, 0), b: pr(2, 4, 3) },
            pt(pr(2, 4, 0), "A'"),
            pt(pr(2, 4, 3), 'A'),
          ],
        },
        {
          say: r`The result: $OA^2 = x^2+y^2+z^2$. The distance between two points is the magnitude of $\overrightarrow{AB}$, that is, the square root of the sum of the squares of the three differences. Try it: how far is the point $A(2,3,6)$ from the origin?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$OA'^2=x^2+y^2$ (in the plane)` },
            { type: 'write', text: r`$OA^2=OA'^2+A'A^2=x^2+y^2+z^2$` },
            {
              type: 'formula',
              latex: r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}`,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`What is the distance from the point $A(2,3,6)$ to the origin?`,
            choices: ['$7$', '$11$', r`$\sqrt{13}$`, '$49$'],
            answerIndex: 0,
            explanation: r`$|OA|=\sqrt{4+9+36}=\sqrt{49}=7$.`,
          },
        },
      ],
    },
    /* 5. dot product (theorem) */
    {
      materialLatex: r`\begin{definition}
The \textbf{dot product} of vectors $\vec a$ and $\vec b$ is $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi$, where $\varphi$ is the angle between them ($0^\circ\le\varphi\le180^\circ$).
\end{definition}
\begin{theorem}
If $\vec a(a_1, a_2, a_3)$ and $\vec b(b_1, b_2, b_3)$, then
\[\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3,\qquad \cos\varphi=\frac{a_1b_1+a_2b_2+a_3b_3}{\sqrt{a_1^2+a_2^2+a_3^2}\cdot\sqrt{b_1^2+b_2^2+b_3^2}}.\]
\end{theorem}
\begin{proof}
In $\triangle OAB$ let $\overrightarrow{OA}=\vec a$, $\overrightarrow{OB}=\vec b$, $\overrightarrow{AB}=\vec b-\vec a$. By the cosine rule, $|\vec b-\vec a|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\varphi$. Writing the left-hand side in coordinates gives $\sum(b_i-a_i)^2=\sum a_i^2+\sum b_i^2-2\sum a_ib_i$; comparing, $|\vec a||\vec b|\cos\varphi=a_1b_1+a_2b_2+a_3b_3$.
\end{proof}
\begin{corollary}
For non-zero vectors, $\vec a\perp\vec b \iff a_1b_1+a_2b_2+a_3b_3=0$. The sign tells you the type of angle: $\vec a\cdot\vec b>0$ — acute, $\vec a\cdot\vec b<0$ — obtuse.
\end{corollary}`,
      steps: [
        {
          say: r`Now the main tool — the dot product. By definition, it's the product of the magnitudes times the cosine of the angle. In coordinates it's really simple: the sum of the products of corresponding components. The proof uses the cosine rule and expanding brackets — it's written out in full in the notes.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi` },
            { type: 'formula', latex: r`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Set the two equal and you get the cosine of the angle. Three important consequences: if the product is zero, the vectors are perpendicular; if it's positive, the angle is acute; if it's negative, the angle is obtuse. Never drop the sign!`,
          board: [
            {
              type: 'formula',
              latex: r`\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}`,
            },
            { type: 'write', text: r`$\vec a\cdot\vec b=0 \iff \vec a\perp\vec b$`, color: RED },
            {
              type: 'write',
              text: r`$\vec a\cdot\vec b>0$ — acute, $\ <0$ — obtuse`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Let's test it: $\vec a(1,2,3)$ and $\vec b(4,-5,2)$. Add up the products: $4$, then $-10$, then $6$. Looking at the result, how are these vectors positioned?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\vec a(1,2,3)$, $\ \vec b(4,-5,2)$` },
            {
              type: 'write',
              text: r`$\vec a\cdot\vec b=1\cdot4+2\cdot(-5)+3\cdot2=\ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`What is the angle between the vectors $\vec a(1,2,3)$ and $\vec b(4,-5,2)$?`,
            choices: [r`$90^\circ$`, 'Acute, but not a right angle', 'Obtuse', r`$0^\circ$`],
            answerIndex: 0,
            explanation: r`$4-10+6=0$, so $\vec a\perp\vec b$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[the coordinate method]
\begin{enumerate}
\item Place the figure conveniently: the origin at a right-angled vertex of the figure, the axes along perpendicular edges.
\item Write down the coordinates of the points you need.
\item Calculate an angle with the dot product, and a distance with the length formula or the point-to-plane distance formula.
\end{enumerate}
\end{rule}
\begin{theorem}
$ax+by+cz+d=0$ ($a^2+b^2+c^2\ne0$) is the equation of a plane; $\vec n(a, b, c)$ is a vector perpendicular to it (a \textbf{normal} vector). The distance from the point $M(x_0, y_0, z_0)$ to this plane is
\[\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.\]
\end{theorem}
\begin{remark}
The angle between two lines is between $0^\circ$ and $90^\circ$, so when calculating it with direction vectors we take $\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}$.
\end{remark}`,
      steps: [
        {
          say: r`Now the plan for the coordinate method. We place the cube so that vertex $A$ is at the origin and the edges $AB$, $AD$, $AA_1$ lie along the axes. If the edge is 1, the coordinates of every vertex are just zeros and ones.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            { type: 'write', text: r`$A(0,0,0)$, $B(1,0,0)$, $D(0,1,0)$, $A_1(0,0,1)$` },
          ],
        },
        {
          say: r`Let's write the plan down: place, coordinates, calculate. One more formula: $ax+by+cz+d=0$ is the equation of a plane, and the coefficients of $x$, $y$, $z$ give the normal vector. For the distance from a point to a plane, substitute the point into the equation and divide the absolute value by the length of the normal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) place conveniently', color: BLUE },
            { type: 'write', text: '2) coordinates of the points' },
            { type: 'write', text: '3) dot product / distance formula' },
            { type: 'write', text: r`$ax+by+cz+d=0 \Rightarrow \vec n(a,b,c)$`, color: RED },
            {
              type: 'formula',
              latex: r`\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Remember: the angle between lines is never more than $90^\circ$, so there we take the cosine with an absolute value. A quick question: what is the normal vector of the plane $3x-y+4z-5=0$?`,
          board: [
            {
              type: 'write',
              text: r`Lines: $\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What is the normal vector of the plane $3x-y+4z-5=0$?`,
            choices: ['$(3,-1,4)$', '$(3,1,4)$', '$(3,-1,-5)$', '$(-1,4,-5)$'],
            answerIndex: 0,
            explanation: r`The normal vector is made of the coefficients of $x$, $y$, $z$: $(3,-1,4)$. The constant term $-5$ is not part of the normal.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$A(1, 2, -1)$, $B(3, -2, 3)$. Find $|AB|$ and the midpoint of $AB$.
\end{example}
\begin{solution}
$\overrightarrow{AB}=(2,-4,4)$, $|AB|=\sqrt{4+16+16}=6$. The midpoint is $M\left(\frac{1+3}{2},\frac{2-2}{2},\frac{-1+3}{2}\right)=M(2,0,1)$.
\end{solution}
\begin{example}
For what value of $m$ are $\vec a(2, m, -1)$ and $\vec b(3, 1, 4)$ perpendicular?
\end{example}
\begin{solution}
$\vec a\cdot\vec b=6+m-4=m+2=0$, $m=-2$.
\end{solution}
\begin{example}
Find the angle between $\vec a(1, 0, 1)$ and $\vec b(-1, 1, 0)$.
\end{example}
\begin{solution}
$\vec a\cdot\vec b=-1$, $|\vec a|=|\vec b|=\sqrt2$, $\cos\varphi=\frac{-1}{2}$, $\varphi=120^\circ$.
\end{solution}
\begin{example}
In the cube $ABCDA_1B_1C_1D_1$, find the angle between the lines $AB_1$ and $BC_1$.
\end{example}
\begin{solution}
Edge $1$, $A(0,0,0)$, $B(1,0,0)$, $D(0,1,0)$, $A_1(0,0,1)$. Then $B_1(1,0,1)$, $C_1(1,1,1)$. $\overrightarrow{AB_1}=(1,0,1)$, $\overrightarrow{BC_1}=(0,1,1)$, the dot product is $1$, the magnitudes are $\sqrt2$: $\cos\varphi=\frac{1}{2}$, $\varphi=60^\circ$.
\end{solution}
\begin{example}[exam level]
In a cube with edge $2$, find the distance from the vertex $A$ to the plane $A_1BD$.
\end{example}
\begin{solution}
$A(0,0,0)$, $B(2,0,0)$, $D(0,2,0)$, $A_1(0,0,2)$. All three points lie in the plane $x+y+z-2=0$ (check this). $\rho=\frac{|0+0+0-2|}{\sqrt{1+1+1}}=\frac{2}{\sqrt3}=\frac{2\sqrt3}{3}$.
\end{solution}`,
      steps: [
        {
          say: r`The first example is a warm-up. $A(1,2,-1)$, $B(3,-2,3)$. The vector: end minus start — $2$, $-4$, $4$. The length: the sum of the squares is 36, and its square root is 6. The midpoint is the mean of the coordinates: $(2,0,1)$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $A(1,2,-1)$, $B(3,-2,3)$`, color: BLUE },
            { type: 'write', text: r`$\overrightarrow{AB}=(3-1,\ -2-2,\ 3+1)=(2,-4,4)$` },
            { type: 'write', text: r`$|AB|=\sqrt{4+16+16}=\sqrt{36}=6$`, color: GREEN },
            {
              type: 'write',
              text: r`$M\left(\frac{1+3}{2},\frac{2-2}{2},\frac{-1+3}{2}\right)=M(2,0,1)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second: what must $m$ be for $\vec a(2,m,-1)$ and $\vec b(3,1,4)$ to be perpendicular? Perpendicular means the dot product is zero. $6+m-4=0$, so $m=-2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $\vec a(2,m,-1)\perp\vec b(3,1,4)$`, color: BLUE },
            { type: 'write', text: r`$2\cdot3+m\cdot1+(-1)\cdot4=0$` },
            { type: 'write', text: r`$m+2=0$` },
            { type: 'write', text: r`$m=-2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Third: $\vec a(1,0,1)$, $\vec b(-1,1,0)$. The dot product is minus one — negative! Both magnitudes are root two. The cosine is minus a half, so the angle is obtuse: $120^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\vec a(1,0,1)$, $\ \vec b(-1,1,0)$`, color: BLUE },
            { type: 'write', text: r`$\vec a\cdot\vec b=-1+0+0=-1$` },
            { type: 'write', text: r`$|\vec a|=|\vec b|=\sqrt2$` },
            { type: 'write', text: r`$\cos\varphi=\frac{-1}{\sqrt2\cdot\sqrt2}=-\frac12$` },
            { type: 'write', text: r`$\varphi=120^\circ$`, color: GREEN },
          ],
          check: {
            question: r`What is the angle between the vectors $\vec a(1,1,0)$ and $\vec b(0,1,1)$?`,
            choices: [r`$60^\circ$`, r`$45^\circ$`, r`$120^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`$\vec a\cdot\vec b=1$, $|\vec a|=|\vec b|=\sqrt2$, $\cos\varphi=\frac12$, $\varphi=60^\circ$.`,
          },
        },
        {
          say: r`Now the cube problem from the start of the lesson. Edge 1, $A$ at the origin. Let's write down the vertices: $B_1(1,0,1)$, $C_1(1,1,1)$. The vectors: $\overrightarrow{AB_1}=(1,0,1)$ and $\overrightarrow{BC_1}=(0,1,1)$. No tricks needed!`,
          board: [
            { type: 'newPage' },
            ...cube(),
            ce('A', 'B1', RED),
            ce('B', 'C1', BLUE),
            {
              type: 'write',
              text: r`$\overrightarrow{AB_1}=(1,0,1)$, $\ \overrightarrow{BC_1}=(0,1,1)$`,
            },
          ],
        },
        {
          say: r`Let's calculate: the dot product is 1, and both magnitudes are root two. The cosine is one half, so the angle is $60^\circ$. See — a problem about skew lines solved in three lines.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\overrightarrow{AB_1}\cdot\overrightarrow{BC_1}=0+0+1=1$`,
              color: BLUE,
            },
            { type: 'write', text: r`$|\overrightarrow{AB_1}|=|\overrightarrow{BC_1}|=\sqrt2$` },
            { type: 'write', text: r`$\cos\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$` },
            { type: 'write', text: r`$\varphi=60^\circ$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Exam level: in a cube with edge 2, find the distance from $A$ to the plane $A_1BD$. The vertices: $B(2,0,0)$, $D(0,2,0)$, $A_1(0,0,2)$. In each, the coordinates add up to 2 — so the equation of the plane is $x+y+z-2=0$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            ce('A1', 'B', RED),
            ce('B', 'D', RED),
            ce('D', 'A1', RED),
            { type: 'write', text: r`$B(2,0,0)$, $D(0,2,0)$, $A_1(0,0,2)$` },
            { type: 'write', text: r`$(A_1BD)$: $x+y+z-2=0$`, color: BLUE },
          ],
        },
        {
          say: r`Substitute into the formula: for $A(0,0,0)$ we get $-2$ inside the absolute value, so 2. The normal $(1,1,1)$ has length root three. Answer: $\frac{2\sqrt3}{3}$. Now try it yourself — use the general formula on your own.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\rho=\frac{|0+0+0-2|}{\sqrt{1+1+1}}=\frac{2}{\sqrt3}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\rho=\frac{2\sqrt3}{3}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`What is the distance from the point $M(1,-2,3)$ to the plane $2x-y+2z+1=0$?`,
            choices: [r`$\frac{11}{3}$`, r`$\frac{7}{3}$`, '$11$', r`$\frac{11}{9}$`],
            answerIndex: 0,
            explanation: r`$|2\cdot1-(-2)+2\cdot3+1|=|2+2+6+1|=11$, $\sqrt{4+1+4}=3$, $\rho=\frac{11}{3}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Finding $\overrightarrow{AB}$ as "start minus end": for $A(1,2,-1)$, $B(3,-2,3)$ this gives $(-2,4,-4)$ — that is $\overrightarrow{BA}$, the opposite vector. The length does not change, but the sign of the dot product and the angle do.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting the $z$-coordinate: $|AB|=\sqrt{4+16}$ ✗; correct: $\sqrt{4+16+16}=6$.
\end{remark}
\begin{remark}[Mistake 3]
The angle between vectors is from $0^\circ$ to $180^\circ$, but the angle between lines is from $0^\circ$ to $90^\circ$. If $\cos\varphi=-\frac12$, the angle between the vectors is $120^\circ$, but the angle between the lines is $60^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Common mistakes. The first is subtracting the wrong way round: start minus end. You get the opposite vector; the length is the same, but in an angle problem the sign goes wrong. The second: forgetting $z$ out of habit from the plane.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\overrightarrow{AB}=A-B=(-2,4,-4)$ ✗`, color: RED },
            { type: 'write', text: r`$\overrightarrow{AB}=B-A=(2,-4,4)$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$|AB|=\sqrt{4+16}$ ✗ $\quad \sqrt{4+16+16}=6$ ✓`,
              color: RED,
            },
          ],
        },
        {
          say: r`The third mistake is the sneakiest. The angle between vectors can be up to $180^\circ$, but the angle between lines is never more than $90^\circ$. If the cosine comes out negative and the question is about lines, take the absolute value. Let's try it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cos\varphi=-\frac12$:`, color: BLUE },
            { type: 'write', text: r`between the vectors: $120^\circ$` },
            { type: 'write', text: r`between the lines: $60^\circ$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Two lines have direction vectors $\vec a(1,0,1)$ and $\vec b(-1,1,0)$. What is the angle between the lines?`,
            choices: [r`$60^\circ$`, r`$120^\circ$`, r`$30^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`$\cos\varphi=\frac{|-1|}{\sqrt2\cdot\sqrt2}=\frac12$, $\varphi=60^\circ$. $120^\circ$ is the angle between the vectors.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $A(x, y, z)$; $\overrightarrow{AB}=(x_2-x_1, y_2-y_1, z_2-z_1)$; $|AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$; the midpoint is the mean.
\item $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$; $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$; $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$.
\item $ax+by+cz+d=0$: $\vec n(a, b, c)$, $\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.
\item The coordinate method: place conveniently $\to$ coordinates $\to$ calculate.
\end{itemize}
\textbf{Next topics:} the angle between a line and a plane, dihedral angles, polyhedra.`,
      steps: [
        {
          say: r`Let's sum up. In space a point is given by three numbers, and the formulas are the same as in the plane — just with a third coordinate added. The dot product gives angles and perpendicularity, and the equation of a plane gives the normal vector and distances.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$\overrightarrow{AB}$ = end $-$ start; $\ |AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$`,
            },
            { type: 'write', text: r`$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$` },
            { type: 'write', text: r`$\vec a\cdot\vec b=0 \iff \vec a\perp\vec b$`, color: RED },
            { type: 'write', text: r`$\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The most important thing is the method itself: place the figure conveniently, write down the coordinates and calculate. Many solid-geometry problems in the National Certificate exam can be solved quickly this way. In the next lessons we'll use the same method to find the angle between a line and a plane. Good luck!`,
          board: [
            { type: 'write', text: 'place → coordinates → calculate', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
