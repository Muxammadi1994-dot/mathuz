import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (x: number) => Math.round(x * 100) / 100;
/** the end of a ray from v in direction deg (counter-clockwise from the positive x axis) of length len */
const ray = (v: P, deg: number, len: number): P => [
  round(v[0] + len * Math.cos((deg * Math.PI) / 180)),
  round(v[1] + len * Math.sin((deg * Math.PI) / 180)),
];
/** an angle with vertex v between the rays at d1 and d2 degrees (sides of length len), with its arc marked */
const ang = (v: P, d1: number, d2: number, len = 5, color?: string): A[] => [
  { type: 'line', from: v, to: ray(v, d1, len), ...(color ? { color } : {}) },
  { type: 'line', from: v, to: ray(v, d2, len), ...(color ? { color } : {}) },
  { type: 'angle', vertex: v, a: ray(v, d1, len), b: ray(v, d2, len) },
];
/** a straight angle: a line through v with the vertex marked */
const straight = (v: P, len = 6): A[] => [
  { type: 'line', from: [v[0] - len, v[1]], to: [v[0] + len, v[1]] },
  { type: 'circle', center: v, r: 0.15 },
];
/** a clock face of radius 3 centred at (cx, cy) showing h o'clock (hour hand short, minute hand on 12) */
const clock = (h: number, cx = 0, cy = -2.5): A[] => {
  const c: P = [cx, cy];
  return [
    { type: 'circle', center: c, r: 3 },
    ...range(0, 12).map(
      (k): A => ({
        type: 'line',
        from: ray(c, 90 - 30 * k, 2.7),
        to: ray(c, 90 - 30 * k, 3),
        color: GRAY,
      }),
    ),
    { type: 'line', from: c, to: ray(c, 90, 2.5), color: RED },
    { type: 'line', from: c, to: ray(c, 90 - 30 * h, 1.8), color: BLUE },
    { type: 'angle', vertex: c, a: ray(c, 90 - 30 * h, 1.8), b: ray(c, 90, 2.5) },
  ];
};
/** a protractor: a half disc of radius 6 on the line y = cy with ticks every 30° */
const protractor = (cy = -4): A[] => [
  { type: 'polygon', points: range(0, 19).map((k) => ray([0, cy], 10 * k, 6)) },
  ...range(1, 6).map(
    (k): A => ({
      type: 'line',
      from: ray([0, cy], 30 * k, 5.3),
      to: ray([0, cy], 30 * k, 6),
      color: GRAY,
    }),
  ),
  { type: 'point', at: [5.4, cy + 0.2], label: '0' },
  { type: 'point', at: [-0.4, cy + 6.2], label: '90' },
  { type: 'point', at: [-6.6, cy + 0.2], label: '180' },
];

/** 4-sinf. Tushuncha darsi: burchak turlari va burchakni o'lchash — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  conceptId: 'g4-angles',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Burchak turlari',
    objectives: [
      'Burchak, uning uchi va tomonlarini ko‘rsata oladi',
      'Burchaklar gradusda o‘lchanishini biladi: to‘g‘ri burchak 90°, yoyiq burchak 180°',
      'O‘tkir, to‘g‘ri, o‘tmas va yoyiq burchaklarni farqlaydi va chizadi',
      'Transportir bilan burchakni o‘lchay oladi',
      'Burchakning bir qismi ma’lum bo‘lsa, ikkinchi qismini ayirish bilan topa oladi',
    ],
    prerequisites: ['Nur va kesma', 'To‘g‘ri to‘rtburchak va kvadrat', 'Soat'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: burchak nima',
        goal: 'Burchak, uchi va tomonlari; to‘g‘ri burchak — daftar burchagi',
        keyPoints: ['Bir nuqtadan chiqqan ikki nur', 'To‘g‘ri to‘rtburchakda 4 ta to‘g‘ri burchak'],
        exampleIdeas: ['Kvadratda nechta to‘g‘ri burchak?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Soat strelkalari',
        goal: 'Burchaklar har xil kattalikda bo‘lishini va ularni nomlash, o‘lchash kerakligini ko‘rsatish',
        keyPoints: ['Soat 1, 3, 5, 6 da strelkalar orasidagi burchak'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Andoza bilan solishtiramiz',
        goal: 'To‘g‘ri burchak andozasi bilan burchaklarni uch turga ajratishni kashf qilish',
        keyPoints: [
          'Andozadan kichik — o‘tkir',
          'Andozaga teng — to‘g‘ri',
          'Andozadan katta — o‘tmas',
        ],
        exampleIdeas: ['Soat 2 da — o‘tkir'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Gradus va burchak turlari',
        goal: 'Burchak o‘lchovi va to‘rt tur ta’rifi',
        keyPoints: [
          'To‘g‘ri — 90°',
          'O‘tkir — 90° dan kichik',
          'O‘tmas — 90° dan katta, 180° dan kichik',
          'Yoyiq — 180°',
        ],
        exampleIdeas: ['120° — o‘tmas'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Transportir va burchak qismlari',
        goal: 'Transportir bilan o‘lchash; burchakni nur bilan bo‘lganda qismni topish',
        keyPoints: ['Markaz — uchida, 0 — bir tomonda', '90° − 35° = 55°', '180° − 130° = 50°'],
        exampleIdeas: ['To‘g‘ri burchakning bir qismi 35°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Soat 4 → soat 9 → o‘tkir burchakni tanlash → yoyiq burchak qismi → soat 5',
        keyPoints: ['4:00 — 120°', '9:00', '89°, 90°, 91°, 180°', '180° − 130°', '5:00'],
        exampleIdeas: ['o‘tmas', 'to‘g‘ri', '89°', '50°, o‘tkir', '150°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Burchakni tomonlar uzunligiga qarab baholash, transportirda shkalani adashtirish, 180° ni o‘tmas deyish',
        keyPoints: ['Uzun tomon — katta burchak emas', '40° va 140°', '180° — yoyiq'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['O‘tkir < 90° = to‘g‘ri < o‘tmas < 180° = yoyiq'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bir nuqtadan chiqqan ikki nur \textbf{burchak} hosil qiladi. Nuqta — burchakning \textbf{uchi}, nurlar — uning \textbf{tomonlari}. Daftar varag'ining burchagi — \textbf{to'g'ri burchak}; to'g'ri to'rtburchak va kvadratning to'rttala burchagi to'g'ri.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval burchakni eslaylik. Bir nuqtadan ikkita nur chiqarsak, burchak hosil bo'ladi. Nuqta — burchakning uchi, nurlar — uning tomonlari. Qaychini ochsangiz, uning tig'lari ham burchak hosil qiladi.`,
          board: [
            { type: 'write', text: 'Burchak: uchi va ikki tomoni', color: BLUE },
            ...ang([-3, -3], 0, 50, 6),
            { type: 'point', at: [-3.6, -4], label: 'uchi' },
            { type: 'point', at: [2.2, -2.8], label: 'tomon' },
            { type: 'point', at: [0.5, 2], label: 'tomon' },
          ],
        },
        {
          say: r`Eng mashhur burchak — to'g'ri burchak. Daftar varag'ining burchagi, eshik burchagi, xonaning burchagi — hammasi to'g'ri burchak. To'g'ri to'rtburchakda to'rttala burchak ham to'g'ri.`,
          board: [
            { type: 'write', text: 'To‘g‘ri burchak — daftar burchagi', color: GREEN },
            { type: 'underline', color: GREEN },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 0],
                [-4, 0],
              ],
            },
            { type: 'angle', vertex: [-4, -4], a: [-2, -4], b: [-4, -2] },
            { type: 'angle', vertex: [4, -4], a: [4, -2], b: [2, -4] },
            { type: 'angle', vertex: [4, 0], a: [2, 0], b: [4, -2] },
            { type: 'angle', vertex: [-4, 0], a: [-4, -2], b: [-2, 0] },
          ],
        },
        {
          say: r`Qani, eslaylik: kvadratda nechta to'g'ri burchak bor?`,
          board: [{ type: 'write', text: 'Kvadratda nechta to‘g‘ri burchak?', color: RED }],
          check: {
            question: 'Kvadratda nechta to‘g‘ri burchak bor?',
            choices: ['$4$', '$2$', '$1$', '$0$'],
            answerIndex: 0,
            explanation: r`Kvadrat — to'g'ri to'rtburchakning xususiy holi: uning to'rttala burchagi to'g'ri.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Soat strelkalari har xil burchak hosil qiladi: soat $1$ da — «tor» burchak, soat $3$ da — to'g'ri burchak, soat $5$ da — «keng» burchak, soat $6$ da strelkalar bitta to'g'ri chiziqda yotadi. Burchaklarni \textbf{nomlash} va \textbf{o'lchash}ni o'rganamiz.`,
      steps: [
        {
          say: r`Soatga qarang. Soat birda strelkalar orasidagi burchak tor. Soat uchda — xuddi daftar burchagidek, to'g'ri. Soat beshda — keng. Soat oltida esa strelkalar bitta to'g'ri chiziqqa aylanadi! Burchaklar har xil kattalikda bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Soat 1, 3, 5 — burchaklar har xil', color: BLUE },
            ...clock(1, -4.5, -3),
            ...clock(5, 3, -3),
          ],
        },
        {
          say: r`Ularni qanday nomlaymiz? Qaysi biri qanchalik katta? Burchaklarning ham o'z ismlari va o'z o'lchov birligi bor. Bugun ularni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Burchakni nomlash va o‘lchash', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Qog'ozni ikki marta buklab, \textbf{to'g'ri burchak andozasi}ni yasaymiz. Andozani burchakka qo'yamiz (uchini uchiga, bir tomonini bir tomoniga):
\begin{itemize}
\item burchak andozadan kichik — \textbf{o'tkir burchak};
\item burchak andozaga teng — \textbf{to'g'ri burchak};
\item burchak andozadan katta — \textbf{o'tmas burchak}.
\end{itemize}`,
      steps: [
        {
          say: r`Tajriba qilamiz. Qog'ozni ikki marta buklasak, to'g'ri burchak andozasi hosil bo'ladi. Endi uni burchaklarga qo'yamiz. Birinchi burchak andozaga sig'ib ketdi — u andozadan kichik. Bunday burchak o'tkir burchak deyiladi — xuddi o'tkir pichoqdek.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Andozadan kichik — o‘tkir', color: GREEN },
            ...ang([-7, -3], 0, 90, 3.5, GRAY),
            ...ang([-7, -3], 0, 40, 4.5, GREEN),
            ...ang([3, -3], 0, 90, 3.5, GRAY),
            ...ang([3, -3], 0, 130, 4.5, RED),
          ],
        },
        {
          say: r`Ikkinchi burchak andozadan chiqib ketdi — u andozadan katta. Bunday burchak o'tmas burchak deyiladi. Agar burchak andozaga aniq tushsa — u to'g'ri burchak. Demak, uch xil burchak bor: o'tkir, to'g'ri va o'tmas.`,
          board: [
            { type: 'write', text: 'Andozadan katta — o‘tmas', color: RED },
            { type: 'write', text: 'Andozaga teng — to‘g‘ri', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Endi siz. Soat ikkida soat strelkalari orasidagi burchak qanday? Soat uchdagi to'g'ri burchak bilan solishtiring.`,
          board: [{ type: 'write', text: 'Soat 2 da — qanday burchak?', color: RED }, ...clock(2)],
          check: {
            question: 'Soat 2 da strelkalar orasidagi burchak:',
            choices: ['o‘tkir', 'to‘g‘ri', 'o‘tmas', 'yoyiq'],
            answerIndex: 0,
            explanation: r`Soat $3$ da burchak to'g'ri; soat $2$ da u undan kichik — o'tkir. O'tmas burchak soat $4$ va $5$ da bo'ladi, yoyiq — soat $6$ da.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Burchaklar \textbf{gradus} bilan o'lchanadi: $1^\circ$ (bir gradus). To'g'ri burchak $90^\circ$ ga, \textbf{yoyiq} burchak (tomonlari bitta to'g'ri chiziqda yotadi) $180^\circ$ ga teng.
\begin{itemize}
\item \textbf{O'tkir burchak} — $90^\circ$ dan kichik burchak;
\item \textbf{to'g'ri burchak} — $90^\circ$;
\item \textbf{o'tmas burchak} — $90^\circ$ dan katta, lekin $180^\circ$ dan kichik burchak;
\item \textbf{yoyiq burchak} — $180^\circ$.
\end{itemize}
\end{definition}
Yoyiq burchak ikkita to'g'ri burchakdan iborat: $90^\circ + 90^\circ = 180^\circ$.`,
      steps: [
        {
          say: r`Endi aniq o'lchov. Burchaklar gradus bilan o'lchanadi. Gradusni kichkina doiracha bilan yozamiz. To'g'ri burchak — to'qson gradus. Strelkalar bitta to'g'ri chiziqda yotsa, bunday burchak yoyiq burchak deyiladi — u bir yuz sakson gradus, ya'ni ikkita to'g'ri burchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`To'g'ri burchak $= 90^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`Yoyiq burchak $= 180^\circ = 90^\circ + 90^\circ$`,
              color: BLUE,
            },
            ...straight([0, -3]),
            { type: 'line', from: [0, -3], to: [0, 1], color: GRAY },
          ],
        },
        {
          say: r`Endi to'rtta tur. O'tkir burchak — to'qson gradusdan kichik. To'g'ri burchak — aniq to'qson gradus. O'tmas burchak — to'qsondan katta, lekin bir yuz saksondan kichik. Yoyiq burchak — bir yuz sakson gradus.`,
          board: [
            { type: 'write', text: r`O'tkir: $< 90^\circ$`, color: GREEN },
            { type: 'write', text: r`To'g'ri: $= 90^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`O'tmas: $90^\circ$ dan katta, $180^\circ$ dan kichik`,
              color: RED,
            },
            { type: 'write', text: r`Yoyiq: $= 180^\circ$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bitta rasmda ko'raylik. Bir uchdan to'rtta nur chiqaramiz: o'ttiz gradus — o'tkir, to'qson — to'g'ri, bir yuz ellik — o'tmas, va bir yuz sakson — yoyiq. Burchak kattalashgan sari nomi o'zgaradi.`,
          board: [
            ...straight([0, -4], 7),
            { type: 'line', from: [0, -4], to: ray([0, -4], 30, 6), color: GREEN },
            { type: 'line', from: [0, -4], to: ray([0, -4], 90, 6), color: BLUE },
            { type: 'line', from: [0, -4], to: ray([0, -4], 150, 6), color: RED },
            { type: 'point', at: ray([0, -4], 30, 6.4), label: '30°' },
            { type: 'point', at: ray([0, -4], 90, 6.4), label: '90°' },
            { type: 'point', at: ray([0, -4], 150, 6.8), label: '150°' },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Bir yuz yigirma gradusli burchak qanday burchak?`,
          board: [{ type: 'write', text: r`$120^\circ$ — qanday burchak?`, color: RED }],
          check: {
            question: r`$120^\circ$ li burchak:`,
            choices: ['o‘tmas', 'o‘tkir', 'to‘g‘ri', 'yoyiq'],
            answerIndex: 0,
            explanation: r`$90^\circ < 120^\circ < 180^\circ$ — o'tmas burchak. O'tkir burchak $90^\circ$ dan kichik, to'g'ri — $90^\circ$, yoyiq — $180^\circ$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Transportir bilan o'lchash.}
\begin{enumerate}
\item Transportir markazini burchak uchiga qo'yamiz.
\item Nol chizig'ini burchakning bir tomoni bo'ylab joylashtiramiz.
\item Ikkinchi tomon o'tgan shkala belgisini o'qiymiz — \emph{nol turgan shkaladan}.
\end{enumerate}
\textbf{Burchak qismlari.} To'g'ri burchak ichidan nur o'tkazilsa va bir qism $35^\circ$ bo'lsa, ikkinchisi $90^\circ - 35^\circ = 55^\circ$. Yoyiq burchakni nur ikkiga bo'lsa: $180^\circ - 130^\circ = 50^\circ$.`,
      steps: [
        {
          say: r`Burchakni transportir bilan o'lchaymiz. Uch qadam. Transportir markazini burchak uchiga qo'yamiz. Nol chizig'ini bir tomon bo'ylab joylaymiz. Ikkinchi tomon qaysi songa tushsa — o'sha burchak kattaligi. Faqat nol turgan shkaladan sanang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) markaz — uchida 2) 0 — tomonda 3) o‘qi', color: BLUE },
            ...protractor(-4),
            { type: 'line', from: [0, -4], to: ray([0, -4], 60, 7), color: RED },
            { type: 'point', at: ray([0, -4], 60, 7.3), label: '60°' },
          ],
        },
        {
          say: r`Endi burchak qismlari. To'g'ri burchak ichidan nur o'tkazdik. Bir qismi o'ttiz besh gradus bo'lsa, ikkinchisi — to'qson ayiruv o'ttiz besh, ellik besh gradus. Yoyiq burchakda ham shunday: bir qism bir yuz o'ttiz bo'lsa, ikkinchisi — bir yuz sakson ayiruv bir yuz o'ttiz, ellik gradus.`,
          board: [
            { type: 'write', text: r`$90^\circ - 35^\circ = 55^\circ$`, color: GREEN },
            { type: 'write', text: r`$180^\circ - 130^\circ = 50^\circ$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...ang([-7, -4], 0, 90, 4),
            { type: 'line', from: [-7, -4], to: ray([-7, -4], 35, 4.5), color: RED },
            ...straight([3.5, -4], 4),
            { type: 'line', from: [3.5, -4], to: ray([3.5, -4], 50, 4), color: RED },
          ],
        },
        {
          say: r`Endi siz. To'g'ri burchak ichidan nur o'tkazildi. Hosil bo'lgan burchaklardan biri o'ttiz besh gradus. Ikkinchisi necha gradus?`,
          board: [{ type: 'write', text: r`$90^\circ$ ichida: $35^\circ$ va $\ ?$`, color: RED }],
          check: {
            question: 'Ikkinchi burchak:',
            choices: [r`$55^\circ$`, r`$145^\circ$`, r`$65^\circ$`, r`$35^\circ$`],
            answerIndex: 0,
            explanation: r`$90^\circ - 35^\circ = 55^\circ$; tekshiruv: $35^\circ + 55^\circ = 90^\circ$ ✓. ($145^\circ = 180^\circ - 35^\circ$ — yoyiq burchak bilan adashtirilgan; $65^\circ$ — ayirishda xato.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`Soat siferblati $12$ ta teng qismga bo'lingan; soat $3$ da burchak $90^\circ$, demak har bir qism $90^\circ : 3 = 30^\circ$.
\begin{example}
Soat $4$ da strelkalar orasidagi burchakni toping.
\end{example}
\begin{solution}
$4 \cdot 30^\circ = 120^\circ$ — o'tmas burchak.
\end{solution}
\begin{example}
Soat $9$ da strelkalar qanday burchak hosil qiladi?
\end{example}
\begin{solution}
$3$ ta qism: $90^\circ$ — to'g'ri burchak.
\end{solution}
\begin{example}
$89^\circ$, $90^\circ$, $91^\circ$, $180^\circ$ dan qaysi biri o'tkir?
\end{example}
\begin{solution}
Faqat $89^\circ < 90^\circ$.
\end{solution}
\begin{example}
Yoyiq burchak nur bilan ikkiga bo'lindi; biri $130^\circ$. Ikkinchisini toping va turini ayting.
\end{example}
\begin{solution}
$180^\circ - 130^\circ = 50^\circ$ — o'tkir.
\end{solution}
\begin{example}
Soat $5$ da strelkalar orasidagi burchakni toping.
\end{example}
\begin{solution}
$5 \cdot 30^\circ = 150^\circ$ — o'tmas.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Soat siferblatida o'n ikkita teng qism bor. Soat uchda burchak to'qson gradus, demak bitta qism — to'qson bo'lingan uch, o'ttiz gradus. Soat to'rtda strelkalar orasida to'rtta qism: to'rt karra o'ttiz — bir yuz yigirma gradus. Bu o'tmas burchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bir qism: $90^\circ : 3 = 30^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`1) Soat 4: $4 \cdot 30^\circ = 120^\circ$ — o'tmas`,
              color: GREEN,
            },
            ...clock(4, 0, -3.5),
          ],
        },
        {
          say: r`Ikkinchisi: soat to'qqizda strelkalar qanday burchak hosil qiladi? Soat to'qqizdan o'n ikkigacha nechta qism borligini sanang.`,
          board: [{ type: 'write', text: '2) Soat 9 — qanday burchak?', color: BLUE }, ...clock(9)],
          check: {
            question: 'Soat 9 da strelkalar orasidagi burchak:',
            choices: ['to‘g‘ri', 'o‘tkir', 'o‘tmas', 'yoyiq'],
            answerIndex: 0,
            explanation: r`$9$ dan $12$ gacha $3$ ta qism: $3 \cdot 30^\circ = 90^\circ$ — to'g'ri burchak.`,
          },
        },
        {
          say: r`Uchinchisi: sakson to'qqiz, to'qson, to'qson bir va bir yuz sakson gradusli burchaklar bor. Qaysi biri o'tkir?`,
          board: [
            {
              type: 'write',
              text: r`3) $89^\circ$, $90^\circ$, $91^\circ$, $180^\circ$ — o'tkir?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Qaysi burchak o‘tkir?',
            choices: [r`$89^\circ$`, r`$90^\circ$`, r`$91^\circ$`, r`$180^\circ$`],
            answerIndex: 0,
            explanation: r`O'tkir — $90^\circ$ dan kichik: faqat $89^\circ$. $90^\circ$ — to'g'ri, $91^\circ$ — o'tmas (bir gradus farq ham muhim!), $180^\circ$ — yoyiq.`,
          },
        },
        {
          say: r`To'rtinchisi: yoyiq burchak nur bilan ikkita burchakka bo'lindi. Ulardan biri bir yuz o'ttiz gradus. Ikkinchisi necha gradus va u qanday burchak?`,
          board: [
            { type: 'write', text: r`4) $180^\circ$: $\ 130^\circ$ va $\ ?$`, color: BLUE },
            ...straight([0, -3], 6),
            { type: 'line', from: [0, -3], to: ray([0, -3], 50, 5), color: RED },
            { type: 'point', at: [-3, -2.4], label: '130°' },
            { type: 'point', at: [2.2, -2.4], label: '?' },
          ],
          check: {
            question: 'Ikkinchi burchak:',
            choices: [
              r`$50^\circ$, o'tkir`,
              r`$50^\circ$, o'tmas`,
              r`$130^\circ$, o'tmas`,
              r`$310^\circ$, yoyiq`,
            ],
            answerIndex: 0,
            explanation: r`$180^\circ - 130^\circ = 50^\circ$; $\ 50^\circ < 90^\circ$ — o'tkir. ($310^\circ = 180^\circ + 130^\circ$ — qo'shilgan; ikkinchi burchak birinchisiga teng emas.)`,
          },
        },
        {
          say: r`Beshinchisi: soat beshda strelkalar orasidagi burchak necha gradus? Bitta qism o'ttiz gradus ekanini eslang.`,
          board: [{ type: 'write', text: '5) Soat 5 — necha gradus?', color: BLUE }, ...clock(5)],
          check: {
            question: 'Soat 5 da strelkalar orasidagi burchak:',
            choices: [r`$150^\circ$`, r`$50^\circ$`, r`$5^\circ$`, r`$120^\circ$`],
            answerIndex: 0,
            explanation: r`$5 \cdot 30^\circ = 150^\circ$ — o'tmas burchak. ($50^\circ$ — bir qism $10^\circ$ deb olingan; $5^\circ$ — bu soat raqami; $120^\circ$ — soat $4$ dagi burchak.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Burchakni tomonlarining uzunligiga qarab baholash. Burchak kattaligi tomonlar uzunligiga bog'liq emas — faqat tomonlar qanchalik «ochilgan»iga bog'liq.
\end{remark}
\begin{remark}[2-xato]
Transportirda boshqa shkaladan o'qish: $40^\circ$ li burchakni $140^\circ$ deb o'qish. Avval burchak o'tkirmi yoki o'tmasmi — ko'z bilan baholang!
\end{remark}
\begin{remark}[3-xato]
$180^\circ$ ni o'tmas burchak deyish. O'tmas burchak $180^\circ$ dan \emph{kichik}; $180^\circ$ — yoyiq burchak.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — tomonlari uzun burchakni katta deb o'ylash. Qarang: chapdagi burchakning tomonlari qisqa, lekin u o'tmas. O'ngdagining tomonlari uzun, lekin u o'tkir. Burchak tomonlarning uzunligiga emas, qanchalik ochilganiga bog'liq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uzun tomon ≠ katta burchak', color: RED },
            { type: 'underline', color: RED },
            ...ang([-5, -3], 0, 120, 2),
            ...ang([0, -4], 0, 30, 7),
          ],
        },
        {
          say: r`Ikkinchi xato — transportirda boshqa shkaladan o'qish: qirq gradusli burchakni bir yuz qirq deb o'qishadi. Oldin ko'z bilan baholang: burchak o'tkirmi yoki o'tmasmi? Uchinchi xato — bir yuz sakson gradusni o'tmas deyish. U yoyiq burchak!`,
          board: [
            {
              type: 'write',
              text: r`O'tkir burchak $\ne 140^\circ$ — shkalani tekshir`,
              color: RED,
            },
            { type: 'write', text: r`$180^\circ$ — yoyiq, o'tmas emas`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta yozuvdan faqat bittasi to'g'ri. Qaysi biri? Ta'riflarni eslang.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$100^\circ$ — o'tkir burchak`,
              r`$180^\circ$ — o'tmas burchak`,
              r`$95^\circ$ — o'tkir burchak`,
              r`$90^\circ$ — to'g'ri burchak`,
            ],
            answerIndex: 3,
            explanation: r`$90^\circ$ — to'g'ri burchak ✓. $100^\circ$ va $95^\circ$ — $90^\circ$ dan katta, ular o'tmas; $180^\circ$ — yoyiq burchak.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Burchak gradusda o'lchanadi; to'g'ri burchak $90^\circ$, yoyiq $180^\circ$.
\item O'tkir $< 90^\circ$; $\ 90^\circ <$ o'tmas $< 180^\circ$.
\item Transportir: markaz — uchida, nol — bir tomonda, nol turgan shkaladan o'qiymiz.
\item Burchak qismlari: $90^\circ - 35^\circ = 55^\circ$, $\ 180^\circ - 130^\circ = 50^\circ$.
\end{itemize}
\textbf{Keyingi mavzu:} uchburchak turlari — burchaklariga ko'ra.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Burchak gradusda o'lchanadi. To'g'ri burchak — to'qson gradus, yoyiq — bir yuz sakson. To'qsondan kichigi — o'tkir, to'qson bilan bir yuz sakson orasidagisi — o'tmas. Transportirda nol turgan shkaladan o'qiymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`O'tkir $< 90^\circ$ = to'g'ri $<$ o'tmas $< 180^\circ$ = yoyiq`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Transportir: markaz, 0, o‘qish' },
            { type: 'write', text: r`$90^\circ - 35^\circ = 55^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Uyda atrofingizdagi burchaklarni toping: kitob burchagi, ochiq eshik, qaychi. Har birini o'tkir, to'g'ri yoki o'tmas deb nomlang. Keyingi darsda uchburchaklarni burchaklariga qarab ajratamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Keyingi: uchburchak turlari', color: GRAY }],
        },
      ],
    },
  ],
};
