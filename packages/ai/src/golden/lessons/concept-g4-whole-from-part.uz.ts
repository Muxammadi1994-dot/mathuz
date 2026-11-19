import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/**
 * A strip from -6 to 6 (bottom at y, height 1.2) cut into n equal parts; the first `taken` parts are crossed in
 * green; `each` (if given) is written under every part, `brace` (if given) is written above the taken parts.
 */
const strip = (y: number, n: number, taken: number, each?: string, brace?: string): A[] => {
  const w = 12 / n;
  return [
    rect(-6, y, 6, y + 1.2),
    ...range(1, n).map(
      (k): A => ({ type: 'line', from: [-6 + w * k, y], to: [-6 + w * k, y + 1.2] }),
    ),
    ...range(0, taken).flatMap((k): A[] => [
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 0.1],
        to: [-6 + w * (k + 1) - 0.1, y + 1.1],
        color: GREEN,
      },
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 1.1],
        to: [-6 + w * (k + 1) - 0.1, y + 0.1],
        color: GREEN,
      },
    ]),
    ...(each
      ? range(0, n).map(
          (k): A => ({ type: 'point', at: [-6 + w * (k + 0.5) - 0.4, y - 1.2], label: each }),
        )
      : []),
    ...(brace
      ? [
          { type: 'line', from: [-6, y + 1.6], to: [-6 + w * taken, y + 1.6], color: RED } as A,
          { type: 'point', at: [-6 + (w * taken) / 2 - 0.5, y + 1.9], label: brace } as A,
        ]
      : []),
  ];
};

/** 4-sinf. Tushuncha darsi: bo'lagiga ko'ra butunni topish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s4',
  conceptId: 'g4-whole-from-part',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Bo‘lagiga ko‘ra butunni topish',
    objectives: [
      'Butunning bir ulushi ma’lum bo‘lsa, butunni ko‘paytirish bilan topa oladi',
      "Butunning m/n qismi ma'lum bo'lsa: avval suratga bo'ladi, keyin maxrajga ko'paytiradi",
      "«Sonning qismini topish» va «qismiga ko'ra butunni topish» masalalarini farqlaydi",
      'Javobni tekshiradi: topilgan butunning m/n qismi berilgan songa teng bo‘lishi kerak',
    ],
    prerequisites: ['Sonning ulushini topish: a : n · m', 'Kasr: surat va maxraj'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: sonning qismini topish',
        goal: 'a ning m/n qismi = a : n · m qoidasini yangilash',
        keyPoints: ['20 ning 3/4 qismi = 20 : 4 · 3 = 15'],
        exampleIdeas: ['30 ning 2/3 qismi — 20'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kitob necha betli?',
        goal: 'Teskari masala — qism ma’lum, butun noma’lum',
        keyPoints: ['Kitobning 1/4 qismi — 30 bet', 'Butun kitob?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Bitta bo‘lakdan butunga',
        goal: 'Bir bo‘lakni topib, butunni yig‘ishni kashf qilish',
        keyPoints: ['1/4 = 30 → 4 · 30 = 120', '3/4 = 18 → bir bo‘lak 6 → 24'],
        exampleIdeas: ['1/6 qismi 7 → 42'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Qoida va uning sababi',
        goal: 'Butun = b : m · n',
        keyPoints: [
          'Suratga bo‘lamiz — bitta bo‘lak',
          'Maxrajga ko‘paytiramiz — butun',
          'Tekshiruv',
        ],
        exampleIdeas: ['2/5 qismi 16 → 40'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qaysi masala?',
        goal: 'Ikki turdagi masalani farqlash va to‘g‘ri amalni tanlash',
        keyPoints: [
          'Butun ma’lum → qism: a : n · m',
          'Qism ma’lum → butun: b : m · n',
          'Butun qismdan katta',
        ],
        exampleIdeas: ['Sinfning 3/4 qismi 18 nafar → 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Lenta → yo‘l → dars vaqti → bog‘ → ikki bosqichli pul masalasi',
        keyPoints: [
          '1/5 qismi 3 sm',
          '1/3 qismi 12 km',
          '5/9 qismi 25 min',
          '3/7 qismi 21',
          '2/5 qismi 8 000 so‘m',
        ],
        exampleIdeas: ['15 sm', '36 km', '45 min', '49', '12 000 so‘m'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ikki qoidani adashtirish, faqat maxrajga ko‘paytirish',
        keyPoints: [
          '2/3 qismi 12 → 12 : 3 · 2 = 8 ✗',
          '12 · 3 = 36 ✗',
          'Butun qismdan kichik bo‘lmaydi',
        ],
        exampleIdeas: ['Qaysi yechim to‘g‘ri?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['Qism → butun: b : m · n', 'Butun → qism: a : n · m'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sonning kasrini topish: \emph{maxrajga bo'lamiz, suratga ko'paytiramiz}. Masalan, $20$ ning $\frac{3}{4}$ qismi: $20 : 4 \cdot 3 = 5 \cdot 3 = 15$.`,
      steps: [
        {
          say: r`Salom, do'stim! O'tgan darsda sonning qismini topdik. Yigirmaning to'rtdan uch qismi qancha? Maxrajga bo'lamiz: yigirma bo'lingan to'rt — besh, bu bitta bo'lak. Suratga ko'paytiramiz: besh karra uch — o'n besh.`,
          board: [
            {
              type: 'write',
              text: r`$20$ ning $\frac{3}{4}$ qismi $= 20 : 4 \cdot 3 = 15$`,
              color: BLUE,
            },
            ...strip(-2, 4, 3, '5', '15'),
          ],
        },
        {
          say: r`Rasmga qarang. Butun tasma — yigirma. U to'rtta teng bo'lakka bo'lingan, har birida besh. Uchta bo'lak — o'n besh. Bugun teskarisini o'rganamiz: bo'lak ma'lum bo'lsa, butunni qanday topamiz?`,
          board: [
            { type: 'write', text: 'Butun → qism: bo‘l, keyin ko‘paytir', color: GREEN },
            { type: 'write', text: 'Qism → butun: ?', color: RED },
          ],
        },
        {
          say: r`Qani, eslaylik: o'ttizning uchdan ikki qismi qancha?`,
          board: [{ type: 'write', text: r`$30$ ning $\frac{2}{3}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$30$ ning $\frac{2}{3}$ qismi:`,
            choices: ['$20$', '$45$', '$10$', '$60$'],
            answerIndex: 0,
            explanation: r`$30 : 3 = 10$, $\ 10 \cdot 2 = 20$. ($45 = 30 : 2 \cdot 3$ — surat va maxraj almashgan; $10$ — bitta bo'lak; $60 = 30 \cdot 2$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Sardor kitobining $\frac{1}{4}$ qismini o'qidi — bu $30$ bet. Kitob necha betli?
\end{example}
Bu yerda butun noma'lum, uning qismi ma'lum. Bunday masala — \textbf{bo'lagiga ko'ra butunni topish}.`,
      steps: [
        {
          say: r`Sardor kitob o'qiyapti. U aytadi: «Men kitobning to'rtdan bir qismini o'qidim — bu o'ttiz bet». Kitob necha betli? Bu safar butun kitob noma'lum, lekin uning bir qismi ma'lum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Kitobning $\frac{1}{4}$ qismi $= 30$ bet`, color: BLUE },
            { type: 'write', text: 'Butun kitob = ?', color: RED },
            ...strip(-2, 4, 1, undefined, '30'),
          ],
        },
        {
          say: r`Hayotda bunday savollar ko'p: yo'lning uchdan biri o'n ikki kilometr bo'lsa, butun yo'l qancha? Pulning beshdan ikki qismi sakkiz ming so'm bo'lsa, butun pul qancha? Bugun bularni yechishni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Qism ma’lum → butunni topamiz', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Kitobning $\frac{1}{4}$ qismi $30$ bet. Butun kitob — shunday $4$ ta bo'lak: $30 \cdot 4 = 120$ bet.

Agar $\frac{3}{4}$ qismi $18$ ga teng bo'lsa: $3$ ta bo'lak — $18$, bitta bo'lak — $18 : 3 = 6$, butun — $6 \cdot 4 = 24$.`,
      steps: [
        {
          say: r`Rasmga qaraymiz. Kitob to'rtta teng bo'lakka bo'lingan, bitta bo'lak — o'ttiz bet. Butun kitob — to'rtta shunday bo'lak. O'ttiz karra to'rt — bir yuz yigirma bet. Bir bo'lak ma'lum bo'lsa, butunni ko'paytirib topamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{4}$ qismi $30$: $\ 30 \cdot 4 = 120$ bet`,
              color: GREEN,
            },
            ...strip(-1, 4, 1, '30'),
          ],
        },
        {
          say: r`Endi qiyinroq: butunning to'rtdan uch qismi o'n sakkiz. Uchta bo'lak — o'n sakkiz, demak bitta bo'lak — o'n sakkiz bo'lingan uch, olti. Butun — to'rtta bo'lak: olti karra to'rt — yigirma to'rt. Ikki qadam: avval bitta bo'lak, keyin butun.`,
          board: [
            { type: 'write', text: r`$\frac{3}{4}$ qismi $18$: $\ 18 : 3 = 6$ — bitta bo'lak` },
            { type: 'write', text: r`Butun: $6 \cdot 4 = 24$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...strip(-3, 4, 3, '6', '18'),
          ],
        },
        {
          say: r`Endi siz. Sonning oltidan bir qismi yettiga teng. Butun son qancha?`,
          board: [{ type: 'write', text: r`$\frac{1}{6}$ qismi $= 7$, butun $= \ ?$`, color: RED }],
          check: {
            question: 'Butun son:',
            choices: ['$42$', '$13$', '$35$', '$7$'],
            answerIndex: 0,
            explanation: r`Bitta bo'lak — $7$, butun — $6$ ta bo'lak: $7 \cdot 6 = 42$. ($13 = 7 + 6$; $\ 35 = 7 \cdot 5$ — bitta bo'lak yetishmaydi; $7$ — bu faqat qism.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
Sonning $\frac{m}{n}$ qismi $b$ ga teng bo'lsa, sonni topish uchun $b$ ni kasrning \textbf{suratiga bo'lamiz} va natijani \textbf{maxrajiga ko'paytiramiz}:
\[\text{butun} = b : m \cdot n.\]
\end{rule}
\textbf{Nega?} $m$ ta bo'lak — $b$, demak bitta bo'lak — $b : m$. Butun — $n$ ta bo'lak: $b : m \cdot n$.

\textbf{Tekshiruv:} topilgan sonning $\frac{m}{n}$ qismi $b$ ga teng bo'lishi kerak. Masalan, $\frac{2}{5}$ qismi $16$ bo'lsa: $16 : 2 \cdot 5 = 40$; tekshiruv: $40 : 5 \cdot 2 = 16$ ✓.`,
      steps: [
        {
          say: r`Endi qoidani aytamiz. Sonning qismi ma'lum bo'lsa, sonni topish uchun qismni suratga bo'lamiz va maxrajga ko'paytiramiz. Nega? Surat — nechta bo'lak berilganini aytadi: bo'lsak, bitta bo'lak chiqadi. Maxraj — butunda nechta bo'lak borligini aytadi: ko'paytirsak, butun chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{butun} = b : m \cdot n` },
            { type: 'box', color: RED },
            { type: 'write', text: "Suratga bo'l → maxrajga ko'paytir", color: BLUE },
          ],
        },
        {
          say: r`Qarang, bu o'tgan darsdagi qoidaning teskarisi. Qismni topishda maxrajga bo'lardik, suratga ko'paytirardik. Butunni topishda esa — suratga bo'lamiz, maxrajga ko'paytiramiz. Rollar almashdi!`,
          board: [
            { type: 'write', text: r`Butun → qism: $a : n \cdot m$`, color: BLUE },
            { type: 'write', text: r`Qism → butun: $b : m \cdot n$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Javobni tekshirish oson: topilgan butunning qismini hisoblaymiz. Masalan, beshdan ikki qismi o'n olti bo'lsa, butun — o'n olti bo'lingan ikki, karra besh — qirq. Tekshiramiz: qirqning beshdan ikki qismi — qirq bo'lingan besh, karra ikki — o'n olti. To'g'ri!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{2}{5}$ qismi $16$: $\ 16 : 2 \cdot 5 = 40$`,
              color: GREEN,
            },
            { type: 'write', text: r`Tekshiruv: $40 : 5 \cdot 2 = 16$ ✓`, color: GREEN },
            ...strip(-3, 5, 2, '8', '16'),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Sonning beshdan ikki qismi o'n oltiga teng. Butun son qancha? Qoidani qo'llang.`,
          board: [
            { type: 'write', text: r`$\frac{2}{5}$ qismi $= 16$, butun $= \ ?$`, color: RED },
          ],
          check: {
            question: 'Butun son:',
            choices: ['$40$', '$8$', '$80$', '$160$'],
            answerIndex: 0,
            explanation: r`$16 : 2 = 8$ — bitta bo'lak, $8 \cdot 5 = 40$. ($8$ — bu bitta bo'lak; $80 = 16 \cdot 5$ — suratga bo'linmagan; $160 = 16 \cdot 2 \cdot 5$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Qaysi masala?} Masalani o'qib, o'zimizdan so'raymiz: \emph{butun ma'lummi yoki qism?}
\begin{itemize}
\item «$24$ ta o'quvchining $\frac{3}{4}$ qismi» — butun ma'lum, qismni topamiz: $24 : 4 \cdot 3 = 18$.
\item «O'quvchilarning $\frac{3}{4}$ qismi — $18$ nafar» — qism ma'lum, butunni topamiz: $18 : 3 \cdot 4 = 24$.
\end{itemize}
\textbf{Tekshiruv:} butun har doim qismdan katta.`,
      steps: [
        {
          say: r`Eng muhimi — masala turini aniqlash. Ikkita jumlaga qarang. Birinchisi: yigirma to'rtta o'quvchining to'rtdan uch qismi. Bu yerda butun ma'lum — qismni topamiz: o'n sakkiz. Ikkinchisi: o'quvchilarning to'rtdan uch qismi — o'n sakkiz nafar. Bu yerda qism ma'lum — butunni topamiz: yigirma to'rt.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`«$24$ ning $\frac{3}{4}$ qismi» → $24 : 4 \cdot 3 = 18$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`«$\frac{3}{4}$ qismi $18$» → $18 : 3 \cdot 4 = 24$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Yordamchi savol: «Butun ma'lummi yoki qism?» So'z ham yordam beradi: «sonning qismi» — butun ma'lum. «Qismi falon songa teng» — qism ma'lum. Va oxirida tekshiruv: butun har doim qismdan katta bo'lishi kerak.`,
          board: [
            { type: 'write', text: 'Butun ma’lum → qismni top', color: BLUE },
            { type: 'write', text: 'Qism ma’lum → butunni top', color: GREEN },
            { type: 'write', text: 'Butun > qism ✓', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz. Sinfdagi o'quvchilarning to'rtdan uch qismi — o'n sakkiz nafar. Sinfda nechta o'quvchi bor?`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4}$ qismi $= 18$ nafar, sinfda $= \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: 'Sinfda nechta o‘quvchi bor?',
            choices: ['$24$', '$6$', '$72$', '$54$'],
            answerIndex: 0,
            explanation: r`$18 : 3 = 6$, $\ 6 \cdot 4 = 24$; tekshiruv: $24 : 4 \cdot 3 = 18$ ✓. ($6$ — bitta bo'lak; $72 = 18 \cdot 4$; $54 = 18 \cdot 3$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Lentaning $\frac{1}{5}$ qismi $3$ sm. Butun lenta necha santimetr?
\end{example}
\begin{solution}
$3 \cdot 5 = 15$ sm.
\end{solution}
\begin{example}
Yo'lning $\frac{1}{3}$ qismi $12$ km. Butun yo'l necha kilometr?
\end{example}
\begin{solution}
$12 \cdot 3 = 36$ km.
\end{solution}
\begin{example}
Darsning $\frac{5}{9}$ qismi o'tdi — bu $25$ minut. Dars necha minut davom etadi?
\end{example}
\begin{solution}
$25 : 5 \cdot 9 = 5 \cdot 9 = 45$ min.
\end{solution}
\begin{example}
Bog'dagi daraxtlarning $\frac{3}{7}$ qismi — $21$ tup olma. Bog'da jami nechta daraxt bor?
\end{example}
\begin{solution}
$21 : 3 \cdot 7 = 7 \cdot 7 = 49$ ta.
\end{solution}
\begin{example}
Ali pulining $\frac{2}{5}$ qismiga kitob sotib oldi. Kitob $8\,000$ so'm turadi. Alida qancha pul qoldi?
\end{example}
\begin{solution}
Butun pul: $8\,000 : 2 \cdot 5 = 20\,000$ so'm; qoldi: $20\,000 - 8\,000 = 12\,000$ so'm.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: lentaning beshdan bir qismi uch santimetr. Butun lenta — beshta shunday bo'lak: uch karra besh — o'n besh santimetr. Tekshiramiz: o'n beshning beshdan biri — uch. To'g'ri!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{1}{5}$ qismi $3$ sm: $\ 3 \cdot 5 = 15$ sm`,
              color: GREEN,
            },
            ...strip(-2, 5, 1, '3'),
          ],
        },
        {
          say: r`Ikkinchisi: yo'lning uchdan bir qismi o'n ikki kilometr. Butun yo'l necha kilometr?`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{1}{3}$ qismi $12$ km, butun yo'l $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Butun yo‘l:',
            choices: ['$36$ km', '$4$ km', '$15$ km', '$24$ km'],
            answerIndex: 0,
            explanation: r`$12 \cdot 3 = 36$ km. ($4 = 12 : 3$ — bu qismni topish qoidasi; $15 = 12 + 3$; $24 = 12 \cdot 2$ — faqat ikki bo'lak.)`,
          },
        },
        {
          say: r`Uchinchisi: darsning to'qqizdan besh qismi o'tdi — bu yigirma besh minut. Dars necha minut davom etadi? Avval bitta bo'lakni toping.`,
          board: [
            { type: 'write', text: r`3) $\frac{5}{9}$ qismi $25$ min, dars $= \ ?$`, color: BLUE },
          ],
          check: {
            question: 'Dars necha minut?',
            choices: ['$45$ min', '$125$ min', '$225$ min', '$5$ min'],
            answerIndex: 0,
            explanation: r`$25 : 5 = 5$ min — bitta bo'lak; $5 \cdot 9 = 45$ min. ($125 = 25 \cdot 5$; $\ 225 = 25 \cdot 9$ — suratga bo'linmagan; $5$ min — bitta bo'lak.)`,
          },
        },
        {
          say: r`To'rtinchisi: bog'dagi daraxtlarning yettidan uch qismi — yigirma bir tup olma. Bog'da jami nechta daraxt bor? Bu qaysi turdagi masala ekanini o'ylang.`,
          board: [
            {
              type: 'write',
              text: r`4) $\frac{3}{7}$ qismi $= 21$ tup, jami $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Bog‘da jami nechta daraxt bor?',
            choices: ['$49$', '$9$', '$147$', '$7$'],
            answerIndex: 0,
            explanation: r`Qism ma'lum, butunni topamiz: $21 : 3 = 7$, $\ 7 \cdot 7 = 49$. ($9 = 21 : 7 \cdot 3$ — qismni topish qoidasi qo'llangan, javob $21$ dan kichik — xato; $147 = 21 \cdot 7$; $7$ — bitta bo'lak.)`,
          },
        },
        {
          say: r`Beshinchisi — ikki bosqichli. Ali pulining beshdan ikki qismiga kitob sotib oldi. Kitob sakkiz ming so'm turadi. Alida qancha pul qoldi? Avval butun pulni toping, keyin ayiring.`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{2}{5}$ qismi $8\,000$ so'm; qoldi $= \ ?$`,
              color: BLUE,
            },
            ...strip(-2, 5, 2, '?', '8 000'),
          ],
          check: {
            question: 'Alida qancha pul qoldi?',
            choices: [r`$12\,000$ so'm`, r`$20\,000$ so'm`, r`$3\,200$ so'm`, r`$4\,000$ so'm`],
            answerIndex: 0,
            explanation: r`Bitta bo'lak: $8\,000 : 2 = 4\,000$; butun: $4\,000 \cdot 5 = 20\,000$; qoldi: $20\,000 - 8\,000 = 12\,000$ so'm. ($20\,000$ — bu butun pul; $3\,200 = 8\,000 : 5 \cdot 2$; $4\,000$ — bitta bo'lak.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ikki qoidani adashtirish: «$\frac{2}{3}$ qismi $12$, butun $= 12 : 3 \cdot 2 = 8$» — \emph{noto'g'ri}: butun qismdan kichik chiqdi! To'g'risi: $12 : 2 \cdot 3 = 18$.
\end{remark}
\begin{remark}[2-xato]
Faqat maxrajga ko'paytirish: «$\frac{2}{3}$ qismi $12$, butun $= 12 \cdot 3 = 36$» — \emph{noto'g'ri}. $12$ — bu ikkita bo'lak, avval bitta bo'lakni topamiz: $12 : 2 = 6$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — qoidalarni adashtirish. Uchdan ikki qismi o'n ikki bo'lsa, ba'zilar o'n ikkini uchga bo'lib, ikkiga ko'paytiradi — sakkiz chiqadi. Butun qismdan kichik bo'lishi mumkinmi? Yo'q! To'g'risi: o'n ikki bo'lingan ikki — olti, karra uch — o'n sakkiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{2}{3}$ qismi $12$: $\ 12 : 3 \cdot 2 = 8$ ✗ ($8 < 12$!)`,
              color: RED,
            },
            { type: 'write', text: r`$12 : 2 \cdot 3 = 18$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — faqat maxrajga ko'paytirish: o'n ikki karra uch — o'ttiz olti. Lekin o'n ikki — bu bitta emas, ikkita bo'lak! Avval bitta bo'lakni topamiz. Rasm chizsangiz, xato qilmaysiz.`,
          board: [
            { type: 'write', text: r`$12 \cdot 3 = 36$ ✗ — $12$ bu ikki bo'lak`, color: RED },
            ...strip(-2, 3, 2, '6', '12'),
          ],
        },
        {
          say: r`Siz hakam bo'ling. Kitobning beshdan uch qismi o'ttiz bet. Kitob necha betli? To'rtta bola to'rt xil hisobladi. Qaysi biri to'g'ri? Tekshiruvni unutmang.`,
          board: [
            { type: 'write', text: r`$\frac{3}{5}$ qismi $30$ bet — kim to'g'ri?`, color: RED },
          ],
          check: {
            question: 'Qaysi yechim to‘g‘ri?',
            choices: [
              r`$30 : 5 \cdot 3 = 18$`,
              r`$30 \cdot 5 = 150$`,
              r`$30 : 3 \cdot 5 = 50$`,
              r`$30 + 3 + 5 = 38$`,
            ],
            answerIndex: 2,
            explanation: r`Suratga bo'lamiz, maxrajga ko'paytiramiz: $30 : 3 \cdot 5 = 50$; tekshiruv: $50 : 5 \cdot 3 = 30$ ✓. $18$ — qismni topish qoidasi, butun qismdan kichik chiqdi; $150$ — suratga bo'linmagan; $38$ — ma'nosiz qo'shish.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Butun ma'lum, qismni topamiz: $a : n \cdot m$ (maxrajga bo'l, suratga ko'paytir).
\item Qism ma'lum, butunni topamiz: $b : m \cdot n$ (suratga bo'l, maxrajga ko'paytir).
\item Tekshiruv: butun qismdan katta; topilgan butunning qismi berilgan songa teng.
\end{itemize}
\textbf{Kitob masalasining javobi:} $30 \cdot 4 = 120$ bet. \textbf{Keyingi mavzular:} kesmalar modeli bilan masala yechish; 5-sinfda — foizlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Avval so'raymiz: butun ma'lummi yoki qism? Butun ma'lum bo'lsa — maxrajga bo'lib, suratga ko'paytiramiz. Qism ma'lum bo'lsa — suratga bo'lib, maxrajga ko'paytiramiz. Va tekshiramiz: butun har doim qismdan katta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`Butun → qism: $a : n \cdot m$` },
            { type: 'write', text: r`Qism → butun: $b : m \cdot n$`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: 'Butun > qism ✓', color: RED },
          ],
        },
        {
          say: r`Uyda bir tajriba: biror kitobning necha betini o'qiganingizni va bu kitobning qanday qismi ekanini yozing, keyin kitob necha betli ekanini hisoblab, oxirgi betga qarab tekshiring. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Uyga: kitob tajribasi', color: GRAY }],
        },
      ],
    },
  ],
};
