import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const D = 0.8; // distance between the dots of an array
/** rows × cols dots; the top-left dot at (x, y) */
const array = (rows: number, cols: number, x: number, y: number): A[] =>
  range(0, rows * cols).map((k) => ({
    type: 'circle',
    center: [x + (k % cols) * D, y - Math.floor(k / cols) * D],
    r: 0.28,
  }));
/** a red cut of the array (rows × ?) at (x, y) after column c */
const cutCol = (rows: number, c: number, x: number, y: number): A => ({
  type: 'line',
  from: [x + (c - 0.5) * D, y + 0.5],
  to: [x + (c - 0.5) * D, y - (rows - 0.5) * D],
  color: RED,
});
/** 3-sinf. Tushuncha darsi: to'liq ko'paytirish jadvali va uni tiklash usullari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s2',
  conceptId: 'g3-times-table',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "Ko'paytirish jadvali: yodlash emas, tushunish",
    objectives: [
      "Ko'paytmani nuqtalar to'plami (qatorlar va ustunlar) sifatida tasavvur qila oladi",
      "Unutilgan ko'paytmani ma'lumlariga bo'lib topa oladi: 7 · 8 = 7 · 5 + 7 · 3",
      'Ikki baravar qilish usulidan foydalana oladi: 8 · 6 = (4 · 6) · 2',
      "9 ga ko'paytirishni 10 ga ko'paytirish orqali bajaradi: 9 · 7 = 70 − 7",
      "Jadvaldagi barcha ko'paytmalarni ishonchli va tez ayta oladi",
    ],
    prerequisites: [
      "Ko'paytirish — teng qo'shiluvchilar yig'indisi",
      "2, 3, 4, 5 ga ko'paytirish jadvali",
      "100 ichida qo'shish va ayirish",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'paytirish nima?",
        goal: "Ko'paytirishni qatorlar va ustunlar sifatida yangilash",
        keyPoints: ['3 qator, har birida 4 tadan: 4 + 4 + 4 = 4 · 3 = 12'],
        exampleIdeas: ['4 · 5 = 20'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Hammasini yodlash shartmi?',
        goal: "Katta ko'paytmalarni ma'lumlaridan tiklash zarurligini ko'rsatish",
        keyPoints: ['Jadvalda 81 ta misol', 'Zalda 7 qator, har birida 8 o‘rindiq'],
        exampleIdeas: ['7 · 8'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Nuqtalar to'plamini bo'lamiz",
        goal: "Katta to'plamni ikki ma'lum to'plamga kesish",
        keyPoints: ['7 · 8 = 7 · 5 + 7 · 3 = 35 + 21 = 56'],
        exampleIdeas: ['6 · 7 = 6 · 5 + 6 · 2 = 42'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Jadvalning to‘rt siri',
        goal: "O'rin almashtirish, bo'lib ko'paytirish, ikki baravar, 9 = 10 − 1 qoidalari va ularning sababi",
        keyPoints: [
          'a · b = b · a',
          '7 · 8 = 7 · 5 + 7 · 3',
          '8 · 6 = (4 · 6) · 2',
          '9 · 6 = 10 · 6 − 6',
          '1 · a = a, 0 · a = 0, 10 · a — oxiriga 0',
        ],
        exampleIdeas: ['9 · 6 = 54'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Unutilgan ko‘paytmani topish rejasi',
        goal: "Eng yaqin ma'lum ko'paytmani tanlash va qolgan qiyin misollar",
        keyPoints: [
          '5 ga yoki 10 ga yaqinmi?',
          'Ikki baravarmi?',
          '7 · 7 = 49, 8 · 8 = 64, 6 · 8 = 48',
        ],
        exampleIdeas: ['8 · 6 = 48'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "9 ga ko'paytirish → kinozal → noma'lum ko'paytuvchi → taqqoslash → aqlli hisob",
        keyPoints: [
          '7 · 9',
          '9 qator × 8 o‘rindiq',
          '8 · □ = 56',
          '6 · 7 va 5 · 8',
          '3 · 8 + 3 · 2',
        ],
        exampleIdeas: ['63', '72', '7', '42 > 40', '30'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Qo'shish bilan adashtirish, bo'lakni ko'paytirmaslik, 9 qoidasida noto'g'ri sonni ayirish",
        keyPoints: ['6 · 7 = 13 ✗', '7 · 8 = 7 · 5 + 3 ✗', '9 · 7 = 70 − 9 ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Usullarni jamlash',
        keyPoints: ["O'rin almashtirish", "Bo'lib ko'paytirish", 'Ikki baravar', '9 = 10 − 1'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ko'paytirish — bir xil qo'shiluvchilarni qo'shishning qisqa yozuvi. Narsalarni qator-qator terib chiqsak, ko'paytma yaqqol ko'rinadi: $3$ qatorda $4$ tadan nuqta bor —
\[ 4 + 4 + 4 = 4 \cdot 3 = 12. \]
$4$ va $3$ — ko'paytuvchilar, $12$ — ko'paytma.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun ko'paytirish jadvalini yodlamasdan tushunishni o'rganamiz. Avval eslaylik: doskada nuqtalar qator-qator terilgan. Uchta qator, har birida to'rttadan. Jami nechta? To'rt qo'shuv to'rt qo'shuv to'rt — o'n ikki, ya'ni to'rt karra uch.`,
          board: [
            { type: 'write', text: '3 qator, har birida 4 tadan', color: BLUE },
            { type: 'write', text: r`$4 + 4 + 4 = 4 \cdot 3 = 12$`, color: GREEN },
            ...array(3, 4, -1.2, 1),
          ],
        },
        {
          say: r`Bunday qator va ustunlarni to'plam deb ataymiz. Bog'dagi daraxtlar, sinfdagi partalar, shokolad bo'lakchalari — hammasi shunday terilgan. Ikki, uch, to'rt va beshga ko'paytirishni siz allaqachon bilasiz.`,
          board: [
            { type: 'write', text: r`To'plam: qatorlar $\times$ ustunlar` },
            { type: 'write', text: "2, 3, 4, 5 ga ko'paytirish — bilamiz", color: GREEN },
          ],
        },
        {
          say: r`Qani, eslaylik: to'rt karra besh nechaga teng?`,
          board: [{ type: 'write', text: r`$4 \cdot 5 = \ ?$`, color: RED }],
          check: {
            question: r`$4 \cdot 5$ nechaga teng?`,
            choices: ['$20$', '$9$', '$45$', '$25$'],
            answerIndex: 0,
            explanation: r`$4 \cdot 5 = 5 + 5 + 5 + 5 = 20$. ($9 = 4 + 5$ — qo'shilgan; $45$ — raqamlar yonma-yon; $25 = 5 \cdot 5$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Ko'paytirish jadvalida $9 \cdot 9 = 81$ ta misol bor. Hammasini yodlash qiyin, unutish esa oson. Lekin har bir unutilgan ko'paytmani ma'lumlaridan tez \emph{tiklash} mumkin.
\begin{example}
Maktab zalida $7$ qator, har qatorda $8$ ta o'rindiq bor. Zalda nechta o'rindiq bor?
\end{example}`,
      steps: [
        {
          say: r`Jadvalda nechta misol borligini bilasizmi? Birdan to'qqizgacha har bir son har biriga ko'paytiriladi — sakson bitta misol! Hammasini yodlash qiyin, unutish esa juda oson. Bugun unutilgan misolni o'zingiz tiklashni o'rganasiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Jadvalda $9 \cdot 9 = 81$ ta misol`, color: BLUE },
            { type: 'write', text: 'Yodlamay, tiklaymiz!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Mana masala: maktab zalida yettita qator, har bir qatorda sakkiztadan o'rindiq. Konsertga nechta o'quvchi sig'adi? Yetti karra sakkiz… Agar shu misolni unutgan bo'lsangiz-chi? Sakkizni yetti marta qo'shib o'tirasizmi? Bundan tezroq yo'l bor.`,
          board: [
            { type: 'write', text: r`$7$ qator, har birida $8$ o'rindiq` },
            { type: 'write', text: r`$7 \cdot 8 = \ ?$`, color: RED },
            ...array(7, 8, -2.8, 3),
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$7$ qator va $8$ ustunli to'plamni beshinchi ustundan keyin qizil chiziq bilan kesamiz. Chapda $7$ qatorda $5$ tadan, o'ngda $7$ qatorda $3$ tadan nuqta qoladi:
\[ 7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3 = 35 + 21 = 56. \]
Ikkala bo'lakni ham biz bilamiz! Xuddi shunday: $6 \cdot 7 = 6 \cdot 5 + 6 \cdot 2 = 30 + 12 = 42$.`,
      steps: [
        {
          say: r`Keling, zalni qizil chiziq bilan ikkiga bo'lamiz — beshinchi o'rindiqdan keyin. Chap tomonda yetti qatorda beshtadan, o'ng tomonda yetti qatorda uchtadan. Beshga ko'paytirishni bilamiz: yetti karra besh — o'ttiz besh. Uchga ham: yetti karra uch — yigirma bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3$`, color: BLUE },
            ...array(7, 8, -2.8, 3),
            cutCol(7, 5, -2.8, 3),
            { type: 'point', at: [-1.6, -3.4], label: '7 · 5' },
            { type: 'point', at: [1.6, -3.4], label: '7 · 3' },
          ],
        },
        {
          say: r`Endi bo'laklarni qo'shamiz: o'ttiz besh qo'shuv yigirma bir — ellik olti. Demak, yetti karra sakkiz — ellik olti, zalda ellik oltita o'rindiq bor. Biz katta misolni ikkita kichik, tanish misolga bo'lib yubordik!`,
          board: [
            { type: 'write', text: r`$35 + 21 = 56$`, color: GREEN },
            { type: 'write', text: r`$7 \cdot 8 = 56$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring: olti karra yetti. Yettini besh va ikkiga bo'ling.`,
          board: [
            { type: 'write', text: r`$6 \cdot 7 = 6 \cdot 5 + 6 \cdot 2 = \ ?$`, color: RED },
            ...array(6, 7, -2.4, 2.5),
            cutCol(6, 5, -2.4, 2.5),
          ],
          check: {
            question: r`$6 \cdot 7$ nechaga teng?`,
            choices: ['$42$', '$36$', '$32$', '$13$'],
            answerIndex: 0,
            explanation: r`$6 \cdot 5 = 30$, $\ 6 \cdot 2 = 12$, $\ 30 + 12 = 42$. ($36 = 6 \cdot 6$; $32 = 30 + 2$ — ikkinchi bo'lak oltiga ko'paytirilmagan; $13 = 6 + 7$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}[Jadvalning to'rt siri]
\begin{enumerate}
\item \textbf{O'rin almashtirish:} $a \cdot b = b \cdot a$. To'plamni burib qo'ysak, qatorlar ustunga aylanadi, nuqtalar soni o'zgarmaydi: $3 \cdot 4 = 4 \cdot 3$.
\item \textbf{Bo'lib ko'paytirish:} ko'paytuvchini ikki qismga bo'lib, har birini ko'paytiramiz va qo'shamiz: $7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3$. To'plamni kesganda nuqtalar yo'qolmaydi.
\item \textbf{Ikki baravar:} $4$ — bu $2$ ning ikki baravari, $8$ — $4$ ning ikki baravari: $8 \cdot 6 = (4 \cdot 6) \cdot 2 = 24 \cdot 2 = 48$.
\item \textbf{To'qqiz — o'ndan bitta kam:} $9 \cdot 6 = 10 \cdot 6 - 6 = 60 - 6 = 54$.
\end{enumerate}
\end{rule}
Yana: $1 \cdot a = a$, $\ 0 \cdot a = 0$, $\ 10 \cdot a$ — $a$ ning oxiriga $0$ yoziladi.

O'rin almashtirish tufayli jadvalning yarmini bilsak yetarli. $1$, $2$, $5$, $10$ ga ko'paytirish va «sirlar» bilan qolgan hamma misollar tiklanadi.`,
      steps: [
        {
          say: r`Endi jadvalning to'rtta sirini yozib olamiz. Birinchi sir — o'rin almashtirish. Uch qator to'rttadan to'plamni burib qo'ysak, to'rt qator uchtadan bo'ladi, nuqtalar esa o'sha o'n ikkita. Demak, uch karra to'rt — to'rt karra uch. Bu sir jadvalni ikki baravar qisqartiradi: yetti karra uchni bilsangiz, uch karra yettini ham bilasiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1-sir: o‘rin almashtirish', color: BLUE },
            { type: 'formula', latex: r`a \cdot b = b \cdot a, \qquad 3 \cdot 4 = 4 \cdot 3 = 12` },
            ...array(3, 4, -6, 1.5),
            ...array(4, 3, 2, 2),
            { type: 'point', at: [0, 0.6], label: '=' },
          ],
        },
        {
          say: r`Ikkinchi sir — bo'lib ko'paytirish, uni hozirgina kashf qildik. Ko'paytuvchini ikki qismga bo'lamiz, har bir qismni ko'paytirib, natijalarni qo'shamiz. Nega bu to'g'ri? Chunki to'plamni kesganda birorta ham nuqta yo'qolmaydi va ortiqcha qo'shilmaydi.`,
          board: [
            { type: 'write', text: "2-sir: bo'lib ko'paytirish", color: BLUE },
            { type: 'formula', latex: r`7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uchinchi sir — ikki baravar. To'rt — ikkining ikki baravari, sakkiz — to'rtning ikki baravari. Sakkiz karra oltini topish uchun to'rt karra oltini — yigirma to'rtni — ikki baravar qilamiz: qirq sakkiz. To'rtinchi sir — to'qqizlar. To'qqiz — o'ndan bitta kam. To'qqiz karra olti — bu o'n karra olti, ya'ni oltmish, ayiruv bitta olti: ellik to'rt. Rasmda: olti qator o'ntadan, oxirgi ustun o'chirilgan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3-sir: ikki baravar', color: BLUE },
            { type: 'write', text: r`$8 \cdot 6 = (4 \cdot 6) \cdot 2 = 24 \cdot 2 = 48$` },
            { type: 'write', text: '4-sir: 9 = 10 − 1', color: BLUE },
            { type: 'write', text: r`$9 \cdot 6 = 10 \cdot 6 - 6 = 60 - 6 = 54$` },
            { type: 'box', color: RED },
            ...array(6, 10, -3.6, 2),
            ...range(0, 6).map(
              (i): A => ({
                type: 'line',
                from: [3.6 - 0.35, 2 - i * D - 0.35],
                to: [3.6 + 0.35, 2 - i * D + 0.35],
                color: RED,
              }),
            ),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. To'qqiz karra oltini to'rtinchi sir bilan topdik. Endi siz shu usul bilan javobni tanlang — va javobdan oltini qaytarib qo'shib tekshiring: oltmish chiqishi kerak.`,
          board: [{ type: 'write', text: r`$9 \cdot 6 = 10 \cdot 6 - 6 = \ ?$`, color: RED }],
          check: {
            question: r`$9 \cdot 6$ nechaga teng?`,
            choices: ['$54$', '$60$', '$56$', '$45$'],
            answerIndex: 0,
            explanation: r`$10 \cdot 6 = 60$, $\ 60 - 6 = 54$; tekshiruv: $54 + 6 = 60$. ($60 = 10 \cdot 6$ — oltini ayirish unutilgan; $56 = 7 \cdot 8$; $45 = 9 \cdot 5$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Unutilgan ko'paytmani tiklash]
\begin{enumerate}
\item Ko'paytuvchilarning o'rnini almashtirsa osonlashadimi? ($3 \cdot 8 = 8 \cdot 3$)
\item Bitta ko'paytuvchi $9$ mi? — $10$ ga ko'paytirib, bittasini ayiramiz.
\item Ko'paytuvchi $4$ yoki $8$ mi? — ikki baravar qilamiz.
\item Aks holda $5$ va qolganiga bo'lamiz.
\end{enumerate}
\end{rule}
Qolgan eng qiyin misollar: $6 \cdot 6 = 36$, $\ 6 \cdot 7 = 42$, $\ 6 \cdot 8 = 48$, $\ 7 \cdot 7 = 49$, $\ 7 \cdot 8 = 56$, $\ 8 \cdot 8 = 64$. Masalan, $7 \cdot 7 = 7 \cdot 5 + 7 \cdot 2 = 35 + 14 = 49$; $\ 8 \cdot 8 = (4 \cdot 8) \cdot 2 = 32 \cdot 2 = 64$.`,
      steps: [
        {
          say: r`Endi ish rejasi: misolni unutsangiz, o'zingizga to'rtta savol bering. Birinchi: o'rnini almashtirsam osonlashadimi? Ikkinchi: to'qqiz bormi — unda o'nga ko'paytirib, bittasini ayiraman. Uchinchi: to'rt yoki sakkiz bormi — ikki baravar qilaman. To'rtinchi: aks holda beshga va qolganiga bo'laman.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Unutdingizmi? Reja:', color: BLUE },
            { type: 'write', text: "1) O'rnini almashtiraymi?" },
            { type: 'write', text: '2) 9 bormi? → 10 · n − n' },
            { type: 'write', text: '3) 4 yoki 8 bormi? → ikki baravar' },
            { type: 'write', text: '4) Aks holda → 5 + qolgani' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu reja bilan jadvaldagi eng qiyin oltita misolni ko'raylik. Yetti karra yetti: beshga va ikkiga bo'lamiz — o'ttiz besh qo'shuv o'n to'rt, qirq to'qqiz. Sakkiz karra sakkiz: to'rt karra sakkiz — o'ttiz ikki, ikki baravari — oltmish to'rt. Bu oltitasini alohida yozib, ko'zga ko'rinadigan joyga osib qo'ying.`,
          board: [
            { type: 'write', text: r`$7 \cdot 7 = 35 + 14 = 49$` },
            { type: 'write', text: r`$8 \cdot 8 = 32 \cdot 2 = 64$` },
            {
              type: 'write',
              text: r`$6 \cdot 6 = 36$, $\ 6 \cdot 7 = 42$, $\ 6 \cdot 8 = 48$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$7 \cdot 7 = 49$, $\ 7 \cdot 8 = 56$, $\ 8 \cdot 8 = 64$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi siz. Sakkiz karra olti — rejaning qaysi qadami mos keladi? Sakkiz bor — demak, ikki baravar: avval to'rt karra oltini toping.`,
          board: [{ type: 'write', text: r`$8 \cdot 6 = (4 \cdot 6) \cdot 2 = \ ?$`, color: RED }],
          check: {
            question: r`$8 \cdot 6$ nechaga teng?`,
            choices: ['$48$', '$42$', '$54$', '$46$'],
            answerIndex: 0,
            explanation: r`$4 \cdot 6 = 24$, $\ 24 \cdot 2 = 48$. ($42 = 7 \cdot 6$, $\ 54 = 9 \cdot 6$ — qo'shni ko'paytmalar; $46$ — hisobda adashilgan.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7 \cdot 9$.
\end{example}
\begin{solution}
$9 \cdot 7 = 10 \cdot 7 - 7 = 70 - 7 = 63$.
\end{solution}
\begin{example}
Kinozalda $9$ qator, har qatorda $8$ ta o'rindiq bor. Zalda nechta o'rindiq bor?
\end{example}
\begin{solution}
$9 \cdot 8 = 10 \cdot 8 - 8 = 72$.
\end{solution}
\begin{example}
$8 \cdot \square = 56$.
\end{example}
\begin{solution}
$8 \cdot 7 = 56$ (chunki $7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3 = 56$), demak $\square = 7$.
\end{solution}
\begin{example}
Qaysi katta: $6 \cdot 7$ mi yoki $5 \cdot 8$ mi?
\end{example}
\begin{solution}
$6 \cdot 7 = 42$, $\ 5 \cdot 8 = 40$. $\ 42 > 40$.
\end{solution}
\begin{example}
Aqlli hisoblang: $3 \cdot 8 + 3 \cdot 2$.
\end{example}
\begin{solution}
Bo'lib ko'paytirishning teskarisi: $3 \cdot 8 + 3 \cdot 2 = 3 \cdot 10 = 30$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: yetti karra to'qqiz. To'qqiz bor — o'nga ko'paytiramiz: yetti karra o'n — yetmish. Bitta yettini ayiramiz: oltmish uch. Tekshiruv uchun to'qqizlar sirini ham eslang: olti qo'shuv uch — to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7 \cdot 9 = 7 \cdot 10 - 7 = 70 - 7 = 63$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: kinozalda to'qqizta qator, har qatorda sakkiztadan o'rindiq. Nechta o'rindiq? Qaysi sirdan foydalanasiz?`,
          board: [{ type: 'write', text: r`2) $9$ qator $\times$ $8$ o'rindiq`, color: BLUE }],
          check: {
            question: 'Kinozalda nechta o‘rindiq bor?',
            choices: ['$72$', '$81$', '$64$', '$17$'],
            answerIndex: 0,
            explanation: r`$9 \cdot 8 = 10 \cdot 8 - 8 = 80 - 8 = 72$. ($81 = 9 \cdot 9$, $\ 64 = 8 \cdot 8$; $17 = 9 + 8$ — qo'shilgan.)`,
          },
        },
        {
          say: r`Uchinchisi: sakkiz karra qaysi son ellik olti bo'ladi? Darsning boshidagi zalni eslang.`,
          board: [{ type: 'write', text: r`3) $8 \cdot \square = 56$`, color: BLUE }],
          check: {
            question: r`$8 \cdot \square = 56$. Kvadratchada qaysi son?`,
            choices: ['$7$', '$6$', '$8$', '$48$'],
            answerIndex: 0,
            explanation: r`$8 \cdot 7 = 7 \cdot 8 = 56$. ($8 \cdot 6 = 48$, $\ 8 \cdot 8 = 64$; $48 = 56 - 8$ — bu ko'paytuvchi emas.)`,
          },
        },
        {
          say: r`To'rtinchisi: qaysi biri katta — olti karra yettimi yoki besh karra sakkizmi? Ikkalasini hisoblab, taqqoslang.`,
          board: [{ type: 'write', text: r`4) $6 \cdot 7$ va $5 \cdot 8$`, color: BLUE }],
          check: {
            question: 'Qaysi ko‘paytma katta?',
            choices: [r`$6 \cdot 7$`, r`$5 \cdot 8$`, 'Ular teng', 'Bilib bo‘lmaydi'],
            answerIndex: 0,
            explanation: r`$6 \cdot 7 = 42$, $\ 5 \cdot 8 = 40$, $\ 42 > 40$. Yig'indilar teng ($6 + 7 = 13 = 5 + 8$), lekin ko'paytmalar har xil!`,
          },
        },
        {
          say: r`Va aqlli hisob. Uch karra sakkiz qo'shuv uch karra ikki. Har birini alohida hisoblash shart emas! Ikkinchi sirni teskari ishlating: uchta sakkizlik va uchta ikkilik — bu uchta o'nlik.`,
          board: [
            { type: 'write', text: r`5) $3 \cdot 8 + 3 \cdot 2 = 3 \cdot (8 + 2)$`, color: BLUE },
            ...array(3, 10, -3.6, 1),
            cutCol(3, 8, -3.6, 1),
          ],
          check: {
            question: r`$3 \cdot 8 + 3 \cdot 2$ nechaga teng?`,
            choices: ['$30$', '$26$', '$48$', '$13$'],
            answerIndex: 0,
            explanation: r`$3 \cdot 8 + 3 \cdot 2 = 3 \cdot 10 = 30$ (yoki $24 + 6 = 30$). ($26 = 24 + 2$ — ikkinchi bo'lak ko'paytirilmagan; $48 = 3 \cdot 8 \cdot 2$; $13 = 3 + 8 + 2$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ko'paytirishni qo'shish bilan adashtirish: «$6 \cdot 7 = 13$» — \emph{noto'g'ri}, $6 + 7 = 13$, $\ 6 \cdot 7 = 42$.
\end{remark}
\begin{remark}[2-xato]
Bo'lib ko'paytirishda ikkinchi qismni ko'paytirmaslik: «$7 \cdot 8 = 7 \cdot 5 + 3 = 38$» — \emph{noto'g'ri}. Ikkala qism ham ko'paytiriladi: $7 \cdot 5 + 7 \cdot 3 = 56$.
\end{remark}
\begin{remark}[3-xato]
To'qqiz qoidasida noto'g'ri sonni ayirish: «$9 \cdot 7 = 70 - 9 = 61$» — \emph{noto'g'ri}. To'qqizta yettilik — o'nta yettilikdan bitta \emph{yettilik} kam: $70 - 7 = 63$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — shoshilib, ko'paytirish o'rniga qo'shib qo'yish: olti karra yetti — o'n uch emas, qirq ikki. Ikkinchisi — bo'lib ko'paytirishda ikkinchi qismni unutish. Yetti karra sakkiz — bu yetti karra besh qo'shuv uch emas! Rasmga qarang: o'ng bo'lakda uchta nuqta emas, yetti qatorda uchtadan nuqta bor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6 \cdot 7 = 13$ ✗ $\quad 6 \cdot 7 = 42$ ✓`, color: RED },
            { type: 'write', text: r`$7 \cdot 8 = 7 \cdot 5 + 3$ ✗`, color: RED },
            { type: 'write', text: r`$7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3$ ✓`, color: GREEN },
            ...array(7, 8, -2.8, 3),
            cutCol(7, 5, -2.8, 3),
          ],
        },
        {
          say: r`Uchinchi xato — to'qqizlar sirida adashish. To'qqiz karra yetti: yetmishdan to'qqizni ayirib qo'yishadi — oltmish bir. Lekin biz o'nta yettilikdan bitta yettilikni olib tashlaymiz, to'qqizni emas! Yetmish ayiruv yetti — oltmish uch. Javobni tekshirish oson: to'qqizga ko'paytmada raqamlar yig'indisi to'qqiz bo'ladi.`,
          board: [
            { type: 'write', text: r`$9 \cdot 7 = 70 - 9 = 61$ ✗`, color: RED },
            { type: 'write', text: r`$9 \cdot 7 = 70 - 7 = 63$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`Tekshiruv: $6 + 3 = 9$` },
          ],
        },
        {
          say: r`Endi siz hakam bo'lasiz. To'rtta bola misollarni har xil yozdi. Qaysi yozuv to'g'ri? Har birini rasm bilan tekshirib ko'ring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$7 \cdot 8 = 7 \cdot 5 + 3$`,
              r`$7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3$`,
              r`$9 \cdot 7 = 70 - 9$`,
              r`$6 \cdot 7 = 6 + 7$`,
            ],
            answerIndex: 1,
            explanation: r`Ikkala bo'lak ham yettiga ko'paytiriladi: $35 + 21 = 56$ ✓. Birinchisida $38$ chiqadi; uchinchisida $61$ (to'g'risi $70 - 7 = 63$); to'rtinchisida yig'indi yozilgan.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a \cdot b = b \cdot a$ — jadvalning yarmini bilish yetarli.
\item Bo'lib ko'paytirish: $7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3$.
\item Ikki baravar: $8 \cdot 6 = (4 \cdot 6) \cdot 2$.
\item To'qqiz: $9 \cdot n = 10 \cdot n - n$.
\item Eng qiyinlari: $6 \cdot 7 = 42$, $\ 6 \cdot 8 = 48$, $\ 7 \cdot 7 = 49$, $\ 7 \cdot 8 = 56$, $\ 8 \cdot 8 = 64$.
\end{itemize}
\textbf{Keyingi mavzu:} qoldiqli bo'lish — u ham ko'paytirish jadvaliga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Jadvalni yodlash emas, tushunish kerak. Ko'paytuvchilarning o'rnini almashtirish mumkin. Katta misolni ikkita tanish misolga bo'lish mumkin. To'rt va sakkizda — ikki baravar qilamiz. To'qqizda — o'nga ko'paytirib, bittasini ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$a \cdot b = b \cdot a$` },
            { type: 'write', text: r`$7 \cdot 8 = 7 \cdot 5 + 7 \cdot 3$` },
            { type: 'write', text: r`$8 \cdot 6 = (4 \cdot 6) \cdot 2$` },
            { type: 'write', text: r`$9 \cdot n = 10 \cdot n - n$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Har kuni besh daqiqa jadval bilan o'ynang: biror misolni tasodifan tanlang va uni sirlar bilan tiklang. Tez orada javob o'zi yodingizga keladigan bo'ladi. Keyingi darsda qoldiqli bo'lishni o'rganamiz — u ham shu jadvalga tayanadi. Barakalla!`,
          board: [{ type: 'write', text: "Keyingi: qoldiqli bo'lish", color: GRAY }],
        },
      ],
    },
  ],
};
