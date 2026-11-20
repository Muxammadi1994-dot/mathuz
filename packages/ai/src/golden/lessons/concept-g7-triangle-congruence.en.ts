import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 7. Concept lesson: the three triangle congruence criteria — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s4',
  conceptId: 'g7-triangle-congruence',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Congruent Triangles: SAS, ASA, SSS',
    objectives: [
      'Correctly match the corresponding parts of congruent triangles',
      'Know and tell apart all three criteria (SAS, ASA, SSS)',
      'Prove the first criterion by superposition',
      'Give the reason for each pair of equal parts in a proof: given, common side, vertical angles',
      'Use the criteria to find an unknown segment or angle',
    ],
    prerequisites: [
      'Measuring segments and angles',
      'Vertical and adjacent angles',
      'The angle sum of a triangle',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: parts of a triangle, vertical angles',
        goal: 'Review the parts of a triangle, the idea of an "included angle" and vertical angles',
        keyPoints: [
          '3 sides and 3 angles',
          '∠A is the angle between AB and AC',
          'Vertical angles are equal',
        ],
        exampleIdeas: ['∠1 = 40° → its vertical angle is 40°'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How do you measure the length of a pond?',
        goal: 'The idea: an unreachable segment is measured through a segment equal to it',
        keyPoints: ['AB is across the pond', 'Point O, OD = AO, OC = BO', 'CD = AB ?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Do three parts determine a triangle?',
        goal: 'See by experiment which sets of three parts determine a unique triangle',
        keyPoints: [
          'Sides 5 and 3 with a 60° angle between them — one triangle',
          'Three 60° angles — different sizes',
        ],
        exampleIdeas: ['Three angles are not enough'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The three criteria and the proof of the first',
        goal: 'The SAS, ASA, SSS criteria; proof by superposition',
        keyPoints: [
          'Criterion 1 (SAS)',
          'Criterion 2 (ASA)',
          'Criterion 3 (SSS)',
          'Proof: A₁ onto A, ray A₁B₁ along ray AB',
        ],
        exampleIdeas: ['AB = KL, ∠B = ∠L, BC = LM → SAS'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How to write a proof',
        goal: 'A four-step proof outline',
        keyPoints: [
          'Choosing the triangles',
          'Three pairs of equal parts and the reasons',
          'The criterion',
          'Equality of the corresponding parts',
        ],
        exampleIdeas: ['Segments AB and CD bisect each other at O → AC = BD'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'The pond → a kite (SSS) → a common side (ASA) → an isosceles triangle → via the third angle',
        keyPoints: [
          'CD = 45 m',
          'AB = AD, CB = CD, ∠B = 110°',
          '∠ABD = ∠CBD, ∠ADB = ∠CDB',
          'The median is an altitude',
          'AB = A₁B₁, ∠A = ∠A₁ = 50°, ∠C = ∠C₁ = 70°',
        ],
        exampleIdeas: ['45 m', '110°', 'P = 24', '90°', 'ASA'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'An angle that is not included, three angles, wrong correspondence',
        keyPoints: [
          'Two sides and a non-included angle — two different triangles',
          'Three angles are not enough',
          '△ABC = △KLM: A ↔ K, B ↔ L, C ↔ M',
        ],
        exampleIdeas: ['△ABC = △MNK → AC = MK'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the criteria together',
        keyPoints: [
          'SAS, ASA, SSS.',
          'The angle is between the sides (SAS), the side is between the angles (ASA).',
          'In congruent triangles, corresponding parts are equal.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A triangle has six main parts: three sides and three angles. In $\triangle ABC$, the angle $\angle A$ is the angle \textbf{between} the sides $AB$ and $AC$ (the \textbf{included} angle); and the side $AB$ is \textbf{adjacent} to the angles $\angle A$ and $\angle B$.

The opposite angles formed when two lines intersect are called \textbf{vertical angles}; vertical angles are equal (each of them adds up to $180^\circ$ with the same adjacent angle).`,
      steps: [
        {
          say: r`Hello! Today we'll study the most useful tool in geometry — the criteria for congruent triangles. First, let's recall the triangle: it has three sides and three angles. Angle A lies between sides A B and A C. And side A B is adjacent to angles A and B. The words "between" and "adjacent" are very important today.`,
          board: [
            { type: 'write', text: 'Parts of a triangle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [4, -3],
                [-2, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [-5, -3], a: [4, -3], b: [-2, 3] },
            { type: 'write', text: r`$\angle A$ is between $AB$ and $AC$` },
            { type: 'write', text: r`$AB$ is adjacent to $\angle A$ and $\angle B$`, color: RED },
          ],
        },
        {
          say: r`One more thing we already know — vertical angles. When two lines intersect, they form opposite angles, and these are equal. Why? Each of them adds up to one hundred eighty degrees with the same adjacent angle.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -3], to: [5, 3] },
            { type: 'line', from: [-5, 3], to: [5, -3] },
            { type: 'angle', vertex: [0, 0], a: [5, 3], b: [5, -3] },
            { type: 'angle', vertex: [0, 0], a: [-5, -3], b: [-5, 3] },
            { type: 'point', at: [1.6, 0], label: '1' },
            { type: 'point', at: [-1.6, 0], label: '2' },
            { type: 'write', text: r`$\angle 1 = \angle 2$ — vertical angles`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. Two lines intersect, and one of the angles is forty degrees. How many degrees is its vertical angle?`,
          board: [
            { type: 'write', text: r`$\angle 1 = 40^\circ$, $\ \angle 2 = \ ?$`, color: RED },
          ],
          check: {
            question: r`If $\angle 1 = 40^\circ$, its vertical angle is:`,
            choices: [r`$140^\circ$`, r`$40^\circ$`, r`$50^\circ$`, r`$80^\circ$`],
            answerIndex: 1,
            explanation: r`Vertical angles are equal: $40^\circ$. ($140^\circ$ is the adjacent angle; together they make $180^\circ$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
The distance between points $A$ and $B$ on opposite sides of a pond can't be measured directly. On dry land we choose a point $O$, mark off $OD = AO$ on the extension of $AO$ and $OC = BO$ on the extension of $BO$, and measure $CD$. Why is $CD = AB$?
\end{example}
In $\triangle AOB$ and $\triangle DOC$: $AO = DO$, $BO = CO$ (by construction), $\angle AOB = \angle DOC$ (vertical angles). Two sides and the angle between them are equal — is that enough for the triangles to be congruent? Today we'll answer this question.`,
      steps: [
        {
          say: r`Now a real-life problem. We need to measure the distance between points A and B on opposite sides of a pond, but we can't stretch a tape measure over the water. Surveyors do this: they choose a point O on dry land, extend A O and mark off O D equal to A O, extend B O and mark off O C equal to B O. Then they measure C D on land.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [-5, 0.5], r: 1.8 },
            { type: 'line', from: [-5, 3], to: [5, -3] },
            { type: 'line', from: [-5, -2], to: [5, 2] },
            { type: 'line', from: [-5, 3], to: [-5, -2], color: RED },
            { type: 'line', from: [5, -3], to: [5, 2], color: GREEN },
            { type: 'point', at: [-5, 3], label: 'A' },
            { type: 'point', at: [-5, -2], label: 'B' },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [5, -3], label: 'D' },
            { type: 'point', at: [5, 2], label: 'C' },
            { type: 'write', text: r`$OD = AO$, $\ OC = BO$; measure $CD$`, color: BLUE },
          ],
        },
        {
          say: r`The surveyors claim that C D equals A B. Why? In triangles A O B and D O C there are two pairs of equal sides, and the angles at vertex O are vertical — so they're equal. But a triangle has six parts, and we only know that three of them are equal. Is that enough for the triangles to be congruent? Today we'll find out.`,
          board: [
            { type: 'write', text: r`$AO = DO$, $\ BO = CO$, $\ \angle AOB = \angle DOC$` },
            { type: 'write', text: '3 equal parts → congruent triangles?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`An experiment. Each student draws a triangle with sides $5$ cm and $3$ cm and a $60^\circ$ angle between them. If we cut the triangles out and place them on top of each other, they all \emph{coincide}: these three parts completely determine the triangle.

Now each student draws a triangle with angles $60^\circ$, $60^\circ$, $60^\circ$. The triangles come out in different sizes — three angles do not determine a triangle.`,
      steps: [
        {
          say: r`Let's do an experiment. Let everyone draw a triangle with sides of five and three centimeters and a sixty-degree angle between them. Is there any freedom in choosing the third side? No — both of its endpoints are already fixed. So all the drawn triangles, if we cut them out and stack them, will coincide.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-2, -3],
                [-5.5, -0.4],
              ],
            },
            { type: 'angle', vertex: [-7, -3], a: [-2, -3], b: [-5.5, -0.4] },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [6, -3],
                [2.5, -0.4],
              ],
            },
            { type: 'angle', vertex: [1, -3], a: [6, -3], b: [2.5, -0.4] },
            {
              type: 'write',
              text: r`$5$, $3$ and $60^\circ$ between them → one triangle`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now another experiment: let everyone draw a triangle whose three angles are all sixty degrees. One person draws a small one, another a big one — and both fit the condition! So three angles do not determine a triangle. Three parts are not always enough — we need to know exactly which sets of three are enough.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-7, 2],
                [-5, 2],
                [-6, 3.73],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, 2],
                [5, 2],
                [3, 5.46],
              ],
            },
            {
              type: 'write',
              text: r`$60^\circ, 60^\circ, 60^\circ$ → different sizes ✗`,
              color: RED,
            },
          ],
        },
        {
          say: r`Let's check. Which of the following sets of data does not determine a triangle uniquely?`,
          board: [{ type: 'write', text: 'Which data are not enough?', color: RED }],
          check: {
            question: 'Which data do not determine a triangle uniquely?',
            choices: [
              r`two sides and the angle between them`,
              r`a side and the two angles adjacent to it`,
              r`three sides`,
              r`three angles`,
            ],
            answerIndex: 3,
            explanation: r`Triangles with the same angles can have different sizes (a small and a large equilateral triangle). The other three sets of data are congruence criteria.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`Two triangles are called \textbf{congruent} if one can be placed exactly on top of the other; then the corresponding sides and the corresponding angles are equal. In the notation $\triangle ABC = \triangle A_1B_1C_1$, the order of the vertices shows the correspondence: $A \leftrightarrow A_1$, $B \leftrightarrow B_1$, $C \leftrightarrow C_1$.
\begin{theorem}[criterion 1, SAS]
If two sides and the included angle of one triangle are equal, respectively, to two sides and the included angle of another triangle, then the triangles are congruent.
\end{theorem}
\begin{proof}
Let $AB = A_1B_1$, $AC = A_1C_1$, $\angle A = \angle A_1$. Place $\triangle A_1B_1C_1$ so that vertex $A_1$ coincides with $A$, ray $A_1B_1$ goes along ray $AB$, and $C_1$ is on the same side of $AB$ as $C$. Since $AB = A_1B_1$, point $B_1$ coincides with $B$. Since $\angle A = \angle A_1$, ray $A_1C_1$ goes along ray $AC$, and since $AC = A_1C_1$, point $C_1$ coincides with $C$. All three vertices coincide — the triangles are congruent.
\end{proof}
\begin{theorem}[criterion 2, ASA]
If a side and the two angles adjacent to it in one triangle are equal, respectively, to a side and the two angles adjacent to it in another triangle, then the triangles are congruent.
\end{theorem}
\begin{theorem}[criterion 3, SSS]
If the three sides of one triangle are equal, respectively, to the three sides of another triangle, then the triangles are congruent.
\end{theorem}
The second criterion is proved the same way, by superposition; the proof of the third relies on a property of the isosceles triangle.`,
      steps: [
        {
          say: r`First, the definition: two triangles are congruent if one can be placed exactly on top of the other. Then all six parts are equal in pairs. When we write A B C equals A one B one C one, the order of the vertices matters: A corresponds to A one, B to B one, C to C one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-1, -3],
                [-5, 2],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [7, -3],
                [3, 2],
              ],
              labels: ['A₁', 'B₁', 'C₁'],
            },
            { type: 'write', text: r`$\triangle ABC = \triangle A_1B_1C_1$:`, color: BLUE },
            {
              type: 'write',
              text: r`$A \leftrightarrow A_1$, $\ B \leftrightarrow B_1$, $\ C \leftrightarrow C_1$`,
            },
          ],
        },
        {
          say: r`The first criterion, SAS for short — side, angle, side: if two sides and the angle between them are equal, the triangles are congruent. The proof is by superposition. We place vertex A one on A and point ray A one B one along ray A B. The sides are equal — so B one lands exactly on B. The angles are equal — so ray A one C one goes along A C; the sides are equal — so C one lands on C. All three vertices coincide!`,
          board: [
            { type: 'write', text: 'Criterion 1 (SAS): side, angle, side', color: RED },
            { type: 'write', text: r`$AB = A_1B_1$, $\ \angle A = \angle A_1$, $\ AC = A_1C_1$` },
            { type: 'write', text: r`$A_1 \to A$; $\ A_1B_1 = AB \Rightarrow B_1 \to B$` },
            {
              type: 'write',
              text: r`$\angle A_1 = \angle A$, $\ A_1C_1 = AC \Rightarrow C_1 \to C$`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second criterion is ASA, angle, side, angle: if a side and the two angles adjacent to it are equal, the triangles are congruent. It's also proved by superposition. The third criterion is SSS: if three sides are equal, the triangles are congruent. Remember: in SAS the angle lies between the sides, in ASA the side lies between the angles.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: 'Criterion 2 (ASA): a side and 2 adjacent angles',
              color: RED,
            },
            { type: 'write', text: 'Criterion 3 (SSS): three sides', color: RED },
            { type: 'write', text: 'SAS: the angle is between the sides', color: BLUE },
            { type: 'write', text: 'ASA: the side is between the angles', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's check. In triangles A B C and K L M: A B equals K L, angle B equals angle L, B C equals L M. Look at where angle B lies and decide which criterion applies.`,
          board: [
            { type: 'write', text: r`$AB = KL$, $\ \angle B = \angle L$, $\ BC = LM$`, color: RED },
          ],
          check: {
            question: r`$AB = KL$, $\angle B = \angle L$, $BC = LM$. By which criterion are the triangles congruent?`,
            choices: [
              'Criterion 1 (SAS)',
              'Criterion 2 (ASA)',
              'Criterion 3 (SSS)',
              'Not enough data',
            ],
            answerIndex: 0,
            explanation: r`$\angle B$ is the angle between sides $AB$ and $BC$, and $\angle L$ is between $KL$ and $LM$. Two sides and the angle between them — criterion 1.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[proof outline]
\begin{enumerate}
\item Choose two triangles that contain the segment or angle you need.
\item Write down three pairs of equal parts and give the \emph{reason} for each: given, common side, vertical angles, proved earlier…
\item Name the criterion.
\item Conclusion: the corresponding parts are equal (equal angles lie opposite equal sides).
\end{enumerate}
\end{rule}
\begin{example}
Segments $AB$ and $CD$ intersect at point $O$, and each of them is bisected by this point. Prove that $AC = BD$.
\end{example}
\begin{solution}
$\triangle AOC$ and $\triangle BOD$: $AO = BO$ (given), $CO = DO$ (given), $\angle AOC = \angle BOD$ (vertical angles). By criterion 1, $\triangle AOC = \triangle BOD$, so $AC = BD$.
\end{solution}`,
      steps: [
        {
          say: r`Now let's learn how to write a proof. Four steps. First: find which two triangles contain the segment or angle you need. Second: write down three pairs of equal parts — with the reason in brackets next to each one. Third: name the criterion. Fourth: draw the conclusion from the equality of the corresponding parts.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Proof outline', color: BLUE },
            { type: 'write', text: '1) Choose two triangles' },
            { type: 'write', text: '2) Three pairs of equal parts + (reason)', color: RED },
            { type: 'write', text: '3) Criterion  4) Corresponding parts are equal' },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`An example: segments A B and C D intersect at point O, and each is bisected by it. Let's prove that A C equals B D. A C and B D lie in triangles A O C and B O D. A O equals B O, and C O equals D O — given. The angles at O are vertical. Two sides and the angle between them — criterion one. So the triangles are congruent and A C equals B D.`,
          board: [
            { type: 'line', from: [-5, 3], to: [5, -3] },
            { type: 'line', from: [-5, -2], to: [5, 2] },
            { type: 'line', from: [-5, 3], to: [-5, -2], color: RED },
            { type: 'line', from: [5, -3], to: [5, 2], color: RED },
            { type: 'point', at: [-5, 3], label: 'A' },
            { type: 'point', at: [-5, -2], label: 'C' },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [5, -3], label: 'B' },
            { type: 'point', at: [5, 2], label: 'D' },
            { type: 'write', text: r`$AO = BO$, $\ CO = DO$ (given)` },
            { type: 'write', text: r`$\angle AOC = \angle BOD$ (?)` },
            {
              type: 'write',
              text: r`SAS $\Rightarrow \triangle AOC = \triangle BOD \Rightarrow AC = BD$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`One step still has a question mark instead of a reason. Why are the two angles at point O equal? Choose the correct reason.`,
          board: [{ type: 'write', text: r`$\angle AOC = \angle BOD$ — the reason?`, color: RED }],
          check: {
            question: r`Why is $\angle AOC = \angle BOD$?`,
            choices: [
              'Adjacent angles',
              'Vertical angles',
              'Both angles are right angles',
              'Because the triangles are congruent',
            ],
            answerIndex: 1,
            explanation: r`Lines $AB$ and $CD$ intersect at point $O$; $\angle AOC$ and $\angle BOD$ are vertical angles, so they are equal. We can't say "because the triangles are congruent" — that's exactly what we're proving.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The pond from the start of the lesson: we measured $CD = 45$ m. Find $AB$.
\end{example}
\begin{solution}
$\triangle AOB = \triangle DOC$ (SAS: $AO = DO$, $BO = CO$, vertical angles), so $AB = DC = 45$ m.
\end{solution}
\begin{example}
In quadrilateral $ABCD$, $AB = AD$, $CB = CD$, $\angle B = 110^\circ$. Find $\angle D$.
\end{example}
\begin{solution}
$\triangle ABC$ and $\triangle ADC$: $AB = AD$, $CB = CD$ (given), $AC$ is common. They are congruent by SSS, so $\angle D = \angle B = 110^\circ$.
\end{solution}
\begin{example}
$\angle ABD = \angle CBD$, $\ \angle ADB = \angle CDB$, $AB = 7$, $AD = 5$. Find the perimeter of quadrilateral $ABCD$.
\end{example}
\begin{solution}
$\triangle ABD$ and $\triangle CBD$: $BD$ is a common side, and the angles adjacent to it are equal — ASA. So $CB = AB = 7$, $CD = AD = 5$, $\ P = 7 + 7 + 5 + 5 = 24$.
\end{solution}
\begin{example}
In isosceles $\triangle ABC$ ($AB = BC$), $BM$ is a median. Prove that $BM \perp AC$.
\end{example}
\begin{solution}
$\triangle ABM$ and $\triangle CBM$: $AB = CB$, $AM = CM$, $BM$ is common — SSS. So $\angle AMB = \angle CMB$; their sum is $180^\circ$, so each one is $90^\circ$.
\end{solution}
\begin{example}[exam level]
In $\triangle ABC$ and $\triangle A_1B_1C_1$, $AB = A_1B_1 = 8$, $\angle A = \angle A_1 = 50^\circ$, $\angle C = \angle C_1 = 70^\circ$. Are the triangles congruent?
\end{example}
\begin{solution}
The angles adjacent to side $AB$ are $\angle A$ and $\angle B$, while $\angle C$ lies opposite it. From the angle sum: $\angle B = 180^\circ - 50^\circ - 70^\circ = 60^\circ = \angle B_1$. Now $AB = A_1B_1$, $\angle A = \angle A_1$, $\angle B = \angle B_1$ — congruent by criterion 2 (ASA).
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first is the pond from the start of the lesson. Now we know: in triangles A O B and D O C, two sides and the vertical angles between them are equal — criterion one. So the triangles are congruent, and A B equals D C. If the surveyors measured forty-five meters on land, the pond is also forty-five meters across.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) SAS: $AO = DO$, $\ BO = CO$, vertical angles`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\triangle AOB = \triangle DOC \Rightarrow AB = DC = 45$ m`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: in a quadrilateral, A B equals A D and C B equals C D — a shape like this is called a kite. Angle B is one hundred ten degrees. Find angle D. Draw diagonal A C: it's a common side of both triangles. Which criterion works, and what is angle D?`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [0, 3],
                [4, 0],
                [0, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, 0], to: [4, 0], color: RED },
            { type: 'angle', vertex: [0, 3], a: [-6, 0], b: [4, 0] },
            {
              type: 'write',
              text: r`2) $AB = AD$, $\ CB = CD$, $\ \angle B = 110^\circ$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`What is $\angle D$?`,
            choices: [r`$70^\circ$`, r`$110^\circ$`, r`$55^\circ$`, r`$140^\circ$`],
            answerIndex: 1,
            explanation: r`$AB = AD$, $CB = CD$, $AC$ is common: by SSS, $\triangle ABC = \triangle ADC$. $\angle B$ and $\angle D$ are corresponding angles lying opposite the same side $AC$: $\angle D = 110^\circ$.`,
          },
        },
        {
          say: r`The third: diagonal B D bisects angles B and D: angle A B D equals C B D, and angle A D B equals C D B. A B is seven, A D is five. Let's find the perimeter. In triangles A B D and C B D, side B D is common, and the angles adjacent to it are equal in pairs — criterion two. So C B is seven, C D is five, and the perimeter is twenty-four.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [0, 5.74],
                [4, 0],
                [0, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [0, 5.74], to: [0, -3], color: RED },
            {
              type: 'write',
              text: r`3) $BD$ is common, $\ \angle ABD = \angle CBD$, $\ \angle ADB = \angle CDB$`,
              color: BLUE,
            },
            { type: 'write', text: r`ASA: $CB = AB = 7$, $\ CD = AD = 5$` },
            { type: 'write', text: r`$P = 7 + 7 + 5 + 5 = 24$`, color: GREEN },
          ],
        },
        {
          say: r`The fourth is an important property. In an isosceles triangle, the median drawn to the base is also an altitude. The proof: in triangles A B M and C B M, A B equals C B, A M equals C M, and B M is common — criterion three. So the two angles at point M are equal. They are adjacent — together they make one hundred eighty, so each one is ninety degrees.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [0, 4],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [0, 4], to: [0, -3], color: RED },
            { type: 'point', at: [0, -3], label: 'M' },
            { type: 'angle', vertex: [0, -3], a: [4, -3], b: [0, 4] },
            {
              type: 'write',
              text: r`4) SSS: $AB = CB$, $\ AM = CM$, $\ BM$ is common`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\angle AMB = \angle CMB = 180^\circ : 2 = 90^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level question. In two triangles, A B equals A one B one, eight; angle A equals angle A one, fifty degrees; angle C equals angle C one, seventy degrees. Careful: angle C is not adjacent to side A B — it lies opposite it. But we can compute the third angle! Are the triangles congruent, and by which criterion?`,
          board: [
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-1, -3],
                [-3.45, 1.24],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [7, -3],
                [4.55, 1.24],
              ],
              labels: ['A₁', 'B₁', 'C₁'],
            },
            {
              type: 'write',
              text: r`5) $AB = A_1B_1$, $\ \angle A = \angle A_1 = 50^\circ$, $\ \angle C = \angle C_1 = 70^\circ$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Are the triangles congruent?`,
            choices: [
              r`Yes, by criterion 2 (ASA), since $\angle B = \angle B_1 = 60^\circ$`,
              r`Yes, by criterion 1 (SAS)`,
              r`No, $\angle C$ is not adjacent to the side`,
              r`Yes, by criterion 3 (SSS)`,
            ],
            answerIndex: 0,
            explanation: r`$\angle B = 180^\circ - 50^\circ - 70^\circ = 60^\circ$, and in the same way $\angle B_1 = 60^\circ$. Side $AB$ and its adjacent angles $\angle A$, $\angle B$ — ASA. Only one side is known, so SAS and SSS are impossible.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Not noticing that the angle is \emph{not between} the given sides. There are two different triangles with $AB = 6$, $BC = 4$, $\angle A = 30^\circ$ ($ABC_1$ and $ABC_2$): $\angle A$ lies between $AB$ and $AC$, and side $BC$ is not adjacent to it. "Two sides and an angle" is not always criterion 1.
\end{remark}
\begin{remark}[mistake 2]
Concluding that triangles are congruent because their three angles are equal. Triangles with equal angles are only \emph{similar}.
\end{remark}
\begin{remark}[mistake 3]
Wrong correspondence. In the notation $\triangle ABC = \triangle MNK$: $A \leftrightarrow M$, $B \leftrightarrow N$, $C \leftrightarrow K$. So $AB = MN$, $BC = NK$, $AC = MK$, $\angle A = \angle M$ and so on — following the order of the letters.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most dangerous one is not noticing that the angle is not between the sides. Look at the drawing: in both triangles A B is six, B C is four, and angle A is thirty degrees. But the triangles are different! Because angle A lies between A B and A C, and B C is not adjacent to it. Two sides and an angle that is not between them is not a criterion.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [1.84, -2],
                [-0.8, 1],
              ],
              labels: ['A', 'C₂', 'B'],
            },
            { type: 'line', from: [-0.8, 1], to: [-3.45, -2], color: RED },
            { type: 'point', at: [-3.45, -2], label: 'C₁' },
            { type: 'angle', vertex: [-6, -2], a: [1.84, -2], b: [-0.8, 1] },
            {
              type: 'write',
              text: r`$AB = 6$, $\ BC_1 = BC_2 = 4$, $\ \angle A = 30^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\triangle ABC_1 \ne \triangle ABC_2$ — the angle is not between the sides!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second mistake is thinking that if three angles are equal, the triangles are congruent. We saw in the experiment that triangles with the same angles can have different sizes. They are only similar. The third mistake is the correspondence. If it says A B C equals M N K, then A corresponds to M, B to N, C to K. The sides also follow the order of the letters: A B equals M N, A C equals M K.`,
          board: [
            { type: 'write', text: 'Three equal angles → congruent ✗', color: RED },
            {
              type: 'write',
              text: r`$\triangle ABC = \triangle MNK$: $\ A \leftrightarrow M$, $B \leftrightarrow N$, $C \leftrightarrow K$`,
              color: BLUE,
            },
            { type: 'write', text: r`$AB = MN$, $\ BC = NK$, $\ AC = MK$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Triangle A B C is congruent to triangle M N K. Which equality must be true? Look at the order of the letters.`,
          board: [{ type: 'write', text: r`$\triangle ABC = \triangle MNK$`, color: RED }],
          check: {
            question: r`If $\triangle ABC = \triangle MNK$, which equality must be true?`,
            choices: [r`$AB = NK$`, r`$\angle A = \angle K$`, r`$AC = MK$`, r`$BC = MN$`],
            answerIndex: 2,
            explanation: r`$A \leftrightarrow M$, $C \leftrightarrow K$, so $AC = MK$. Also true: $AB = MN$, $BC = NK$, $\angle A = \angle M$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Criterion 1 (SAS): two sides and the angle \emph{between} them.
\item Criterion 2 (ASA): a side and the two angles \emph{adjacent} to it (if needed, find the third angle from the angle sum).
\item Criterion 3 (SSS): three sides.
\item Three angles, or "two sides and an angle not between them", are not enough.
\item In congruent triangles, corresponding parts are equal; the correspondence follows the order of the letters.
\end{itemize}
\textbf{Next topics:} properties of the isosceles triangle, congruence criteria for right triangles, construction problems.`,
      steps: [
        {
          say: r`Let's sum up. There are three criteria for congruent triangles: SAS — two sides and the angle between them; ASA — a side and the two angles adjacent to it; SSS — three sides. Three angles, or an angle not between the sides, are not enough. If triangles are congruent, their corresponding parts are equal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'SAS: 2 sides + the angle between them' },
            { type: 'write', text: 'ASA: a side + 2 adjacent angles' },
            { type: 'write', text: 'SSS: 3 sides' },
            { type: 'box', color: RED },
            { type: 'write', text: 'Three angles are not enough ✗', color: GRAY },
          ],
        },
        {
          say: r`These criteria are the foundation of all of geometry: the properties of the isosceles triangle, the parallelogram, the circle — all of them are proved with these. When you write a proof, get used to writing the reason next to each equality. Good luck!`,
          board: [
            { type: 'write', text: 'Next: the isosceles triangle, constructions' },
            { type: 'write', text: 'Next to each equality — its reason!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
