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
/** a strip from -6 to 6 (bottom at y, height 1.2) cut into n equal parts; the first `taken` parts are crossed */
const strip = (y: number, n: number, taken = 0, label?: string): A[] => {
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
    ...(label ? [{ type: 'point', at: [6.3, y + 0.4], label } as A] : []),
  ];
};
/** `groups` boxes side by side, each with `per` small circles; the first `taken` boxes are drawn in green */
const groups = (g: number, per: number, taken: number, y = -3): A[] => {
  const w = 14 / g;
  return range(0, g).flatMap((k): A[] => [
    rect(-7 + w * k + 0.15, y, -7 + w * (k + 1) - 0.15, y + 2.2),
    ...range(0, per).map(
      (j): A => ({
        type: 'circle',
        center: [-7 + w * k + w / 2 + (j % 2 === 0 ? -0.5 : 0.5), y + 0.6 + 1 * Math.floor(j / 2)],
        r: 0.3,
      }),
    ),
    ...(k < taken
      ? [
          {
            type: 'line',
            from: [-7 + w * k + 0.3, y - 0.3],
            to: [-7 + w * (k + 1) - 0.3, y - 0.3],
            color: GREEN,
          } as A,
        ]
      : []),
  ]);
};

/** 4-sinf. Tushuncha darsi: sonning ulushini (kasrini) topish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  conceptId: 'g4-fraction-of',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Sonning ulushini topish',
    objectives: [
      'Sonning bir ulushini (1/n qismini) bo‘lish bilan topa oladi',
      "Sonning m/n qismini topadi: avval maxrajga bo'ladi, keyin suratga ko'paytiradi",
      'Qoidaning sababini bo‘laklar modeli bilan tushuntira oladi',
      'Kattaliklarning qismini topadi: soat → minut, metr → santimetr, kilogramm → gramm',
      'Qolgan qismni topish masalalarini yecha oladi',
    ],
    prerequisites: [
      'Ulush va kasr: surat, maxraj',
      'Ko‘paytirish va bo‘lish',
      'O‘lchov birliklari',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: ulush va kasr',
        goal: 'Ulush, surat va maxrajni yangilash',
        keyPoints: ['1/4 — 4 teng bo‘lakdan biri', '3/4 — 4 bo‘lakdan uchtasi'],
        exampleIdeas: ['20 ning yarmi — 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kitobning qancha qismi o‘qildi?',
        goal: 'Sonning kasrini topish hayotiy masalalarda kerakligini ko‘rsatish',
        keyPoints: ['120 betli kitobning 2/5 qismi', 'Yo‘lning 3/4 qismi'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Konfetlarni guruhlarga bo‘lamiz',
        goal: 'Avval bitta ulushni, keyin bir nechtasini topishni kashf qilish',
        keyPoints: ['12 ning 1/4 qismi: 12 : 4 = 3', '12 ning 3/4 qismi: 3 · 3 = 9'],
        exampleIdeas: ['18 ning 1/3 qismi — 6'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Qoida va uning sababi',
        goal: 'a ning m/n qismi = a : n · m',
        keyPoints: ['Maxrajga bo‘lamiz — bitta bo‘lak', 'Suratga ko‘paytiramiz — m ta bo‘lak'],
        exampleIdeas: ['35 ning 2/5 qismi — 14'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Kattaliklar va qolgan qism',
        goal: 'Birlikning qismini topish va «qancha qoldi?» masalasi',
        keyPoints: ['3/4 soat = 45 min', '2/5 m = 40 sm', '120 dan 2/5 o‘qildi → 72 qoldi'],
        exampleIdeas: ['1/4 soat = 15 min'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Sinf → kitob → metr → qolgan yo'l → taqqoslash",
        keyPoints: [
          '24 ning 3/8 qismi',
          '120 ning 2/5 qismi',
          '3/4 m',
          '40 km, 3/8 qismi, qolgani',
          '27 ning 1/3 va 20 ning 2/5',
        ],
        exampleIdeas: ['9', '48', '75 sm', '25 km', '9 > 8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Maxrajga ko'paytirish, surat va maxrajni almashtirish, qolgan o'rniga topilgan qismni yozish",
        keyPoints: ['12 ning 1/4 qismi = 48 ✗', '35 : 2 · 5 ✗', 'Savolni oxirigacha o‘qi'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['a : n · m', 'Qism butundan katta bo‘lmaydi'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Butunni $4$ ta teng bo'lakka bo'lsak, har bir bo'lak — butunning \textbf{to'rtdan biri}: $\frac{1}{4}$. Uchta shunday bo'lak — $\frac{3}{4}$. Kasrda pastdagi son — \textbf{maxraj} (butun nechta teng bo'lakka bo'lingan), tepadagi son — \textbf{surat} (nechta bo'lak olingan).`,
      steps: [
        {
          say: r`Salom, do'stim! Avval kasrni eslaylik. Tasmani to'rtta teng bo'lakka bo'lamiz. Bitta bo'lak — to'rtdan bir. Uchta bo'lak — to'rtdan uch. Pastdagi son — maxraj: butun nechta teng bo'lakka bo'linganini aytadi. Tepadagi son — surat: nechta bo'lak olinganini aytadi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4}$: maxraj $4$ — bo'laklar, surat $3$ — olingani`,
              color: BLUE,
            },
            ...strip(-2, 4, 3, '3/4'),
          ],
        },
        {
          say: r`Yana bir eslatma: yarim — bu ikkidan bir. Yigirmaning yarmi — o'n, chunki yigirmani ikkita teng qismga bo'lsak, har birida o'n bo'ladi. Bo'laklar har doim teng bo'lishi shart.`,
          board: [
            { type: 'write', text: r`$20$ ning $\frac{1}{2}$ qismi: $20 : 2 = 10$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...strip(-2, 2, 1),
          ],
        },
        {
          say: r`Qani, eslaylik: o'ttiz oltining yarmi qancha?`,
          board: [{ type: 'write', text: r`$36$ ning yarmi $= \ ?$`, color: RED }],
          check: {
            question: r`$36$ ning yarmi:`,
            choices: ['$18$', '$72$', '$38$', '$34$'],
            answerIndex: 0,
            explanation: r`$36 : 2 = 18$. ($72 = 36 \cdot 2$ — ikki marta ko'p; $38$ va $34$ — ikki qo'shilgan va ayirilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kitob $120$ betdan iborat. Laylo kitobning $\frac{2}{5}$ qismini o'qidi. U necha bet o'qidi?
\end{example}
Bunday masalalar hayotda ko'p: yo'lning qismi, pulning qismi, sinf o'quvchilarining qismi. Sonning kasrini topish qoidasini o'rganamiz.`,
      steps: [
        {
          say: r`Laylo bir yuz yigirma betli kitob o'qiyapti. Oyisi so'radi: «Qancha o'qiding?» Laylo: «Beshdan ikki qismini!» Xo'sh, bu necha bet? Bunday savollar har kuni uchraydi: yo'lning to'rtdan uch qismi, sinfning uchdan biri, pulning yarmi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Kitob: $120$ bet, o'qildi: $\frac{2}{5}$ qismi`, color: BLUE },
            { type: 'write', text: 'Necha bet?', color: RED },
            ...strip(-3, 5, 2, '120'),
          ],
        },
        {
          say: r`Rasmga qarang: kitobni beshta teng bo'lakka bo'ldik, ikkitasi o'qilgan. Agar bitta bo'lakda necha bet borligini bilsak, masala yechiladi. Bugun buni har qanday son uchun qilishni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Bitta bo‘lakda necha bet?', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$12$ ta konfetni $4$ ta teng guruhga bo'lamiz: har bir guruhda $12 : 4 = 3$ ta. Bu — $12$ ning $\frac{1}{4}$ qismi.

$12$ ning $\frac{3}{4}$ qismi — shunday $3$ ta guruh: $3 \cdot 3 = 9$ ta konfet.`,
      steps: [
        {
          say: r`O'n ikkita konfetni olamiz. Ularning to'rtdan bir qismi qancha? Konfetlarni to'rtta teng guruhga bo'lamiz — har bir guruhda o'n ikki bo'lingan to'rt, ya'ni uchtadan. Demak, o'n ikkining to'rtdan biri — uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12$ ning $\frac{1}{4}$ qismi: $12 : 4 = 3$`, color: BLUE },
            ...groups(4, 3, 1),
          ],
        },
        {
          say: r`Endi o'n ikkining to'rtdan uch qismi-chi? Bu — uchta shunday guruh. Har birida uchtadan: uch karra uch — to'qqiz konfet. Ko'rdingizmi, ikki qadam: avval bitta bo'lakni topdik, keyin kerakli bo'laklar sonini oldik.`,
          board: [
            {
              type: 'write',
              text: r`$12$ ning $\frac{3}{4}$ qismi: $3 \cdot 3 = 9$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            ...groups(4, 3, 3),
          ],
        },
        {
          say: r`Endi siz. O'n sakkizta qalamning uchdan bir qismi nechta qalam bo'ladi?`,
          board: [{ type: 'write', text: r`$18$ ning $\frac{1}{3}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$18$ ning $\frac{1}{3}$ qismi:`,
            choices: ['$6$', '$54$', '$15$', '$21$'],
            answerIndex: 0,
            explanation: r`$18 : 3 = 6$. ($54 = 18 \cdot 3$ — ko'paytirilgan, qism butundan katta bo'lib qoldi; $15$ va $21$ — uch ayirilgan va qo'shilgan.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
Sonning kasrini topish uchun sonni kasrning \textbf{maxrajiga bo'lamiz} va natijani \textbf{suratiga ko'paytiramiz}:
\[a \text{ ning } \frac{m}{n} \text{ qismi} = a : n \cdot m.\]
\end{rule}
\textbf{Nega?} $\frac{m}{n}$ — butunni $n$ ta teng bo'lakka bo'lib, $m$ tasini olish. Bitta bo'lak — $a : n$, $\ m$ ta bo'lak — $a : n \cdot m$.

Masalan, $35$ ning $\frac{2}{5}$ qismi: $35 : 5 \cdot 2 = 7 \cdot 2 = 14$.`,
      steps: [
        {
          say: r`Endi qoidani aytamiz. Sonning kasrini topish uchun sonni maxrajga bo'lamiz, keyin suratga ko'paytiramiz. Nega? Maxraj — butun nechta bo'lakka bo'linganini aytadi. Bo'lsak, bitta bo'lak chiqadi. Surat — nechta bo'lak olinganini aytadi. Ko'paytirsak, shuncha bo'lak chiqadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`a \text{ ning } \frac{m}{n} \text{ qismi} = a : n \cdot m`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: "Maxrajga bo'l → suratga ko'paytir", color: BLUE },
          ],
        },
        {
          say: r`Endi kitob masalasiga qaytamiz. Bir yuz yigirma betning beshdan ikki qismi. Maxrajga bo'lamiz: bir yuz yigirma bo'lingan besh — yigirma to'rt bet, bu bitta bo'lak. Suratga ko'paytiramiz: yigirma to'rt karra ikki — qirq sakkiz bet. Laylo qirq sakkiz bet o'qibdi!`,
          board: [
            { type: 'write', text: r`$120 : 5 = 24$ bet — bitta bo'lak` },
            { type: 'write', text: r`$24 \cdot 2 = 48$ bet — ikkita bo'lak`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...strip(-3, 5, 2),
            ...range(0, 5).map(
              (k): A => ({ type: 'point', at: [-5.4 + 2.4 * k, -4.4], label: '24' }),
            ),
          ],
        },
        {
          say: r`Muhim tekshiruv: agar surat maxrajdan kichik bo'lsa, qism har doim butundan kichik bo'ladi. Qirq sakkiz bir yuz yigirmadan kichik — to'g'ri. Agar javob butundan katta chiqsa, demak qayerdadir adashgansiz.`,
          board: [{ type: 'write', text: r`$48 < 120$ ✓ — qism butundan kichik`, color: GREEN }],
        },
        {
          say: r`Tekshirib ko'raylik. O'ttiz beshning beshdan ikki qismi qancha?`,
          board: [{ type: 'write', text: r`$35$ ning $\frac{2}{5}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$35$ ning $\frac{2}{5}$ qismi:`,
            choices: ['$14$', '$7$', '$70$', '$175$'],
            answerIndex: 0,
            explanation: r`$35 : 5 = 7$, $\ 7 \cdot 2 = 14$. ($7$ — bitta bo'lak, suratga ko'paytirilmagan; $70 = 35 \cdot 2$ — maxrajga bo'linmagan; $175 = 35 \cdot 5$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Kattalikning qismi.} Avval kattalikni kichik birlikda yozamiz:
\begin{itemize}
\item $\frac{3}{4}$ soat: $\ 1$ soat $= 60$ min, $\ 60 : 4 \cdot 3 = 45$ min;
\item $\frac{2}{5}$ m: $\ 1$ m $= 100$ sm, $\ 100 : 5 \cdot 2 = 40$ sm;
\item $\frac{3}{4}$ kg: $\ 1$ kg $= 1000$ g, $\ 1000 : 4 \cdot 3 = 750$ g.
\end{itemize}
\textbf{Qolgan qism.} $120$ betli kitobning $\frac{2}{5}$ qismi o'qildi: $48$ bet. Qolgani: $120 - 48 = 72$ bet.`,
      steps: [
        {
          say: r`Endi kattaliklarning qismi. Bir soatning to'rtdan uch qismi necha minut? Bir soat — oltmish minut. Oltmish bo'lingan to'rt — o'n besh, karra uch — qirq besh minut. Bir metrning beshdan ikki qismi: yuz santimetr bo'lingan besh — yigirma, karra ikki — qirq santimetr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{4}$ soat $= 60 : 4 \cdot 3 = 45$ min`,
              color: GREEN,
            },
            { type: 'write', text: r`$\frac{2}{5}$ m $= 100 : 5 \cdot 2 = 40$ sm`, color: GREEN },
            { type: 'write', text: r`$\frac{3}{4}$ kg $= 1000 : 4 \cdot 3 = 750$ g`, color: GREEN },
            { type: 'circle', center: [0, -3], r: 2.5 },
            { type: 'line', from: [0, -3], to: [0, -1], color: BLUE },
            { type: 'line', from: [0, -3], to: [-2, -3], color: RED },
          ],
        },
        {
          say: r`Ba'zan masalada qolgan qism so'raladi. Kitobning beshdan ikki qismi o'qildi — bu qirq sakkiz bet. Necha bet qoldi? Bir yuz yigirmadan qirq sakkizni ayiramiz: yetmish ikki bet. Savolni oxirigacha diqqat bilan o'qing!`,
          board: [
            { type: 'write', text: r`O'qildi: $120 : 5 \cdot 2 = 48$ bet` },
            { type: 'write', text: r`Qoldi: $120 - 48 = 72$ bet`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Bir soatning to'rtdan bir qismi necha minut bo'ladi? Soat siferblatini eslang.`,
          board: [{ type: 'write', text: r`$\frac{1}{4}$ soat $= \ ?$ min`, color: RED }],
          check: {
            question: r`$\frac{1}{4}$ soat necha minut?`,
            choices: ['$15$ min', '$25$ min', '$240$ min', '$4$ min'],
            answerIndex: 0,
            explanation: r`$1$ soat $= 60$ min, $\ 60 : 4 = 15$ min. ($25 = 100 : 4$ — soatda $100$ min deb olingan; $240 = 60 \cdot 4$; $4$ min — maxraj.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Sinfda $24$ ta o'quvchi bor, ularning $\frac{3}{8}$ qismi — qizlar. Sinfda nechta qiz bor?
\end{example}
\begin{solution}
$24 : 8 \cdot 3 = 3 \cdot 3 = 9$ ta.
\end{solution}
\begin{example}
$120$ betli kitobning $\frac{2}{5}$ qismi o'qildi. Necha bet o'qildi?
\end{example}
\begin{solution}
$120 : 5 \cdot 2 = 48$ bet.
\end{solution}
\begin{example}
$\frac{3}{4}$ m necha santimetr?
\end{example}
\begin{solution}
$100 : 4 \cdot 3 = 75$ sm.
\end{solution}
\begin{example}
Sayyohlar $40$ km yo'lning $\frac{3}{8}$ qismini birinchi kuni bosib o'tishdi. Ularga yana necha kilometr yurish qoldi?
\end{example}
\begin{solution}
$40 : 8 \cdot 3 = 15$ km; $\ 40 - 15 = 25$ km.
\end{solution}
\begin{example}
Qaysi biri katta: $27$ ning $\frac{1}{3}$ qismimi yoki $20$ ning $\frac{2}{5}$ qismimi?
\end{example}
\begin{solution}
$27 : 3 = 9$; $\ 20 : 5 \cdot 2 = 8$. $\ 9 > 8$ — birinchisi katta.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: sinfda yigirma to'rtta o'quvchi bor, ularning sakkizdan uch qismi — qizlar. Nechta qiz bor? Maxrajga bo'lamiz: yigirma to'rt bo'lingan sakkiz — uch. Suratga ko'paytiramiz: uch karra uch — to'qqiz qiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $24 : 8 \cdot 3 = 3 \cdot 3 = 9$ ta`, color: GREEN },
            ...strip(-2, 8, 3, '24'),
          ],
        },
        {
          say: r`Ikkinchisi: bir yuz yigirma betli kitobning beshdan ikki qismi o'qildi. Necha bet o'qildi? Qoidani eslang.`,
          board: [{ type: 'write', text: r`2) $120$ ning $\frac{2}{5}$ qismi`, color: BLUE }],
          check: {
            question: 'Necha bet o‘qildi?',
            choices: ['$48$', '$24$', '$240$', '$300$'],
            answerIndex: 0,
            explanation: r`$120 : 5 \cdot 2 = 24 \cdot 2 = 48$ bet. ($24$ — bitta bo'lak; $240 = 120 \cdot 2$; $300 = 120 : 2 \cdot 5$ — surat va maxraj almashgan.)`,
          },
        },
        {
          say: r`Uchinchisi: bir metrning to'rtdan uch qismi necha santimetr? Avval metrni santimetrga aylantiring.`,
          board: [{ type: 'write', text: r`3) $\frac{3}{4}$ m $= \ ?$ sm`, color: BLUE }],
          check: {
            question: r`$\frac{3}{4}$ m necha santimetr?`,
            choices: ['$75$ sm', '$25$ sm', '$300$ sm', '$34$ sm'],
            answerIndex: 0,
            explanation: r`$1$ m $= 100$ sm; $\ 100 : 4 \cdot 3 = 75$ sm. ($25$ sm — bitta chorak; $300 = 100 \cdot 3$; $34$ — raqamlar yonma-yon.)`,
          },
        },
        {
          say: r`To'rtinchisi: sayyohlar qirq kilometr yo'lning sakkizdan uch qismini birinchi kuni bosib o'tishdi. Ularga yana necha kilometr yurish qoldi? Diqqat: savol qolgan yo'l haqida!`,
          board: [
            {
              type: 'write',
              text: r`4) $40$ km, o'tildi $\frac{3}{8}$ qismi, qoldi $= \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Necha kilometr qoldi?',
            choices: ['$25$ km', '$15$ km', '$5$ km', '$37$ km'],
            answerIndex: 0,
            explanation: r`O'tildi: $40 : 8 \cdot 3 = 15$ km; qoldi: $40 - 15 = 25$ km. ($15$ km — bu o'tilgan yo'l; $5$ km — bitta bo'lak; $37 = 40 - 3$.)`,
          },
        },
        {
          say: r`Beshinchisi: qaysi biri katta — yigirma yettining uchdan bir qismimi yoki yigirmaning beshdan ikki qismimi? Ikkalasini hisoblab, solishtiring.`,
          board: [
            {
              type: 'write',
              text: r`5) $27$ ning $\frac{1}{3}$ qismi $\ ? \ 20$ ning $\frac{2}{5}$ qismi`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Qaysi biri katta?',
            choices: [
              r`$27$ ning $\frac{1}{3}$ qismi`,
              r`$20$ ning $\frac{2}{5}$ qismi`,
              'Ular teng',
              'Solishtirib bo‘lmaydi',
            ],
            answerIndex: 0,
            explanation: r`$27 : 3 = 9$; $\ 20 : 5 \cdot 2 = 8$; $\ 9 > 8$. Kasrlarning o'ziga qarab emas, hisoblab solishtiramiz: butunlar har xil.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Maxrajga ko'paytirish: «$12$ ning $\frac{1}{4}$ qismi $= 48$» — \emph{noto'g'ri}. Qism butundan katta bo'lishi mumkin emas: $12 : 4 = 3$.
\end{remark}
\begin{remark}[2-xato]
Surat va maxrajni almashtirish: $35 : 2 \cdot 5$ — \emph{noto'g'ri}. Maxrajga bo'lamiz, suratga ko'paytiramiz: $35 : 5 \cdot 2 = 14$.
\end{remark}
\begin{remark}[3-xato]
«Qancha qoldi?» savoliga topilgan qismni javob qilib yozish. Qolgan $=$ butun $-$ topilgan qism.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — maxrajga ko'paytirib yuborish: o'n ikkining to'rtdan biri — qirq sakkiz. Qism butundan katta bo'lishi mumkinmi? Yo'q! Pitsaning to'rtdan biri butun pitsadan katta bo'lmaydi. Ikkinchisi — surat va maxrajni almashtirish: maxrajga bo'lamiz, suratga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$12$ ning $\frac{1}{4}$ qismi $= 48$ ✗ $\quad 3$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$35 : 2 \cdot 5$ ✗ $\quad 35 : 5 \cdot 2 = 14$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Qism < butun', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — savolni oxirigacha o'qimaslik. Masalada «qancha qoldi?» deb so'ralsa, topilgan qismni butundan ayirish kerak. Qirq kilometrdan o'n besh kilometr o'tilsa, yigirma besh kilometr qoladi.`,
          board: [
            { type: 'write', text: r`Qoldi $=$ butun $-$ qism: $40 - 15 = 25$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta bola qirqning to'rtdan uch qismini topdi. Kim to'g'ri hisobladi?`,
          board: [
            { type: 'write', text: r`$40$ ning $\frac{3}{4}$ qismi — kim to'g'ri?`, color: RED },
          ],
          check: {
            question: r`$40$ ning $\frac{3}{4}$ qismi qaysi yozuvda to'g'ri topilgan?`,
            choices: [
              r`$40 \cdot 4 : 3$`,
              r`$40 \cdot 3 = 120$`,
              r`$40 : 4 \cdot 3 = 30$`,
              r`$40 : 3 \cdot 4$`,
            ],
            answerIndex: 2,
            explanation: r`$40 : 4 = 10$ — bitta chorak, $10 \cdot 3 = 30$ ✓. $40 \cdot 4 : 3$ va $40 : 3 \cdot 4$ da surat va maxraj adashgan; $120$ — butundan katta, demak noto'g'ri.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a$ ning $\frac{m}{n}$ qismi $= a : n \cdot m$: maxrajga bo'lamiz, suratga ko'paytiramiz.
\item Kattalikni avval kichik birlikka o'tkazamiz: $\frac{3}{4}$ soat $= 45$ min.
\item Qolgan qism $=$ butun $-$ topilgan qism.
\item Tekshiruv: qism butundan katta bo'lmaydi.
\end{itemize}
\textbf{Keyingi mavzu:} teskari masala — bo'lagiga ko'ra butunni topish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Sonning kasrini topish uchun maxrajga bo'lamiz va suratga ko'paytiramiz. Soat, metr, kilogramm bo'lsa — avval kichik birlikka o'tamiz. «Qancha qoldi?» deb so'ralsa — butundan ayiramiz. Va eng muhim tekshiruv: qism butundan katta bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`a \text{ ning } \frac{m}{n} \text{ qismi} = a : n \cdot m`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{3}{4}$ soat $= 45$ min`, color: GREEN },
            { type: 'write', text: 'Qism < butun' },
          ],
        },
        {
          say: r`Keyingi darsda teskari masalani yechamiz: agar kitobning beshdan ikki qismi qirq sakkiz bet bo'lsa, butun kitob necha bet? Uyda o'ylab ko'ring. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Keyingi: qismiga ko‘ra butun', color: GRAY }],
        },
      ],
    },
  ],
};
