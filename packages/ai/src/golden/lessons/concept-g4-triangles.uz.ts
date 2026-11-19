import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
const tri = (a: P, b: P, c: P): A => ({ type: 'polygon', points: [a, b, c] });
/** `n` small tick marks across the middle of side pq (equal sides get the same number of ticks) */
const ticks = (p: P, q: P, n = 1): A[] => {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const [ux, uy] = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
  const [nx, ny] = [-uy * 0.35, ux * 0.35];
  return Array.from({ length: n }, (_, k): A => {
    const s = (k - (n - 1) / 2) * 0.3;
    const m: P = [(p[0] + q[0]) / 2 + ux * s, (p[1] + q[1]) / 2 + uy * s];
    return {
      type: 'line',
      from: [round(m[0] - nx), round(m[1] - ny)],
      to: [round(m[0] + nx), round(m[1] + ny)],
      color: RED,
    };
  });
};
/** the angle mark at vertex v of a triangle with the other vertices a and b */
const mark = (v: P, a: P, b: P): A => ({ type: 'angle', vertex: v, a, b });

const ACUTE: [P, P, P] = [
  [-7.5, -3],
  [-3, -3],
  [-5.5, 1],
];
const RIGHT: [P, P, P] = [
  [-1.5, -3],
  [2.5, -3],
  [-1.5, 1],
];
const OBTUSE: [P, P, P] = [
  [5, -3],
  [8, -3],
  [3.5, 0],
];

/** 4-sinf. Tushuncha darsi: uchburchak turlari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  conceptId: 'g4-triangles',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Uchburchak turlari',
    objectives: [
      'Uchburchaklarni burchaklariga ko‘ra ajratadi: o‘tkir burchakli, to‘g‘ri burchakli, o‘tmas burchakli',
      'Uchburchaklarni tomonlariga ko‘ra ajratadi: turli tomonli, teng yonli, teng tomonli',
      'Teng yonli uchburchakning yon tomonlari va asosini ko‘rsata oladi',
      'Teng tomonli va teng yonli uchburchakning perimetrini topa oladi',
      'Uchburchakda faqat bitta to‘g‘ri yoki o‘tmas burchak bo‘lishi mumkinligini tushuntira oladi',
    ],
    prerequisites: ['Burchak turlari: o‘tkir, to‘g‘ri, o‘tmas', 'Perimetr', 'Kesmani o‘lchash'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: uchburchak va burchaklar',
        goal: 'Uchburchakning elementlari va burchak turlarini yangilash',
        keyPoints: ['3 ta uch, 3 ta tomon, 3 ta burchak', 'O‘tkir < 90° < o‘tmas'],
        exampleIdeas: ['95° — o‘tmas'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Uchburchaklarni saralaymiz',
        goal: 'Uchburchaklarni guruhlarga ajratish va nomlash kerakligini ko‘rsatish',
        keyPoints: ['Ikki yo‘l: burchaklarga qarab, tomonlarga qarab'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Eng katta burchakka qaraymiz',
        goal: 'Uchburchak turini eng katta burchagi belgilashini kashf qilish',
        keyPoints: [
          'Hammasi o‘tkir — o‘tkir burchakli',
          'Bittasi to‘g‘ri — to‘g‘ri burchakli',
          'Bittasi o‘tmas — o‘tmas burchakli',
        ],
        exampleIdeas: ['90°, 50°, 40°'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Tomonlariga ko‘ra turlar',
        goal: 'Turli tomonli, teng yonli, teng tomonli uchburchak ta’riflari',
        keyPoints: ['Teng yonli: yon tomonlar va asos', 'Teng tomonli: uchala tomoni teng'],
        exampleIdeas: ['5, 5, 8 — teng yonli'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ikki nom va perimetr',
        goal: 'Uchburchakka ikkala belgi bo‘yicha nom berish; perimetrini qulay topish',
        keyPoints: [
          'To‘g‘ri burchakli teng yonli',
          'Teng tomonli: P = a · 3',
          'Teng yonli: P = b · 2 + a',
        ],
        exampleIdeas: ['Teng tomonli, a = 7 sm → 21 sm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Ikki nom → burchaklar bo‘yicha tur → teng yonli perimetr → tomonni topish → ikki to‘g‘ri burchak?',
        keyPoints: [
          '60°, 60°, 60°',
          '30°, 30°, 120°',
          'yon 6 sm, asos 4 sm',
          'P = 27 sm',
          'Ikki to‘g‘ri burchak',
        ],
        exampleIdeas: [
          'o‘tkir burchakli teng tomonli',
          'o‘tmas burchakli',
          '16 sm',
          '9 sm',
          'mumkin emas',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Turni ko‘pchilik burchakka qarab aniqlash, asosni ikki marta qo‘shish, ko‘rinishiga qarab baholash',
        keyPoints: ['Ikki burchak o‘tkir → «o‘tkir burchakli» ✗', 'P = asos · 2 + yon ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          'Burchaklarga ko‘ra — eng katta burchak',
          'Tomonlarga ko‘ra — teng tomonlar soni',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Uchburchakning $3$ ta \textbf{uchi}, $3$ ta \textbf{tomoni} va $3$ ta \textbf{burchagi} bor. Burchaklar: \textbf{o'tkir} ($90^\circ$ dan kichik), \textbf{to'g'ri} ($90^\circ$), \textbf{o'tmas} ($90^\circ$ dan katta, $180^\circ$ dan kichik).`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun uchburchaklar oilasi bilan tanishamiz. Avval eslaylik: uchburchakning uchta uchi, uchta tomoni va uchta burchagi bor. Nomi ham shundan — uch burchak.`,
          board: [
            { type: 'write', text: '3 uch, 3 tomon, 3 burchak', color: BLUE },
            tri([-4, -3], [4, -3], [-1, 2]),
            { type: 'point', at: [-4.6, -3.8], label: 'A' },
            { type: 'point', at: [4.2, -3.8], label: 'B' },
            { type: 'point', at: [-1.2, 2.3], label: 'C' },
          ],
        },
        {
          say: r`Burchak turlarini ham eslaylik. To'qson gradusdan kichik burchak — o'tkir. Aniq to'qson gradus — to'g'ri burchak. To'qsondan katta, lekin bir yuz saksondan kichik — o'tmas burchak.`,
          board: [
            { type: 'write', text: r`O'tkir $< 90^\circ$, to'g'ri $= 90^\circ$`, color: GREEN },
            {
              type: 'write',
              text: r`O'tmas: $90^\circ$ dan katta, $180^\circ$ dan kichik`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qani, eslaylik: to'qson besh gradusli burchak qanday burchak?`,
          board: [{ type: 'write', text: r`$95^\circ$ — qanday burchak?`, color: RED }],
          check: {
            question: r`$95^\circ$ li burchak:`,
            choices: ['o‘tmas', 'o‘tkir', 'to‘g‘ri', 'yoyiq'],
            answerIndex: 0,
            explanation: r`$95^\circ > 90^\circ$ va $95^\circ < 180^\circ$ — o'tmas burchak. To'g'ri burchak aniq $90^\circ$, yoyiq — $180^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Uchburchaklar har xil bo'ladi: ingichka va cho'ziq, «burchakli» va teng. Ularni ikki xil belgi bo'yicha guruhlarga ajratamiz: \textbf{burchaklariga ko'ra} va \textbf{tomonlariga ko'ra}.`,
      steps: [
        {
          say: r`Stol ustida bir quti qog'oz uchburchaklar bor. Biri cho'ziq, biri tik turibdi, biri hamma tomoni bir xil. Ularni qanday saralaymiz? Har bir guruhga qanday nom beramiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uchburchaklarni qanday saralaymiz?', color: RED },
            tri(...ACUTE),
            tri(...RIGHT),
            tri(...OBTUSE),
          ],
        },
        {
          say: r`Ikki yo'l bor. Birinchisi — burchaklariga qarab: ichida qanday burchaklar bor? Ikkinchisi — tomonlariga qarab: nechta tomoni teng? Bugun ikkala yo'lni o'rganamiz.`,
          board: [
            { type: 'write', text: '1) Burchaklariga ko‘ra', color: BLUE },
            { type: 'write', text: '2) Tomonlariga ko‘ra', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{definition}
Uchburchak \textbf{burchaklariga ko'ra}:
\begin{itemize}
\item \textbf{o'tkir burchakli} — uchala burchagi o'tkir;
\item \textbf{to'g'ri burchakli} — bitta burchagi to'g'ri;
\item \textbf{o'tmas burchakli} — bitta burchagi o'tmas.
\end{itemize}
\end{definition}
Turini aniqlash uchun \emph{eng katta} burchakka qaraymiz. Har qanday uchburchakda kamida ikkita burchak o'tkir bo'ladi.`,
      steps: [
        {
          say: r`Uchta uchburchakka qaraymiz. Birinchisida uchala burchak o'tkir — bu o'tkir burchakli uchburchak. Ikkinchisida bitta burchak to'g'ri — bu to'g'ri burchakli uchburchak. Uchinchisida bitta burchak o'tmas — bu o'tmas burchakli uchburchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'o‘tkir, to‘g‘ri, o‘tmas burchakli', color: BLUE },
            tri(...ACUTE),
            mark(ACUTE[2], ACUTE[0], ACUTE[1]),
            tri(...RIGHT),
            mark(RIGHT[0], RIGHT[1], RIGHT[2]),
            tri(...OBTUSE),
            mark(OBTUSE[0], OBTUSE[1], OBTUSE[2]),
          ],
        },
        {
          say: r`Qiziq narsani sezdingizmi? To'g'ri burchakli va o'tmas burchakli uchburchaklarda ham qolgan ikkita burchak o'tkir! Har bir uchburchakda kamida ikkita o'tkir burchak bor. Shuning uchun turini bilish uchun eng katta burchakka qaraymiz.`,
          board: [
            { type: 'write', text: 'Turini eng katta burchak aytadi', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz. Uchburchakning burchaklari to'qson, ellik va qirq gradus. Bu qanday uchburchak?`,
          board: [
            { type: 'write', text: r`$90^\circ$, $50^\circ$, $40^\circ$ — qanday?`, color: RED },
          ],
          check: {
            question: 'Bu uchburchak:',
            choices: ['to‘g‘ri burchakli', 'o‘tkir burchakli', 'o‘tmas burchakli', 'teng tomonli'],
            answerIndex: 0,
            explanation: r`Eng katta burchak $90^\circ$ — to'g'ri burchakli uchburchak. Ikki burchagi o'tkir bo'lsa ham, u «o'tkir burchakli» emas: buning uchun uchala burchak o'tkir bo'lishi kerak.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Uchburchak \textbf{tomonlariga ko'ra}:
\begin{itemize}
\item \textbf{turli tomonli} — uchala tomoni har xil;
\item \textbf{teng yonli} — ikki tomoni teng; teng tomonlar — \textbf{yon tomonlar}, uchinchi tomon — \textbf{asos};
\item \textbf{teng tomonli} — uchala tomoni teng.
\end{itemize}
\end{definition}
Rasmda teng tomonlar bir xil chiziqcha bilan belgilanadi.`,
      steps: [
        {
          say: r`Endi tomonlarga qaraymiz. Chizg'ich bilan o'lchaymiz. Agar uchala tomon har xil bo'lsa — turli tomonli uchburchak. Agar ikkita tomon teng bo'lsa — teng yonli uchburchak. Teng tomonlarni rasmda bir xil chiziqcha bilan belgilaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Turli tomonli va teng yonli', color: BLUE },
            tri([-7.5, -3], [-2, -3], [-6, 1.5]),
            tri([1, -3], [5, -3], [3, 3]),
            ...ticks([1, -3], [3, 3]),
            ...ticks([5, -3], [3, 3]),
          ],
        },
        {
          say: r`Teng yonli uchburchakning teng tomonlari — yon tomonlar, uchinchisi — asos. Xuddi uyning tomidek: ikki qiya tomon teng, pastdagisi — asos. Agar uchala tomon teng bo'lsa — teng tomonli uchburchak. U eng «chiroyli» uchburchak: hamma tomoni ham, hamma burchagi ham teng.`,
          board: [
            { type: 'write', text: 'Teng yonli: yon tomonlar + asos', color: GREEN },
            { type: 'write', text: 'Teng tomonli: uchala tomoni teng', color: GREEN },
            { type: 'underline', color: GREEN },
            tri([-3, -3.5], [3, -3.5], [0, 1.7]),
            ...ticks([-3, -3.5], [3, -3.5]),
            ...ticks([3, -3.5], [0, 1.7]),
            ...ticks([0, 1.7], [-3, -3.5]),
          ],
        },
        {
          say: r`Esda tuting: turni aniqlash uchun ko'z bilan qarash yetmaydi — o'lchash kerak. Tomonlarni chizg'ich bilan, burchaklarni transportir yoki to'g'ri burchak andozasi bilan tekshiramiz.`,
          board: [
            { type: 'write', text: 'Tomon — chizg‘ich, burchak — transportir', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Uchburchakning tomonlari besh, besh va sakkiz santimetr. Bu qanday uchburchak?`,
          board: [{ type: 'write', text: '5 sm, 5 sm, 8 sm — qanday?', color: RED }],
          check: {
            question: 'Bu uchburchak:',
            choices: ['teng yonli', 'teng tomonli', 'turli tomonli', 'to‘g‘ri burchakli'],
            answerIndex: 0,
            explanation: r`Ikki tomoni teng ($5$ va $5$ sm) — teng yonli; asosi $8$ sm. Teng tomonli bo'lishi uchun uchala tomon teng bo'lishi kerak. Burchaklar haqida ma'lumot yo'q.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Har bir uchburchakka \textbf{ikkala belgi bo'yicha} nom berish mumkin: masalan, «to'g'ri burchakli teng yonli uchburchak».

\textbf{Perimetr.} Teng tomonli uchburchak: $P = a \cdot 3$. Teng yonli uchburchak (yon tomoni $b$, asosi $a$): $P = b \cdot 2 + a$.`,
      steps: [
        {
          say: r`Har bir uchburchakka ikkita nom berish mumkin: biri burchaklari bo'yicha, biri tomonlari bo'yicha. Masalan, kvadratni diagonal bo'yicha kessak, to'g'ri burchakli teng yonli uchburchak hosil bo'ladi: bitta burchagi to'g'ri, ikki tomoni teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'To‘g‘ri burchakli teng yonli', color: BLUE },
            tri([-3, -3.5], [2, -3.5], [-3, 1.5]),
            mark([-3, -3.5], [2, -3.5], [-3, 1.5]),
            ...ticks([-3, -3.5], [2, -3.5]),
            ...ticks([-3, -3.5], [-3, 1.5]),
          ],
        },
        {
          say: r`Perimetrni topish ham oson. Teng tomonli uchburchakda uchala tomon teng — bitta tomonni uchga ko'paytiramiz. Teng yonli uchburchakda yon tomonni ikkiga ko'paytirib, asosni qo'shamiz.`,
          board: [
            { type: 'write', text: r`Teng tomonli: $P = a \cdot 3$`, color: GREEN },
            { type: 'write', text: r`Teng yonli: $P = b \cdot 2 + a$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Teng tomonli uchburchakning tomoni yetti santimetr. Uning perimetri qancha?`,
          board: [{ type: 'write', text: r`Teng tomonli, $a = 7$ sm, $\ P = \ ?$`, color: RED }],
          check: {
            question: 'Perimetri:',
            choices: ['$21$ sm', '$14$ sm', '$49$ sm', '$10$ sm'],
            answerIndex: 0,
            explanation: r`$P = 7 \cdot 3 = 21$ sm. ($14 = 7 \cdot 2$ — bitta tomon unutilgan; $49 = 7 \cdot 7$; $10 = 7 + 3$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Uchburchakning burchaklari $60^\circ$, $60^\circ$, $60^\circ$, tomonlari teng. Uni ikkala belgi bo'yicha nomlang.
\end{example}
\begin{solution}
O'tkir burchakli teng tomonli uchburchak.
\end{solution}
\begin{example}
Burchaklari $30^\circ$, $30^\circ$, $120^\circ$ bo'lgan uchburchak turini aniqlang.
\end{example}
\begin{solution}
$120^\circ$ — o'tmas: o'tmas burchakli uchburchak.
\end{solution}
\begin{example}
Teng yonli uchburchakning yon tomoni $6$ sm, asosi $4$ sm. Perimetrini toping.
\end{example}
\begin{solution}
$P = 6 \cdot 2 + 4 = 16$ sm.
\end{solution}
\begin{example}
Teng tomonli uchburchakning perimetri $27$ sm. Tomonini toping.
\end{example}
\begin{solution}
$a = 27 : 3 = 9$ sm.
\end{solution}
\begin{example}
Uchburchakda ikkita to'g'ri burchak bo'lishi mumkinmi?
\end{example}
\begin{solution}
Yo'q: asosga tik o'tkazilgan ikki tomon hech qachon kesishmaydi — uchinchi uch hosil bo'lmaydi.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: uchburchakning uchala burchagi oltmish gradusdan, tomonlari teng. Burchaklari bo'yicha: hammasi o'tkir — o'tkir burchakli. Tomonlari bo'yicha — teng tomonli. To'liq nomi: o'tkir burchakli teng tomonli uchburchak.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $60^\circ, 60^\circ, 60^\circ$ — o'tkir burchakli teng tomonli`,
              color: GREEN,
            },
            tri([-3, -3.5], [3, -3.5], [0, 1.7]),
            ...ticks([-3, -3.5], [3, -3.5]),
            ...ticks([3, -3.5], [0, 1.7]),
            ...ticks([0, 1.7], [-3, -3.5]),
          ],
        },
        {
          say: r`Ikkinchisi: uchburchakning burchaklari o'ttiz, o'ttiz va bir yuz yigirma gradus. Bu qanday uchburchak — burchaklariga ko'ra?`,
          board: [{ type: 'write', text: r`2) $30^\circ$, $30^\circ$, $120^\circ$`, color: BLUE }],
          check: {
            question: 'Burchaklariga ko‘ra bu uchburchak:',
            choices: ['o‘tmas burchakli', 'o‘tkir burchakli', 'to‘g‘ri burchakli', 'teng tomonli'],
            answerIndex: 0,
            explanation: r`Eng katta burchak $120^\circ > 90^\circ$ — o'tmas burchakli. Ikkita o'tkir burchak bor, lekin bu turni o'zgartirmaydi. «Teng tomonli» — tomonlar bo'yicha nom, u bu savolga javob emas.`,
          },
        },
        {
          say: r`Uchinchisi: teng yonli uchburchakning yon tomoni olti santimetr, asosi to'rt santimetr. Perimetri qancha? Nechta yon tomon borligini eslang.`,
          board: [
            { type: 'write', text: r`3) yon tomon $6$ sm, asos $4$ sm`, color: BLUE },
            tri([-2, -3.5], [2, -3.5], [0, 2.5]),
            ...ticks([-2, -3.5], [0, 2.5]),
            ...ticks([2, -3.5], [0, 2.5]),
            { type: 'point', at: [-0.5, -4.8], label: '4 sm' },
            { type: 'point', at: [1.5, -0.4], label: '6 sm' },
          ],
          check: {
            question: 'Perimetri:',
            choices: ['$16$ sm', '$14$ sm', '$10$ sm', '$24$ sm'],
            answerIndex: 0,
            explanation: r`$P = 6 \cdot 2 + 4 = 16$ sm. ($14 = 4 \cdot 2 + 6$ — asos ikki marta olingan; $10 = 6 + 4$ — bitta yon tomon unutilgan; $24 = 6 \cdot 4$.)`,
          },
        },
        {
          say: r`To'rtinchisi — teskari masala: teng tomonli uchburchakning perimetri yigirma yetti santimetr. Uning tomoni necha santimetr?`,
          board: [
            { type: 'write', text: r`4) teng tomonli, $P = 27$ sm, $\ a = \ ?$`, color: BLUE },
          ],
          check: {
            question: 'Tomoni:',
            choices: ['$9$ sm', '$24$ sm', '$81$ sm', '$30$ sm'],
            answerIndex: 0,
            explanation: r`Uchala tomon teng: $a = 27 : 3 = 9$ sm; tekshiruv: $9 \cdot 3 = 27$ ✓. ($24 = 27 - 3$; $\ 81 = 27 \cdot 3$; $\ 30 = 27 + 3$.)`,
          },
        },
        {
          say: r`Beshinchisi — o'ylash uchun savol. Uchburchakda ikkita to'g'ri burchak bo'lishi mumkinmi? Chizib ko'ring: asosning ikki uchidan tik chiziqlar o'tkazing. Ular uchrashadimi?`,
          board: [
            { type: 'write', text: '5) Ikki to‘g‘ri burchak — mumkinmi?', color: BLUE },
            { type: 'line', from: [-3, -3.5], to: [3, -3.5] },
            { type: 'line', from: [-3, -3.5], to: [-3, 2.5], color: RED },
            { type: 'line', from: [3, -3.5], to: [3, 2.5], color: RED },
            mark([-3, -3.5], [3, -3.5], [-3, 2.5]),
            mark([3, -3.5], [3, 2.5], [-3, -3.5]),
          ],
          check: {
            question: 'Uchburchakda ikkita to‘g‘ri burchak bo‘lishi mumkinmi?',
            choices: [
              'Yo‘q — tomonlar uchrashmaydi',
              'Ha, kvadratni qiyiq kessak',
              'Ha, agar tomonlar teng bo‘lsa',
              'Faqat teng tomonli uchburchakda',
            ],
            answerIndex: 0,
            explanation: r`Ikki tik chiziq bir-biriga parallel — ular hech qachon kesishmaydi, uchinchi uch hosil bo'lmaydi. Kvadratni diagonal bo'yicha kessak, faqat bitta to'g'ri burchak qoladi. Xuddi shunday, uchburchakda ikkita o'tmas burchak ham bo'lmaydi.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Turni ko'pchilik burchakka qarab aniqlash: «$100^\circ$, $40^\circ$, $40^\circ$ — ikkitasi o'tkir, demak o'tkir burchakli» — \emph{noto'g'ri}. Eng katta burchak o'tmas: o'tmas burchakli uchburchak.
\end{remark}
\begin{remark}[2-xato]
Teng yonli uchburchak perimetrida asosni ikki marta olish: yon tomonlar ikkita, asos bitta: $P = b \cdot 2 + a$.
\end{remark}
\begin{remark}[3-xato]
Ko'rinishiga qarab baholash: «tik turgan» uchburchak to'g'ri burchakli bo'lishi shart emas. O'lchab tekshiramiz.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — turni ko'pchilik burchakka qarab aniqlash. Bir yuz, qirq, qirq gradus: ikkitasi o'tkir — demak o'tkir burchakli, deyishadi. Yo'q! Har bir uchburchakda kamida ikkita o'tkir burchak bor. Eng katta burchakka qaraymiz — u o'tmas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$100^\circ, 40^\circ, 40^\circ$ — o'tkir burchakli ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$100^\circ, 40^\circ, 40^\circ$ — o'tmas burchakli ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — teng yonli uchburchak perimetrida asosni ikki marta olish. Yon tomonlar ikkita, asos esa bitta. Uchinchi xato — ko'rinishiga qarab baholash. Uchburchakni burib qo'ysak, turi o'zgarmaydi. Shubha bo'lsa — o'lchang!`,
          board: [
            { type: 'write', text: r`$P = b \cdot 2 + a$ (yon $\cdot \ 2$ + asos)`, color: GREEN },
            { type: 'write', text: 'Burilsa ham tur o‘zgarmaydi', color: BLUE },
            tri([-5, -3], [-1, -3], [-5, 1]),
            mark([-5, -3], [-1, -3], [-5, 1]),
            tri([1, -1], [4, -4], [7, -1]),
            mark([4, -4], [7, -1], [1, -1]),
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta yozuvdan faqat bittasi to'g'ri. Qaysi biri? Har birini qoidalar bilan tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`Burchaklari $90^\circ$, $45^\circ$, $45^\circ$ — o'tkir burchakli`,
              r`Tomonlari $5$, $5$, $5$ sm — turli tomonli`,
              r`Burchaklari $100^\circ$, $40^\circ$, $40^\circ$ — o'tmas burchakli`,
              r`Tomonlari $6$, $6$, $3$ sm — teng tomonli`,
            ],
            answerIndex: 2,
            explanation: r`$100^\circ$ — o'tmas, demak o'tmas burchakli ✓. Qolganlari: $90^\circ$ bor — to'g'ri burchakli; $5, 5, 5$ — teng tomonli; $6, 6, 3$ — teng yonli (uchinchi tomon boshqa).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Burchaklariga ko'ra (eng katta burchakka qaraymiz): o'tkir burchakli, to'g'ri burchakli, o'tmas burchakli.
\item Tomonlariga ko'ra: turli tomonli, teng yonli (yon tomonlar va asos), teng tomonli.
\item Perimetr: teng tomonli — $a \cdot 3$; teng yonli — $b \cdot 2 + a$.
\item Uchburchakda faqat bitta to'g'ri yoki o'tmas burchak bo'lishi mumkin.
\end{itemize}
\textbf{Keyingi mavzular:} aylana va doira; 5-sinfda — uchburchak burchaklarining yig'indisi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uchburchakni ikki yo'l bilan nomlaymiz. Burchaklariga ko'ra — eng katta burchakka qaraymiz: o'tkir, to'g'ri yoki o'tmas burchakli. Tomonlariga ko'ra — nechta tomon teng: turli tomonli, teng yonli, teng tomonli. Va uchburchakda faqat bitta to'g'ri yoki o'tmas burchak bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Burchaklar: o‘tkir / to‘g‘ri / o‘tmas burchakli' },
            { type: 'write', text: 'Tomonlar: turli tomonli / teng yonli / teng tomonli' },
            { type: 'write', text: 'Turini eng katta burchak aytadi', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$P = a \cdot 3$; $\ P = b \cdot 2 + a$`, color: GREEN },
          ],
        },
        {
          say: r`Uyda atrofingizdan uchburchaklarni toping: tom, yo'l belgisi, buterbrod bo'lagi. Har biriga ikkita nom bering. Keyingi darsda aylana va doira bilan tanishamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Keyingi: aylana va doira', color: GRAY }],
        },
      ],
    },
  ],
};
