import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Ustunli diagramma ustuni: chap chekka x0, kengligi 2, asosi y = −4, balandligi h (1 katak = 2 o'quvchi). */
const bar = (x0: number, h: number, name: string, value: string) => ({
  type: 'polygon' as const,
  points: [
    [x0, -4],
    [x0 + 2, -4],
    [x0 + 2, -4 + h],
    [x0, -4 + h],
  ] as P[],
  labels: [name, '', value, ''],
});
/** Sport to'garaklari: F 12, B 6, Sh 9, K 3 (jami 30 o'quvchi). */
const sportBars = () => [
  { type: 'line' as const, from: [-7, -4] as P, to: [-7, 3] as P },
  { type: 'line' as const, from: [-7, -4] as P, to: [6, -4] as P },
  ...[0, 4, 8, 12].map((v, k) => ({
    type: 'point' as const,
    at: [-7, -4 + 2 * k] as P,
    label: String(v),
  })),
  bar(-6, 6, 'F', '12'),
  bar(-3, 3, 'B', '6'),
  bar(0, 4.5, 'Sh', '9'),
  bar(3, 1.5, 'K', '3'),
];
/** Xuddi shu ma'lumot doiraviy diagrammada: F 144°, B 72°, Sh 108°, K 36° (tepadan soat strelkasi bo'yicha). */
const sportPie = () => [
  { type: 'circle' as const, center: [0, -1] as P, r: 4 },
  { type: 'line' as const, from: [0, -1] as P, to: [0, 3] as P },
  { type: 'line' as const, from: [0, -1] as P, to: [2.35, -4.24] as P },
  { type: 'line' as const, from: [0, -1] as P, to: [-2.35, -4.24] as P },
  { type: 'line' as const, from: [0, -1] as P, to: [-2.35, 2.24] as P },
  { type: 'point' as const, at: [2.2, -0.3] as P, label: 'F' },
  { type: 'point' as const, at: [0, -3.3] as P, label: 'B' },
  { type: 'point' as const, at: [-2.3, -1] as P, label: 'Sh' },
  { type: 'point' as const, at: [-0.7, 1.2] as P, label: 'K' },
];

/** 5-sinf. Ustunli va doiraviy diagrammalar, o'rta arifmetik — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s7',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "Ma'lumotlar bilan ishlash: diagrammalar va o'rta arifmetik",
    objectives: [
      "Ustunli diagrammani o'qiy oladi: eng ko'p, eng kam, farq, jami",
      r`Doiraviy diagrammada foizni sektor burchagiga ($1\% = 3{,}6^\circ$) va burchakni foizga o'tkaza oladi`,
      "Sektor burchaklari bo'yicha miqdorlarni va jami sonni topa oladi",
      "O'nli kasrlar uchun ham o'rta arifmetikni hisoblay oladi, yo'qolgan sonni topa oladi",
      "O'rtacha tezlik va guruhlar o'rtachasini to'g'ri hisoblay oladi",
    ],
    prerequisites: [
      "O'nli kasrlar ustida amallar",
      'Foiz: sonning foizini topish',
      "To'liq burchak 360°",
      "4-sinf: o'rta qiymat",
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: foiz va to'liq burchak",
        goal: 'Foiz va 360° ni yangilash',
        keyPoints: ['1% = 1/100', '25% = 1/4, 50% = 1/2', "To'liq burchak 360°"],
        exampleIdeas: ['30 ning 40% i = 12'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "So'rovnoma natijalarini bir qarashda tushunish zarurati",
        keyPoints: [
          "30 o'quvchi sevimli sportini aytdi — uzun ro'yxatni o'qish qiyin",
          "Rasm (diagramma) bir qarashda ko'rsatadi",
        ],
        exampleIdeas: ['F, B, Sh, K'],
      },
      {
        id: 'bars',
        kind: 'define',
        title: 'Ustunli diagramma',
        goal: "Ustunli diagrammani chizish va o'qish",
        keyPoints: [
          'Har bir toifaga ustun, balandlik — miqdor',
          "Shkala: 1 katak = 2 o'quvchi",
          "Eng ko'p, farq, jami",
        ],
        exampleIdeas: ['F 12, B 6, Sh 9, K 3', '12 − 3 = 9', 'jami 30'],
      },
      {
        id: 'pie',
        kind: 'define',
        title: 'Doiraviy diagramma',
        goal: 'Butun doira = 100% = 360°, 1% = 3,6°',
        keyPoints: [
          'Har bir sektor — butunning qismi',
          'p% li sektor burchagi 3,6·p',
          'F 40% → 144°, B 20% → 72°, Sh 30% → 108°, K 10% → 36°',
        ],
        exampleIdeas: ['12 : 30 = 0,4 = 40%', '25% → 90°'],
      },
      {
        id: 'read-pie',
        kind: 'method',
        title: "Doiraviy diagrammani o'qish",
        goal: "Burchakdan foizga va miqdorga, miqdordan jamiga o'tish",
        keyPoints: [
          'Burchak → foiz: burchak : 3,6',
          'Miqdorlar burchaklarga proporsional',
          'Sektor butunning burchak : 360 qismi → jamini topish',
        ],
        exampleIdeas: ['108° → 30%', "36° → 3 o'quvchi", "108° — 9 o'quvchi → jami 30"],
      },
      {
        id: 'mean',
        kind: 'define',
        title: "O'rta arifmetik",
        goal: "O'rta arifmetik ta'rifi, o'nli kasrlar bilan, xossalari",
        keyPoints: [
          'x̄ = (a₁ + … + aₙ) : n',
          '4,2; 5; 3,7; 6,1 → 4,75',
          "Eng kichik va eng katta orasida; yig'indi = n·x̄",
        ],
        exampleIdeas: ["30 : 4 = 7,5 o'quvchi", '2,4; 3,6; 4,5 → 3,5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: diagramma → foiz va burchak → yo'qolgan son → o'rtacha tezlik → guruhlar",
        keyPoints: [
          "Maktabda 600 o'quvchi, 35% i piyoda",
          "Besh baho o'rtachasi 4,2, bittasi noma'lum",
          "2 soat 60 km/soat, 1 soat 90 km/soat — o'rtacha tezlik",
          "Ikki guruh: 10 ta o'rtacha 4, 20 ta o'rtacha 4,6",
        ],
        exampleIdeas: ['210 nafar, 126°', '4', '70 km/soat', '4,4'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          'Foizni sektor burchagi deb olish: 25% ≠ 25°',
          "O'rtachalarning o'rtachasini olish",
          'Nolni hisobga olmaslik',
        ],
        exampleIdeas: ['25% = 90°', '(60 + 90) : 2 ≠ 70', '5, 0, 4 → 3'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy qoidalarni jamlash',
        keyPoints: [
          "Ustunli diagrammada ustun balandligi miqdorni ko'rsatadi, doiraviy diagrammada esa butun doira 100% yoki 360° ga teng.",
          "Doiraviy diagrammada 1% ga 3,6° to'g'ri keladi, shuning uchun p% li sektor burchagi 3,6·p gradus, miqdorlar esa burchaklarga proporsional.",
          "O'rta arifmetik yig'indini sonlar soniga bo'lish natijasi; yig'indi o'rtacha bilan sonlar sonining ko'paytmasiga teng, o'rtacha tezlik esa umumiy yo'l bo'lingan umumiy vaqt.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Foiz} — sonning yuzdan bir qismi: $1\% = \frac{1}{100} = 0{,}01$. Ko'p uchraydiganlari: $50\% = \frac{1}{2}$, $25\% = \frac{1}{4}$, $10\% = \frac{1}{10}$, $100\%$ — butun.

Sonning $p\%$ ini topish uchun uni $\frac{p}{100}$ ga ko'paytiramiz: $30$ ning $40\%$ i $= 30\cdot 0{,}4 = 12$.

\textbf{To'liq burchak} (butun aylanish) $360^\circ$ ga teng.`,
      steps: [
        {
          say: r`Salom! Bugun ma'lumotlarni rasmga aylantirishni o'rganamiz. Buning uchun ikki narsani eslaymiz. Foiz — yuzdan bir qism: yarmi ellik foiz, choragi yigirma besh foiz. To'liq burchak esa uch yuz oltmish gradus.`,
          board: [
            { type: 'write', text: 'Eslaymiz', color: BLUE },
            { type: 'write', text: r`$1\% = \frac{1}{100} = 0{,}01$` },
            {
              type: 'write',
              text: r`$50\% = \frac{1}{2}$, $\ 25\% = \frac{1}{4}$, $\ 10\% = \frac{1}{10}$`,
            },
            { type: 'write', text: r`To'liq burchak: $360^\circ$`, color: RED },
          ],
        },
        {
          say: r`Tez savol. Sinfda o'ttiz o'quvchi, ularning qirq foizi futbolni yaxshi ko'radi. Bu nechta o'quvchi? Foizni o'nli kasrga aylantirib ko'paytiring.`,
          board: [{ type: 'write', text: r`$30$ ning $40\%$ i $= \ ?$`, color: RED }],
          check: {
            question: r`$30$ ning $40\%$ i nechaga teng?`,
            choices: ['$12$', '$70$', '$10$', '$1200$'],
            answerIndex: 0,
            explanation: r`$40\% = 0{,}4$; $\ 30\cdot 0{,}4 = 12$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Sinfdagi $30$ o'quvchidan sevimli sport turini so'radik. Javoblar ro'yxati: «futbol, shaxmat, futbol, basketbol, kurash, futbol, \dots». Uzun ro'yxatdan qaysi sport ommabop ekanini darhol ko'rish qiyin.

Natijalarni sanab chiqamiz: futbol — $12$, basketbol — $6$, shaxmat — $9$, kurash — $3$. Bu ma'lumotni \textbf{diagramma} ko'rinishida tasvirlasak, bir qarashda tushunarli bo'ladi.`,
      steps: [
        {
          say: r`Tasavvur qiling: sinfdagi o'ttiz o'quvchidan sevimli sportini so'radik. Javoblar uzun ro'yxat: futbol, shaxmat, futbol, basketbol, kurash... Qaysi sport eng ommabop? Ro'yxatdan buni ko'rish juda qiyin.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "So'rovnoma: 30 o'quvchi", color: BLUE },
            { type: 'write', text: 'futbol, shaxmat, futbol, basketbol, kurash...' },
          ],
        },
        {
          say: r`Sanab chiqdik: futbol o'n ikki, basketbol olti, shaxmat to'qqiz, kurash uch. Endi buni rasmga aylantiramiz — diagramma chizamiz. Rasm bir qarashda hammasini aytib beradi!`,
          board: [
            { type: 'write', text: 'F — 12, B — 6, Sh — 9, K — 3', color: BLUE },
            { type: 'write', text: 'Ustunli va doiraviy diagramma', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. bars (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Ustunli diagrammada} har bir toifaga bitta ustun to'g'ri keladi, ustunning balandligi miqdorni bildiradi. Miqdorni o'qish uchun \textbf{shkalaga} qaraymiz.
\end{definition}
\begin{example}
Shkala: $1$ katak $= 2$ o'quvchi. Futbol ustuni $6$ katak — $12$ o'quvchi, kurash ustuni $1{,}5$ katak — $3$ o'quvchi.
\begin{itemize}
\item eng ommabop — futbol, eng kam — kurash;
\item futbolni kurashdan $12 - 3 = 9$ o'quvchi ko'p tanlagan;
\item jami: $12 + 6 + 9 + 3 = 30$ o'quvchi.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`Mana ustunli diagramma. Har bir sportga bitta ustun: F — futbol, B — basketbol, Sh — shaxmat, K — kurash. Chapdagi shkalaga qarang: har bir katak ikki o'quvchi. Futbol ustuni oltita katak — o'n ikki o'quvchi.`,
          board: [{ type: 'newPage' }, ...sportBars()],
        },
        {
          say: r`Diagrammani o'qiymiz. Eng baland ustun — futbol, eng pasti — kurash. Futbolni kurashdan qancha ko'p o'quvchi tanlagan? O'n ikki minus uch — to'qqiz. Hamma ustunlarni qo'shsak — o'ttiz, sinfdagi barcha o'quvchilar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Eng ko'p: F (12), eng kam: K (3)", color: BLUE },
            { type: 'write', text: r`Farq: $12 - 3 = 9$` },
            { type: 'write', text: r`Jami: $12 + 6 + 9 + 3 = 30$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz o'qing. Shaxmatni basketboldan necha o'quvchi ko'p tanlagan? Diagrammadagi ikki ustunni toping.`,
          board: [],
          check: {
            question: r`Shaxmat ($9$) ni basketbol ($6$) dan necha o'quvchi ko'p tanlagan?`,
            choices: ['$3$', '$15$', '$6$', '$1{,}5$'],
            answerIndex: 0,
            explanation: r`$9 - 6 = 3$ o'quvchi.`,
          },
        },
      ],
    },
    /* 4. pie (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Doiraviy diagrammada} butun doira — barcha ma'lumot ($100\%$ yoki $360^\circ$), har bir \textbf{sektor} — uning bir qismi.
\end{definition}
\begin{rule}
$1\%$ ga $360^\circ : 100 = 3{,}6^\circ$ to'g'ri keladi, shuning uchun $p\%$ li sektorning burchagi
\[ 3{,}6\cdot p \text{ gradus}. \]
\end{rule}
\begin{example}
Sport so'rovnomasi: futbol $12 : 30 = 0{,}4 = 40\%$, sektor $3{,}6\cdot 40 = 144^\circ$; basketbol $20\%$ — $72^\circ$; shaxmat $30\%$ — $108^\circ$; kurash $10\%$ — $36^\circ$. Tekshirish: $144 + 72 + 108 + 36 = 360$.
\end{example}`,
      steps: [
        {
          say: r`Endi doiraviy diagramma. Butun doira — hamma o'ttiz o'quvchi, ya'ni yuz foiz yoki uch yuz oltmish gradus. Har bir sport doiraning bir bo'lagini — sektorni egallaydi. Avval foizlarni topamiz: futbol o'ttizdan o'n ikki, ya'ni nol butun to'rt — qirq foiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Butun doira $= 100\% = 360^\circ$`, color: BLUE },
            { type: 'write', text: r`F: $12 : 30 = 0{,}4 = 40\%$` },
            { type: 'write', text: r`B: $20\%$, Sh: $30\%$, K: $10\%$` },
          ],
        },
        {
          say: r`Bir foizga uch yuz oltmish bo'lingan yuz — uch butun o'ndan olti gradus to'g'ri keladi. Demak futbol sektori uch butun olti karra qirq — bir yuz qirq to'rt gradus. Qolganlari: yetmish ikki, bir yuz sakkiz va o'ttiz olti gradus. Mana diagramma!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`1\% \to 3{,}6^\circ, \qquad p\% \to 3{,}6\cdot p` },
            { type: 'box', color: RED },
            ...sportPie(),
          ],
        },
        {
          say: r`Yig'indini tekshiramiz: bir yuz qirq to'rt, yetmish ikki, bir yuz sakkiz va o'ttiz olti — jami uch yuz oltmish. To'g'ri! Endi siz ayting: yigirma besh foizli sektor necha gradus?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$144^\circ + 72^\circ + 108^\circ + 36^\circ = 360^\circ$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`$25\% \to \ ?^\circ$`, color: RED },
          ],
          check: {
            question: r`Doiraviy diagrammada sektor butunning $25\%$ ini tashkil etadi. Uning burchagi necha gradus?`,
            choices: [r`$90^\circ$`, r`$25^\circ$`, r`$45^\circ$`, r`$100^\circ$`],
            answerIndex: 0,
            explanation: r`$3{,}6\cdot 25 = 90^\circ$ — doiraning choragi.`,
          },
        },
      ],
    },
    /* 5. read-pie (method) */
    {
      materialLatex: r`\begin{rule}[doiraviy diagrammani o'qish]
\begin{enumerate}
\item Burchakdan foizga: $p = \text{burchak} : 3{,}6$. Masalan, $108^\circ : 3{,}6 = 30\%$.
\item Miqdorlar burchaklarga proporsional: burchak necha marta katta bo'lsa, miqdor ham shuncha marta katta.
\item Sektor butunning $\text{burchak} : 360$ qismini tashkil etadi.
\end{enumerate}
\end{rule}
\begin{example}
Shaxmat sektori $108^\circ$, unda $9$ o'quvchi. Kurash sektori $36^\circ$ — $3$ marta kichik, demak $9 : 3 = 3$ o'quvchi.
\end{example}
\begin{example}
Jami nechta o'quvchi? $108^\circ$ — doiraning $\frac{108}{360} = \frac{3}{10}$ qismi va u $9$ o'quvchi. Bitta ulush $9 : 3 = 3$, butun $3\cdot 10 = 30$ o'quvchi.
\end{example}`,
      steps: [
        {
          say: r`Endi teskari ish: diagrammadan ma'lumot o'qish. Burchak berilsa, foizni topish uchun uni uch butun oltiga bo'lamiz: bir yuz sakkiz gradus — o'ttiz foiz. Miqdorlar esa burchaklarga proporsional.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Foiz $=$ burchak $: 3{,}6$`, color: BLUE },
            { type: 'write', text: r`$108^\circ : 3{,}6 = 30\%$` },
          ],
        },
        {
          say: r`Masalan: shaxmat sektori bir yuz sakkiz gradus, unda to'qqiz o'quvchi. Kurash sektori o'ttiz olti gradus — uch marta kichik, demak uch o'quvchi. Jami-chi? Bir yuz sakkiz gradus — doiraning o'ndan uch qismi. O'ndan uch qismi to'qqiz bo'lsa, butun — o'ttiz.`,
          board: [
            { type: 'write', text: r`Sh: $108^\circ$ — 9 nafar, K: $36^\circ$ — ?`, color: BLUE },
            { type: 'write', text: r`$108 : 36 = 3$, $\ 9 : 3 = 3$ nafar` },
            {
              type: 'write',
              text: r`$\frac{108}{360} = \frac{3}{10}$, $\ 9 : 3\cdot 10 = 30$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Sinab ko'ring. Sektor burchagi yetmish ikki gradus. Bu butunning necha foizi? Uch butun oltiga bo'lishni unutmang.`,
          board: [{ type: 'write', text: r`$72^\circ \to \ ?\%$`, color: RED }],
          check: {
            question: r`Sektor burchagi $72^\circ$. U butunning necha foizini tashkil etadi?`,
            choices: [r`$20\%$`, r`$72\%$`, r`$36\%$`, r`$25\%$`],
            answerIndex: 0,
            explanation: r`$72 : 3{,}6 = 20$, ya'ni $20\%$ (doiraning beshdan biri).`,
          },
        },
      ],
    },
    /* 6. mean (define) */
    {
      materialLatex: r`\begin{definition}
Bir nechta sonning \textbf{o'rta arifmetigi} — ularning yig'indisini sonlar soniga bo'lish natijasi:
\[ \overline{x} = \frac{a_1 + a_2 + \dots + a_n}{n}. \]
\end{definition}
\begin{example}
$4{,}2$; $5$; $3{,}7$; $6{,}1$: $\ \overline{x} = (4{,}2 + 5 + 3{,}7 + 6{,}1) : 4 = 19 : 4 = 4{,}75$.
\end{example}
\begin{property}
\begin{itemize}
\item O'rta arifmetik eng kichik va eng katta son orasida yotadi.
\item Yig'indi $= n\cdot \overline{x}$: shu orqali yo'qolgan son topiladi.
\item O'rtacha tezlik $=$ umumiy yo'l $:$ umumiy vaqt.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`Endi o'rta arifmetik. Ustunli diagrammaga qaytamiz: to'rt sportga jami o'ttiz o'quvchi. Har bir sportga o'rtacha nechta to'g'ri keladi? O'ttiz bo'lingan to'rt — yetti butun o'ndan besh. Qizil chiziq — o'rtacha daraja.`,
          board: [
            { type: 'newPage' },
            ...sportBars(),
            { type: 'line', from: [-7, -0.25], to: [6, -0.25], color: RED },
            { type: 'point', at: [6.8, -0.25], label: '7,5' },
          ],
        },
        {
          say: r`Ta'rif: yig'indini sonlar soniga bo'lamiz. O'nli kasrlar bilan ham xuddi shunday: to'rt butun ikki, besh, uch butun yetti va olti butun bir — yig'indisi o'n to'qqiz, to'rtga bo'lsak — to'rt butun yetmish besh. Javob eng kichik va eng katta son orasida.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\overline{x} = \frac{a_1 + a_2 + \dots + a_n}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(4{,}2 + 5 + 3{,}7 + 6{,}1) : 4 = 19 : 4$` },
            { type: 'write', text: r`$\overline{x} = 4{,}75$`, color: GREEN },
            { type: 'write', text: r`Yig'indi $= n\cdot \overline{x}$`, color: BLUE },
          ],
        },
        {
          say: r`Endi siz hisoblang. Uch kunda ikki butun o'ndan to'rt, uch butun o'ndan olti va to'rt butun o'ndan besh kilogramm olma terildi. Kuniga o'rtacha qancha?`,
          board: [
            {
              type: 'write',
              text: r`$2{,}4$; $3{,}6$; $4{,}5$ — $\overline{x} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$2{,}4$; $3{,}6$; $4{,}5$ sonlarining o'rta arifmetigini toping.`,
            choices: [r`$3{,}5$`, r`$10{,}5$`, r`$3{,}6$`, r`$5{,}25$`],
            answerIndex: 0,
            explanation: r`Yig'indi $2{,}4 + 3{,}6 + 4{,}5 = 10{,}5$; $\ 10{,}5 : 3 = 3{,}5$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Maktabda $600$ o'quvchi bor, ularning $35\%$ i maktabga piyoda keladi. Ular nechta? Doiraviy diagrammada bu sektor burchagi qancha?
\end{example}
\begin{solution}
$600\cdot 0{,}35 = 210$ o'quvchi; burchak $3{,}6\cdot 35 = 126^\circ$.
\end{solution}
\begin{example}[yo'qolgan son]
Besh baho o'rta arifmetigi $4{,}2$. To'rttasi: $5$, $4$, $3$, $5$. Beshinchi bahoni toping.
\end{example}
\begin{solution}
Yig'indi $5\cdot 4{,}2 = 21$; ma'lumlari $5 + 4 + 3 + 5 = 17$; beshinchisi $21 - 17 = 4$.
\end{solution}
\begin{example}[o'rtacha tezlik]
Mashina $2$ soat $60$ km/soat, keyin $1$ soat $90$ km/soat tezlik bilan yurdi. O'rtacha tezligini toping.
\end{example}
\begin{solution}
Umumiy yo'l: $60\cdot 2 + 90\cdot 1 = 210$ km, umumiy vaqt $3$ soat. $v = 210 : 3 = 70$ km/soat (va $75$ emas!).
\end{solution}
\begin{example}[imtihon darajasi]
Birinchi guruhdagi $10$ o'quvchining o'rtacha bahosi $4$, ikkinchi guruhdagi $20$ o'quvchiniki $4{,}6$. Barcha $30$ o'quvchining o'rtacha bahosini toping.
\end{example}
\begin{solution}
Ballar yig'indisi: $10\cdot 4 + 20\cdot 4{,}6 = 40 + 92 = 132$. O'rtacha: $132 : 30 = 4{,}4$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: maktabda olti yuz o'quvchi, o'ttiz besh foizi piyoda keladi. Olti yuzni nol butun o'ttiz beshga ko'paytiramiz — ikki yuz o'n o'quvchi. Diagrammada bu sektor uch butun olti karra o'ttiz besh — bir yuz yigirma olti gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $600$ o'quvchi, $35\%$ piyoda`, color: BLUE },
            { type: 'write', text: r`$600\cdot 0{,}35 = 210$ o'quvchi`, color: GREEN },
            { type: 'write', text: r`Burchak: $3{,}6\cdot 35 = 126^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — yo'qolgan baho. Beshta bahoning o'rtachasi to'rt butun ikki, demak yig'indisi besh karra to'rt butun ikki — yigirma bir. Ma'lum to'rttasining yig'indisi o'n yetti. Beshinchi baho: yigirma bir minus o'n yetti — to'rt.`,
          board: [
            { type: 'write', text: r`2) $\overline{x} = 4{,}2$; $\ 5, 4, 3, 5, ?$`, color: BLUE },
            { type: 'write', text: r`$5\cdot 4{,}2 = 21$; $\ 5 + 4 + 3 + 5 = 17$` },
            { type: 'write', text: r`$21 - 17 = 4$`, color: GREEN },
          ],
          check: {
            question: r`To'rtta sonning o'rta arifmetigi $2{,}5$. Uchtasi: $2$, $3$, $1{,}5$. To'rtinchisini toping.`,
            choices: [r`$3{,}5$`, r`$2{,}5$`, r`$10$`, r`$6{,}5$`],
            answerIndex: 0,
            explanation: r`Yig'indi $4\cdot 2{,}5 = 10$; $\ 10 - (2 + 3 + 1{,}5) = 10 - 6{,}5 = 3{,}5$.`,
          },
        },
        {
          say: r`Uchinchisi — o'rtacha tezlik. Mashina ikki soat oltmish, bir soat to'qson tezlikda yurdi. Tezliklarning o'rtachasini olish xato! Umumiy yo'lni topamiz: bir yuz yigirma qo'shuv to'qson — ikki yuz o'n, vaqt uch soat. O'rtacha tezlik yetmish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 2 soat · 60 km/soat, 1 soat · 90 km/soat', color: BLUE },
            { type: 'write', text: r`Yo'l: $120 + 90 = 210$ km, vaqt: $3$ soat` },
            { type: 'write', text: r`$v = 210 : 3 = 70$ km/soat`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasi: ikki guruh. O'nta o'quvchining o'rtachasi to'rt, yigirmatasiniki to'rt butun olti. To'rt va to'rt butun oltining o'rtasi — to'rt butun uch, deb shoshilmang! Guruhlar har xil kattalikda.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $10$ ta: $\overline{x} = 4$; $\ 20$ ta: $\overline{x} = 4{,}6$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`To'g'ri yo'l: avval ballar yig'indisini topamiz. O'n karra to'rt — qirq, yigirma karra to'rt butun olti — to'qson ikki, jami bir yuz o'ttiz ikki. O'ttiz o'quvchiga bo'lamiz: to'rt butun o'ndan to'rt.`,
          board: [
            { type: 'write', text: r`$10\cdot 4 + 20\cdot 4{,}6 = 40 + 92 = 132$` },
            { type: 'write', text: r`$132 : 30 = 4{,}4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$3$ o'quvchining o'rtacha bahosi $5$, boshqa $1$ o'quvchiniki $3$. To'rttasining o'rtacha bahosi?`,
            choices: [r`$4{,}5$`, r`$4$`, r`$8$`, r`$4{,}25$`],
            answerIndex: 0,
            explanation: r`Yig'indi $3\cdot 5 + 3 = 18$; $\ 18 : 4 = 4{,}5$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Foizni sektor burchagi deb olish: $25\%$ — $25^\circ$ \emph{emas}, $3{,}6\cdot 25 = 90^\circ$.
\end{remark}
\begin{remark}[2-xato]
O'rtachalarning o'rtachasini olish: $(60 + 90) : 2 = 75$ km/soat — \emph{noto'g'ri}, chunki vaqtlar har xil. To'g'risi: umumiy yo'l $:$ umumiy vaqt $= 70$ km/soat.
\end{remark}
\begin{remark}[3-xato]
Nolni hisobga olmaslik: $5$, $0$, $4$ ning o'rtachasi $9 : 2$ emas, $9 : 3 = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: foizni gradus deb chizish. Yigirma besh foiz — doiraning choragi, ya'ni to'qson gradus, yigirma besh gradus esa juda kichik bo'lak. Doim uch butun oltiga ko'paytiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$25\% = 25^\circ$ ✗`, color: RED },
            { type: 'write', text: r`$25\% = 3{,}6\cdot 25 = 90^\circ$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: o'rtachalarning o'rtachasini olish. Oltmish va to'qsonning o'rtasi yetmish besh, lekin mashina oltmish tezlikda ko'proq vaqt yurgan — javob yetmish. Uchinchisi: nolni tashlab ketish. Nol ham son, uni sanash kerak.`,
          board: [
            { type: 'write', text: r`$(60 + 90) : 2 = 75$ ✗ $\quad 210 : 3 = 70$ ✓`, color: RED },
            { type: 'write', text: r`$5, 0, 4$: $\ 9 : 2$ ✗ $\quad 9 : 3 = 3$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Doiraviy diagrammada sektor o'n foizni tashkil qiladi. U necha gradus bo'lishi kerak?`,
          board: [],
          check: {
            question: r`$10\%$ li sektorning burchagi necha gradus?`,
            choices: [r`$36^\circ$`, r`$10^\circ$`, r`$3{,}6^\circ$`, r`$100^\circ$`],
            answerIndex: 0,
            explanation: r`$3{,}6\cdot 10 = 36^\circ$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ustunli diagrammada ustun balandligi — miqdor, uni shkaladan o'qiymiz.
\item Doiraviy diagrammada butun doira $100\% = 360^\circ$; $p\%$ li sektor $3{,}6\cdot p$ gradus; miqdorlar burchaklarga proporsional.
\item O'rta arifmetik: $\overline{x} = (a_1 + \dots + a_n) : n$; yig'indi $= n\cdot \overline{x}$.
\item O'rtacha tezlik $=$ umumiy yo'l $:$ umumiy vaqt; guruhlar o'rtachasi — umumiy yig'indi orqali.
\end{itemize}
\textbf{Keyingi mavzular:} nisbat va proporsiya, foizga doir masalalar, mediana va moda (6-sinf).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ustunli diagrammada balandlik miqdorni ko'rsatadi. Doiraviy diagrammada butun doira yuz foiz yoki uch yuz oltmish gradus, bir foizga uch butun olti gradus to'g'ri keladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$100\% = 360^\circ$, $\ p\% \to 3{,}6\cdot p$ gradus` },
            { type: 'formula', latex: r`\overline{x} = \frac{a_1 + \dots + a_n}{n}` },
          ],
        },
        {
          say: r`O'rta arifmetik — yig'indi bo'lingan sonlar soni; yig'indi esa o'rtacha karra soni. O'rtacha tezlikda umumiy yo'lni umumiy vaqtga bo'lamiz. Endi uy vazifasini bajaring — omad!`,
          board: [
            { type: 'write', text: r`$v_{\text{o'rt}} =$ umumiy yo'l $:$ umumiy vaqt` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
