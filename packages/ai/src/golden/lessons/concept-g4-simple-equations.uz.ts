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
const weight = (x: number, y: number): A => ({ type: 'circle', center: [x, y], r: 0.4 });
/**
 * A balanced pan scale: a stand, a beam and two pans. The left pan holds a box «x» (if box) and `left` unit
 * weights, the right pan holds `right` unit weights (in rows of 4).
 */
const scale = (box: boolean, left: number, right: number): A[] => [
  {
    type: 'polygon',
    points: [
      [0, 1],
      [-1, -4],
      [1, -4],
    ],
  },
  { type: 'line', from: [-6.5, 1], to: [6.5, 1] },
  { type: 'line', from: [-7, -1], to: [-2, -1] },
  { type: 'line', from: [2, -1], to: [7, -1] },
  { type: 'line', from: [-4.5, 1], to: [-4.5, -1], color: GRAY },
  { type: 'line', from: [4.5, 1], to: [4.5, -1], color: GRAY },
  ...(box
    ? [rect(-6.8, -0.9, -5.4, 0.5), { type: 'point', at: [-6.4, -0.6], label: 'x' } as A]
    : []),
  ...range(0, left).map((k) => weight(-4.8 + 0.9 * (k % 4), -0.5 + 0.9 * Math.floor(k / 4))),
  ...range(0, right).map((k) => weight(2.6 + 0.9 * (k % 4), -0.5 + 0.9 * Math.floor(k / 4))),
];

/** 4-sinf. Tushuncha darsi: oddiy tenglamalar (noma'lum komponentni topish) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  conceptId: 'g4-simple-equations',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Oddiy tenglamalar',
    objectives: [
      'Tenglama — noma’lum son qatnashgan tenglik ekanini, tenglamani yechish — noma’lumni topish ekanini tushuntira oladi',
      "Amal komponentlarini ataydi: qo'shiluvchi, kamayuvchi, ayriluvchi, ko'paytuvchi, bo'linuvchi, bo'luvchi",
      "Noma'lum komponentni topish qoidalari bilan oddiy tenglamani yecha oladi",
      "O'ng tomoni ifoda bo'lgan tenglamani avval soddalashtirib yecha oladi",
      "Topilgan sonni tenglamaga qo'yib tekshiradi",
    ],
    prerequisites: ['Qo‘shish, ayirish, ko‘paytirish va bo‘lish', 'Amal komponentlarining nomlari'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: amal komponentlari',
        goal: "Qo'shish, ayirish, ko'paytirish va bo'lish komponentlarining nomlarini yangilash",
        keyPoints: [
          '7 + 5 = 12: qo‘shiluvchilar, yig‘indi',
          '15 − 6 = 9: kamayuvchi, ayriluvchi, ayirma',
        ],
        exampleIdeas: ['15 — kamayuvchi'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Men bir son o‘yladim',
        goal: "Noma'lum sonni harf bilan belgilash kerakligini ko'rsatish",
        keyPoints: ['Savatdan 18 ta olma olindi, 27 ta qoldi', 'x − 18 = 27'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tarozi muvozanatda',
        goal: "Tarozi bilan noma'lum qo'shiluvchini topishni kashf qilish",
        keyPoints: ['x + 3 = 8', 'Ikkala pallasidan 3 ni olamiz: x = 5'],
        exampleIdeas: ['x + 4 = 10'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Tenglama va noma'lumni topish qoidalari",
        goal: 'Tenglama, uning yechimi va oltita qoida',
        keyPoints: [
          "Noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi",
          "Noma'lum kamayuvchi = ayirma + ayriluvchi; ayriluvchi = kamayuvchi − ayirma",
          "Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi",
          "Bo'linuvchi = bo'linma · bo'luvchi; bo'luvchi = bo'linuvchi : bo'linma",
        ],
        exampleIdeas: ['x − 25 = 40'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yechish tartibi',
        goal: "Noma'lumni aniqlash → qoida → hisoblash → tekshirish; o'ng tomonni avval hisoblash",
        keyPoints: ['x : 4 = 125 − 25 → x : 4 = 100 → x = 400', 'Tekshiruv: 400 : 4 = 100'],
        exampleIdeas: ['90 − x = 35 → x = 55'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Qo'shiluvchi → ko'paytuvchi → bo'linuvchi → bo'luvchi → o'ng tomoni ifoda",
        keyPoints: [
          'x + 348 = 1000',
          '8 · x = 256',
          'x : 6 = 48',
          '96 : x = 12',
          'x − 150 = 70 · 3',
        ],
        exampleIdeas: ['652', '32', '288', '8', '360'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Teskari amal o'rniga o'sha amalni bajarish, bo'luvchi va kamayuvchini adashtirish, tekshirmaslik",
        keyPoints: ['x + 7 = 15 → x = 22 ✗', 'x − 25 = 40 → x = 15 ✗', '96 : x = 12 → x = 1152 ✗'],
        exampleIdeas: ['Kim to‘g‘ri yechdi?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ["Noma'lumning nomini ayt", 'Qoidani qo‘lla', 'Tekshir'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Amallarning komponentlari:
\begin{itemize}
\item $7 + 5 = 12$: $\ 7$ va $5$ — \textbf{qo'shiluvchilar}, $12$ — \textbf{yig'indi};
\item $15 - 6 = 9$: $\ 15$ — \textbf{kamayuvchi}, $6$ — \textbf{ayriluvchi}, $9$ — \textbf{ayirma};
\item $4 \cdot 6 = 24$: $\ 4$ va $6$ — \textbf{ko'paytuvchilar}, $24$ — \textbf{ko'paytma};
\item $24 : 6 = 4$: $\ 24$ — \textbf{bo'linuvchi}, $6$ — \textbf{bo'luvchi}, $4$ — \textbf{bo'linma}.
\end{itemize}`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun yashirin sonlarni topishni o'rganamiz. Avval sonlarning «ismlarini» eslaylik. Yetti qo'shuv besh — o'n ikki: yetti va besh — qo'shiluvchilar, o'n ikki — yig'indi. O'n besh ayiruv olti — to'qqiz: o'n besh — kamayuvchi, olti — ayriluvchi, to'qqiz — ayirma.`,
          board: [
            { type: 'write', text: r`$7 + 5 = 12$: qo'shiluvchilar, yig'indi`, color: BLUE },
            { type: 'write', text: r`$15 - 6 = 9$: kamayuvchi, ayriluvchi, ayirma`, color: BLUE },
          ],
        },
        {
          say: r`Ko'paytirish va bo'lishda ham shunday. To'rt karra olti — yigirma to'rt: to'rt va olti — ko'paytuvchilar, yigirma to'rt — ko'paytma. Yigirma to'rt bo'lingan olti — to'rt: yigirma to'rt — bo'linuvchi, olti — bo'luvchi, to'rt — bo'linma.`,
          board: [
            { type: 'write', text: r`$4 \cdot 6 = 24$: ko'paytuvchilar, ko'paytma`, color: GREEN },
            {
              type: 'write',
              text: r`$24 : 6 = 4$: bo'linuvchi, bo'luvchi, bo'linma`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qani, eslaylik: o'n besh ayiruv olti — to'qqiz. Bu yozuvda o'n besh qanday ataladi?`,
          board: [{ type: 'write', text: r`$15 - 6 = 9$: $\ 15$ — bu ...?`, color: RED }],
          check: {
            question: r`$15 - 6 = 9$ da $15$ qanday ataladi?`,
            choices: ['kamayuvchi', 'ayriluvchi', 'ayirma', 'yig‘indi'],
            answerIndex: 0,
            explanation: r`Ayirishda birinchi son — kamayuvchi (u kamayadi), $6$ — ayriluvchi, natija $9$ — ayirma. Yig'indi — qo'shishning natijasi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Savatda bir nechta olma bor edi. Undan $18$ ta olma olishgach, $27$ ta qoldi. Savatda nechta olma bor edi?
\end{example}
Noma'lum sonni harf bilan belgilaymiz, masalan $x$: $\ x - 18 = 27$. Bunday yozuv \textbf{tenglama} deyiladi.`,
      steps: [
        {
          say: r`Bir topishmoq. Savatda bir nechta olma bor edi. Undan o'n sakkizta olma olishdi, yigirma yettita qoldi. Boshida nechta olma bor edi? Biz bu sonni bilmaymiz. Matematiklar noma'lum sonni harf bilan belgilashadi — ko'pincha lotincha x harfi bilan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bor edi: $x$; olindi: $18$; qoldi: $27$`, color: BLUE },
            { type: 'formula', latex: r`x - 18 = 27` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Mana shu yozuv — tenglama. Unda yashirin son bor, va biz uni topishimiz kerak. Bugun bunday sonlarni oson topishni o'rganamiz. Darsning oxirida bu topishmoqni bir zumda yechasiz.`,
          board: [
            { type: 'write', text: 'Yashirin son — x', color: GREEN },
            { type: 'write', text: 'Vazifa: x ni topish', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Tarozining chap pallasida qutida noma'lum $x$ ta tosh va yana $3$ ta tosh, o'ng pallasida $8$ ta tosh. Tarozi muvozanatda: $\ x + 3 = 8$. Ikkala pallasidan $3$ tadan tosh olsak, muvozanat buzilmaydi: $x = 8 - 3 = 5$.`,
      steps: [
        {
          say: r`Tarozini tasavvur qiling. Chap pallada yopiq quti — ichida nechta tosh borligini bilmaymiz, uni x deymiz — va yana uchta tosh. O'ng pallada sakkizta tosh. Tarozi muvozanatda turibdi. Demak, x qo'shuv uch teng sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x + 3 = 8` },
            ...scale(true, 3, 8),
          ],
        },
        {
          say: r`Endi ikkala pallasidan uchtadan tosh olamiz. Tarozi baribir muvozanatda qoladi! Chapda faqat quti, o'ngda sakkiz ayiruv uch — beshta tosh. Demak, qutida beshta tosh bor. Noma'lum qo'shiluvchini topish uchun yig'indidan ma'lum qo'shiluvchini ayiramiz.`,
          board: [
            { type: 'write', text: r`$x = 8 - 3 = 5$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...scale(true, 0, 5),
          ],
        },
        {
          say: r`Endi siz. Quti va to'rtta tosh bir tomonda, o'nta tosh ikkinchi tomonda. Tarozi muvozanatda. Qutida nechta tosh bor?`,
          board: [{ type: 'write', text: r`$x + 4 = 10$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x + 4 = 10$, $\ x = \ ?$`,
            choices: ['$6$', '$14$', '$40$', '$4$'],
            answerIndex: 0,
            explanation: r`$x = 10 - 4 = 6$; tekshiruv: $6 + 4 = 10$ ✓. ($14 = 10 + 4$ — qo'shilgan; $40 = 10 \cdot 4$; $4$ — bu ma'lum qo'shiluvchi.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Noma'lum son qatnashgan tenglik \textbf{tenglama} deyiladi. Tenglikni to'g'ri qiladigan son — tenglamaning \textbf{yechimi} (ildizi). Tenglamani yechish — uning yechimini topish.
\end{definition}
\begin{rule}
\begin{itemize}
\item Noma'lum qo'shiluvchi $=$ yig'indi $-$ ma'lum qo'shiluvchi.
\item Noma'lum kamayuvchi $=$ ayirma $+$ ayriluvchi.
\item Noma'lum ayriluvchi $=$ kamayuvchi $-$ ayirma.
\item Noma'lum ko'paytuvchi $=$ ko'paytma $:$ ma'lum ko'paytuvchi.
\item Noma'lum bo'linuvchi $=$ bo'linma $\cdot$ bo'luvchi.
\item Noma'lum bo'luvchi $=$ bo'linuvchi $:$ bo'linma.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Noma'lum son qatnashgan tenglik — tenglama. Tenglikni to'g'ri qiladigan son — tenglamaning yechimi. Masalan, x qo'shuv uch teng sakkiz tenglamasining yechimi — besh, chunki besh qo'shuv uch haqiqatan sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Tenglama — noma'lum son qatnashgan tenglik", color: BLUE },
            { type: 'write', text: r`$x + 3 = 8$: yechimi $x = 5$, chunki $5 + 3 = 8$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Qo'shish va ayirish uchun qoidalar. Noma'lum qo'shiluvchi — yig'indidan ma'lumini ayiramiz. Noma'lum kamayuvchi — ayirmaga ayriluvchini qo'shamiz: olinganini va qolganini qo'shsak, bor edi chiqadi. Noma'lum ayriluvchi — kamayuvchidan ayirmani ayiramiz.`,
          board: [
            { type: 'write', text: r`$x + 5 = 12$ → $x = 12 - 5$`, color: GREEN },
            { type: 'write', text: r`$x - 6 = 9$ → $x = 9 + 6$`, color: GREEN },
            { type: 'write', text: r`$15 - x = 9$ → $x = 15 - 9$`, color: GREEN },
          ],
        },
        {
          say: r`Ko'paytirish va bo'lish uchun ham xuddi shunday. Noma'lum ko'paytuvchi — ko'paytmani ma'lum ko'paytuvchiga bo'lamiz. Noma'lum bo'linuvchi — bo'linmani bo'luvchiga ko'paytiramiz. Noma'lum bo'luvchi — bo'linuvchini bo'linmaga bo'lamiz.`,
          board: [
            { type: 'write', text: r`$x \cdot 4 = 24$ → $x = 24 : 4$`, color: BLUE },
            { type: 'write', text: r`$x : 6 = 4$ → $x = 4 \cdot 6$`, color: BLUE },
            { type: 'write', text: r`$24 : x = 4$ → $x = 24 : 4$`, color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. x ayiruv yigirma besh teng qirq. Bu yerda x — kamayuvchi. Qoidani eslang va x ni toping.`,
          board: [{ type: 'write', text: r`$x - 25 = 40$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x - 25 = 40$, $\ x = \ ?$`,
            choices: ['$65$', '$15$', r`$1\,000$`, '$40$'],
            answerIndex: 0,
            explanation: r`Noma'lum kamayuvchi $=$ ayirma $+$ ayriluvchi: $x = 40 + 25 = 65$; tekshiruv: $65 - 25 = 40$ ✓. ($15 = 40 - 25$ — ayirilgan, lekin $15 - 25$ dan $40$ chiqmaydi; $1\,000 = 40 \cdot 25$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Yechish tartibi:}
\begin{enumerate}
\item Agar tenglamaning bir tomonida noma'lumsiz ifoda bo'lsa, avval uni hisoblaymiz.
\item $x$ qaysi komponent ekanini aniqlaymiz.
\item Mos qoidani qo'llab, $x$ ni topamiz.
\item Topilgan sonni tenglamaga qo'yib tekshiramiz.
\end{enumerate}
Masalan: $x : 4 = 125 - 25$; $\ x : 4 = 100$; $\ x$ — bo'linuvchi: $x = 100 \cdot 4 = 400$. Tekshiruv: $400 : 4 = 100 = 125 - 25$ ✓.`,
      steps: [
        {
          say: r`Endi yechish tartibi — to'rt qadam. Birinchi: o'ng tomonda ifoda bo'lsa, avval uni hisoblaymiz. Ikkinchi: x qanday ataladi? Uchinchi: qoidani qo'llaymiz. To'rtinchi: tekshiramiz. Misol: x bo'lingan to'rt teng bir yuz yigirma besh ayiruv yigirma besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) ifodani hisobla 2) x — kim? 3) qoida 4) tekshir',
              color: BLUE,
            },
            { type: 'box', color: BLUE },
            { type: 'formula', latex: r`x : 4 = 125 - 25` },
          ],
        },
        {
          say: r`O'ng tomonni hisoblaymiz: bir yuz yigirma besh ayiruv yigirma besh — yuz. Endi x bo'lingan to'rt teng yuz. Bu yerda x — bo'linuvchi. Bo'linuvchi — bo'linma karra bo'luvchi: yuz karra to'rt — to'rt yuz. Tekshiramiz: to'rt yuz bo'lingan to'rt — yuz. To'g'ri!`,
          board: [
            { type: 'write', text: r`$x : 4 = 100$` },
            { type: 'write', text: r`$x$ — bo'linuvchi: $x = 100 \cdot 4 = 400$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $400 : 4 = 100$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. To'qson ayiruv x teng o'ttiz besh. Avval o'ylang: x bu yerda qanday ataladi? Keyin qoidani qo'llang.`,
          board: [{ type: 'write', text: r`$90 - x = 35$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$90 - x = 35$, $\ x = \ ?$`,
            choices: ['$55$', '$125$', '$35$', r`$3\,150$`],
            answerIndex: 0,
            explanation: r`$x$ — ayriluvchi: $x = 90 - 35 = 55$; tekshiruv: $90 - 55 = 35$ ✓. ($125 = 90 + 35$ — kamayuvchi qoidasi bilan adashtirilgan: $90 - 125$ dan $35$ chiqmaydi; $35$ — bu ayirma; $3\,150 = 90 \cdot 35$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x + 348 = 1000$.
\end{example}
\begin{solution}
$x = 1000 - 348 = 652$. Tekshiruv: $652 + 348 = 1000$ ✓.
\end{solution}
\begin{example}
$8 \cdot x = 256$.
\end{example}
\begin{solution}
$x = 256 : 8 = 32$.
\end{solution}
\begin{example}
$x : 6 = 48$.
\end{example}
\begin{solution}
$x = 48 \cdot 6 = 288$.
\end{solution}
\begin{example}
$96 : x = 12$.
\end{example}
\begin{solution}
$x = 96 : 12 = 8$.
\end{solution}
\begin{example}
$x - 150 = 70 \cdot 3$.
\end{example}
\begin{solution}
$x - 150 = 210$; $\ x = 210 + 150 = 360$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: x qo'shuv uch yuz qirq sakkiz teng ming. x — noma'lum qo'shiluvchi. Mingdan uch yuz qirq sakkizni ayiramiz: olti yuz ellik ikki. Tekshiramiz: olti yuz ellik ikki qo'shuv uch yuz qirq sakkiz — ming. To'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x + 348 = 1000$`, color: BLUE },
            { type: 'write', text: r`$x = 1000 - 348 = 652$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $652 + 348 = 1000$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: sakkiz karra x teng ikki yuz ellik olti. x qanday ataladi? Qoidani qo'llang.`,
          board: [{ type: 'write', text: r`2) $8 \cdot x = 256$`, color: BLUE }],
          check: {
            question: r`$8 \cdot x = 256$, $\ x = \ ?$`,
            choices: ['$32$', '$248$', r`$2\,048$`, '$264$'],
            answerIndex: 0,
            explanation: r`Noma'lum ko'paytuvchi: $x = 256 : 8 = 32$; tekshiruv: $8 \cdot 32 = 256$ ✓. ($248 = 256 - 8$; $\ 2\,048 = 256 \cdot 8$; $\ 264 = 256 + 8$.)`,
          },
        },
        {
          say: r`Uchinchisi: x bo'lingan olti teng qirq sakkiz. Bu yerda x — bo'linuvchi. Javob qirq sakkizdan katta bo'ladimi yoki kichik?`,
          board: [{ type: 'write', text: r`3) $x : 6 = 48$`, color: BLUE }],
          check: {
            question: r`$x : 6 = 48$, $\ x = \ ?$`,
            choices: ['$288$', '$8$', '$42$', '$54$'],
            answerIndex: 0,
            explanation: r`Noma'lum bo'linuvchi $=$ bo'linma $\cdot$ bo'luvchi: $x = 48 \cdot 6 = 288$; tekshiruv: $288 : 6 = 48$ ✓. ($8 = 48 : 6$ — teskari amal emas, o'sha amal; $42$ va $54$ — ayirilgan va qo'shilgan.)`,
          },
        },
        {
          say: r`To'rtinchisi: to'qson olti bo'lingan x teng o'n ikki. Endi x — bo'luvchi. Ehtiyot bo'ling, bu yerda ko'paytirmaymiz!`,
          board: [{ type: 'write', text: r`4) $96 : x = 12$`, color: BLUE }],
          check: {
            question: r`$96 : x = 12$, $\ x = \ ?$`,
            choices: ['$8$', r`$1\,152$`, '$84$', '$108$'],
            answerIndex: 0,
            explanation: r`Noma'lum bo'luvchi $=$ bo'linuvchi $:$ bo'linma: $x = 96 : 12 = 8$; tekshiruv: $96 : 8 = 12$ ✓. ($1\,152 = 96 \cdot 12$ — bo'linuvchi qoidasi bilan adashtirilgan; $84$ va $108$ — ayirilgan va qo'shilgan.)`,
          },
        },
        {
          say: r`Beshinchisi: x ayiruv bir yuz ellik teng yetmish karra uch. Avval o'ng tomonni hisoblang, keyin x ni toping.`,
          board: [{ type: 'write', text: r`5) $x - 150 = 70 \cdot 3$`, color: BLUE }],
          check: {
            question: r`$x - 150 = 70 \cdot 3$, $\ x = \ ?$`,
            choices: ['$360$', '$60$', '$220$', '$210$'],
            answerIndex: 0,
            explanation: r`$70 \cdot 3 = 210$; $\ x - 150 = 210$; $\ x = 210 + 150 = 360$; tekshiruv: $360 - 150 = 210$ ✓. ($60 = 210 - 150$ — ayirilgan; $220 = 70 + 150$ — ko'paytirish unutilgan; $210$ — bu ayirma.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Teskari amal o'rniga o'sha amalni bajarish: $x + 7 = 15 \Rightarrow x = 15 + 7 = 22$ — \emph{noto'g'ri}. To'g'risi: $x = 15 - 7 = 8$.
\end{remark}
\begin{remark}[2-xato]
Kamayuvchi va ayriluvchini, bo'linuvchi va bo'luvchini adashtirish: $x - 25 = 40 \Rightarrow x = 15$ — \emph{noto'g'ri} ($x$ — kamayuvchi, $x = 65$); $\ 96 : x = 12 \Rightarrow x = 1\,152$ — \emph{noto'g'ri} ($x$ — bo'luvchi, $x = 8$).
\end{remark}
\begin{remark}[3-xato]
Tekshirmaslik. Topilgan sonni tenglamaga qo'yish har bir xatoni darhol ko'rsatadi: $22 + 7 = 29 \ne 15$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — teskari amal o'rniga o'sha amalni bajarish. x qo'shuv yetti teng o'n besh — x yigirma ikki deyishadi. Tekshiramiz: yigirma ikki qo'shuv yetti — yigirma to'qqiz, o'n besh emas! To'g'risi: o'n besh ayiruv yetti — sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + 7 = 15$, $\ x = 22$ ✗ ($22 + 7 = 29$)`, color: RED },
            { type: 'write', text: r`$x = 15 - 7 = 8$ ✓ ($8 + 7 = 15$)`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — x ning nomini adashtirish. x ayiruv yigirma besh teng qirq: bu yerda x — kamayuvchi, javob oltmish besh. To'qson olti bo'lingan x teng o'n ikki: x — bo'luvchi, javob sakkiz. Uchinchi xato — tekshirmaslik. Tekshiruv bir daqiqa oladi, lekin xatoni darhol ushlaydi.`,
          board: [
            { type: 'write', text: r`$x - 25 = 40$: $\ x = 15$ ✗, $\ x = 65$ ✓`, color: RED },
            { type: 'write', text: r`$96 : x = 12$: $\ x = 1\,152$ ✗, $\ x = 8$ ✓`, color: RED },
            { type: 'write', text: 'Har doim tekshir!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rt bola x bo'lingan to'rt teng yigirma tenglamasini yechdi. Ali — besh, Vali — sakson, Hasan — yigirma to'rt, Husan — o'n olti dedi. Kim to'g'ri yechdi? Har bir javobni tenglamaga qo'yib tekshiring.`,
          board: [{ type: 'write', text: r`$x : 4 = 20$ — kim to'g'ri?`, color: RED }],
          check: {
            question: r`$x : 4 = 20$ tenglamasini kim to'g'ri yechdi?`,
            choices: [r`Ali: $x = 5$`, r`Vali: $x = 80$`, r`Hasan: $x = 24$`, r`Husan: $x = 16$`],
            answerIndex: 1,
            explanation: r`$x$ — bo'linuvchi: $x = 20 \cdot 4 = 80$; tekshiruv: $80 : 4 = 20$ ✓. Ali: $5 : 4$ dan $20$ chiqmaydi (bo'lingan); Hasan: $24 : 4 = 6$; Husan: $16 : 4 = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Tenglama — noma'lum son qatnashgan tenglik; yechimi — tenglikni to'g'ri qiladigan son.
\item Noma'lum komponent teskari amal bilan topiladi (oltita qoida).
\item Tartib: ifodani hisobla $\to$ $x$ ning nomini ayt $\to$ qoida $\to$ tekshir.
\end{itemize}
\textbf{Topishmoq javobi:} $x - 18 = 27$, $\ x = 27 + 18 = 45$ ta olma. \textbf{Keyingi mavzular:} tenglama tuzib masala yechish; 5-sinfda — murakkabroq tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Tenglama — yashirin son qatnashgan tenglik. Uni yechish uchun x ning nomini aytamiz, teskari amal bilan topamiz va albatta tekshiramiz. Topishmoqni eslaysizmi? x ayiruv o'n sakkiz teng yigirma yetti. x — kamayuvchi: yigirma yetti qo'shuv o'n sakkiz — qirq besh olma!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'x ning nomi → teskari amal → tekshiruv', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$x - 18 = 27$, $\ x = 27 + 18 = 45$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $45 - 18 = 27$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uyda do'stingiz yoki ukangiz bilan «son o'yladim» o'yinini o'ynang: bir son o'ylang, unga biror amal bajaring va natijani ayting. Ular tenglama tuzib, sizning soningizni topsin. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'O‘yin: «Men son o‘yladim»', color: GRAY }],
        },
      ],
    },
  ],
};
