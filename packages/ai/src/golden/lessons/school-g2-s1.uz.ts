import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** O'nlik — o'nta tayoqchadan bitta bog'lam (ingichka uzun to'rtburchak). */
const ten = (x: number, y = -7) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + 0.6, y],
    [x + 0.6, y + 4],
    [x, y + 4],
  ] as P[],
});
/** Birlik — bitta yolg'iz tayoqcha (kichik doiracha). */
const one = (x: number, y = -5) => ({ type: 'circle' as const, center: [x, y] as P, r: 0.35 });
const tens = (n: number, x0: number) => Array.from({ length: n }, (_, i) => ten(x0 + i));
const ones = (n: number, x0: number, y = -5) => Array.from({ length: n }, (_, i) => one(x0 + i, y));

/** 2-sinf. 100 gacha sonlar: o'nlik va birlik, qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s1',
  locale: 'uz',
  grade: 2,
  plan: {
    title: '100 gacha sonlar',
    objectives: [
      "Ikki xonali sonni o'nlik va birliklarga ajrata oladi: 47 = 40 + 7",
      "O'nliklab sanay oladi va 100 gacha sonlarni taqqoslay oladi",
      'Sondan 1 ta va 10 ta katta yoki kichik sonni topa oladi',
      "Ikki xonali sonlarni o'nlik va birliklar bo'yicha qo'sha va ayira oladi",
      'Javobni teskari amal bilan tekshira oladi',
    ],
    prerequisites: [
      '20 gacha sonlar',
      "10 ichida qo'shish va ayirish",
      "Bir xonali sonlarni qo'shish: 8 + 7 = 15",
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'nta birlik — bitta o'nlik",
        goal: "20 gacha sonlarda o'nlik va birlikni eslash",
        keyPoints: ["10 ta tayoqchani bog'lasak — 1 ta o'nlik", "13 — bu 1 o'nlik va 3 birlik"],
        exampleIdeas: ["10 = 1 o'nlik", '13 = 10 + 3', '16 = 10 + 6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Ko'p narsani qanday tez sanaymiz?",
        goal: "Ko'p tayoqchani bittalab sanash qiyinligini ko'rib, o'nlab bog'lash fikriga kelish",
        keyPoints: [
          'Bittalab sanash uzoq va adashish oson',
          "O'ntadan bog'lasak — tez va aniq: 4 bog'lam va 7 dona = 47",
        ],
        exampleIdeas: ["47 ta tayoqcha: 4 bog'lam va 7 dona"],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "O'nliklab sanaymiz",
        goal: "O'nliklab 100 gacha sanash va sonni bog'lam hamda donalardan yig'ish",
        keyPoints: [
          "10, 20, 30, ..., 100; o'nta o'nlik — bir yuz",
          "4 bog'lam va 7 dona — 47, 7 bog'lam va 4 dona — 74",
          'Raqamlar bir xil, sonlar har xil',
        ],
        exampleIdeas: ['47 va 74', "6 o'nlik 2 birlik = 62"],
      },
      {
        id: 'place-value',
        kind: 'define',
        title: "Xonalar: o'nliklar va birliklar",
        goal: "Xona tushunchasini aniq aytish, xona qo'shiluvchilari va taqqoslash qoidasi",
        keyPoints: [
          "O'ngdagi raqam — birliklar, chapdagi raqam — o'nliklar",
          "58 = 50 + 8 — xona qo'shiluvchilari",
          "Taqqoslashda avval o'nliklar, so'ng birliklar solishtiriladi",
          '1 ta katta: 29 + 1 = 30; 10 ta katta: 34 + 10 = 44',
        ],
        exampleIdeas: ['35 va 53', "60 = 6 o'nlik 0 birlik", '52 > 48', '63 < 67', '71 > 69'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Qo'shish va ayirish: o'nlik o'nlikka, birlik birlikka",
        goal: "Ikki xonali sonlarni qo'shish va ayirish usulini rasm va yozuv bilan ko'rsatish",
        keyPoints: [
          "Sonlarni o'nlik va birliklarga ajratamiz",
          "O'nliklarni o'nliklarga, birliklarni birliklarga qo'shamiz",
          "10 ta birlik yig'ilsa — yangi o'nlik",
          "Ayirishda avval o'nliklarni, keyin birliklarni ayiramiz",
          'Javobni teskari amal bilan tekshiramiz',
        ],
        exampleIdeas: ['34 + 25 = 59', '38 + 27 = 65', '52 − 17 = 35'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: oddiy qo'shish → yangi o'nlik → ayirish → masala → topishmoq",
        keyPoints: [
          "Yangi o'nliksiz qo'shish",
          "Yangi o'nlik hosil bo'ladigan qo'shish",
          "Yaxlit o'nlikdan ayirish",
          'Kitob haqida ikki bosqichli masala',
          "Noma'lum qo'shiluvchini topish",
        ],
        exampleIdeas: [
          '45 + 32 = 77',
          '46 + 28 = 74',
          '70 − 26 = 44',
          '85 − 32 − 27 = 26',
          '? + 26 = 63',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, sababini tushunish",
        keyPoints: [
          '29 dan keyin 210 deb yozish',
          "4 o'nlik 7 birlikni 4 + 7 = 11 deb hisoblash",
          "Yangi o'nlikni unutish: 38 + 27 = 55",
          'Ayirishda kichik birlikdan katta birlikni ayirish: 52 − 17 = 45',
        ],
        exampleIdeas: ['29 + 1 = 30', '40 + 7 = 47', '38 + 27 = 65', '52 − 17 = 35'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy g'oyalarni jamlash va keyingi mavzuga bog'lash",
        keyPoints: [
          "Ikki xonali son o'nliklar va birliklardan tuziladi: 47 — bu 4 ta o'nlik va 7 ta birlik, ya'ni 40 + 7.",
          "Sonlarni taqqoslashda avval o'nliklarni, ular teng bo'lsa, birliklarni solishtiramiz.",
          "Qo'shish va ayirishda o'nlikni o'nlikka, birlikni birlikka qo'shamiz yoki ayiramiz, 10 ta birlik esa bitta yangi o'nlik bo'ladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Birlik} — bitta narsa: bitta tayoqcha, bitta olma. O'nta birlikni birga bog'lasak, bitta \textbf{o'nlik} hosil bo'ladi:
\[ 10 \text{ ta birlik} = 1 \text{ ta o'nlik}. \]
\begin{example}
$13$ ta tayoqcha — bu $1$ ta bog'lam (o'nlik) va yana $3$ ta yolg'iz tayoqcha (birlik): $13 = 10 + 3$.
\end{example}
\begin{example}
$16 = 10 + 6$: $1$ ta o'nlik va $6$ ta birlik.
\end{example}`,
      steps: [
        {
          say: r`Salom, aziz do'stim! Bugun biz yuzgacha sanashni o'rganamiz. Avval eslaylik: qarang, mana o'nta tayoqcha. Ularni bitta bog'lamga bog'lasak, bitta o'nlik hosil bo'ladi.`,
          board: [
            { type: 'write', text: "10 ta birlik = 1 ta o'nlik", color: BLUE },
            { type: 'underline', color: BLUE },
            ...ones(10, -6.5, 2),
            { type: 'line', from: [0, 0.5], to: [0, -1.5], color: RED },
            ten(-0.3, -6),
          ],
        },
        {
          say: r`Endi o'n uchni ko'raylik. O'n uch — bu bitta bog'lam va yana uchta yolg'iz tayoqcha. Ya'ni bitta o'nlik va uchta birlik. Siz qanday o'ylaysiz, o'n oltida nechta o'nlik bor?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$13 = 10 + 3$` },
            { type: 'write', text: r`$1$ o'nlik va $3$ birlik` },
            ten(-4),
            ...ones(3, -1),
          ],
          check: {
            question: r`$16$ sonida nechta o'nlik va nechta birlik bor?`,
            choices: [r`$1$ o'nlik va $6$ birlik`, r`$6$ o'nlik va $1$ birlik`, r`$16$ o'nlik`],
            answerIndex: 0,
            explanation: r`$16 = 10 + 6$: bitta bog'lam (o'nlik) va oltita yolg'iz tayoqcha (birlik).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[tayoqchalar]
Aziz stol ustiga juda ko'p sanoq tayoqchalarini to'kib yubordi. Ularni bittalab sanash uzoq davom etadi va adashib ketish oson.
\end{example}
Agar tayoqchalarni \textbf{o'ntadan bog'lab} chiqsak, sanash juda oson bo'ladi: $4$ ta bog'lam va $7$ ta yolg'iz tayoqcha — jami $47$ ta tayoqcha.`,
      steps: [
        {
          say: r`Endi bir voqea. Aziz stolga juda ko'p tayoqcha to'kib yubordi. Bittalab sanasa — bir, ikki, uch... Uzoq davom etadi, adashib ham ketish mumkin. Qanday qilib tezroq sanasak bo'ladi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nechta tayoqcha bor?', color: BLUE },
            { type: 'line', from: [-6, -2], to: [-4, 1] },
            { type: 'line', from: [-5, -3], to: [-2, -2] },
            { type: 'line', from: [-3, 1], to: [-1, -1] },
            { type: 'line', from: [0, -3], to: [1, 0] },
            { type: 'line', from: [2, 1], to: [4, -1] },
            { type: 'line', from: [3, -3], to: [6, -2] },
            { type: 'line', from: [-6, -5], to: [-3, -6] },
            { type: 'line', from: [-1, -6], to: [1, -4] },
            { type: 'line', from: [3, -6], to: [5, -4] },
            { type: 'write', text: 'Bittalab sanash — uzoq va adashish oson', color: RED },
          ],
        },
        {
          say: r`Aqlli usul bor: tayoqchalarni o'ntadan bog'laymiz! Qarang, to'rtta bog'lam chiqdi va yettita tayoqcha ortib qoldi. Demak, qirq yettita tayoqcha. Bugun shu sirni o'rganamiz.`,
          board: [
            { type: 'write', text: "O'ntadan bog'laymiz!", color: BLUE },
            ...tens(4, -7),
            ...ones(7, -2),
            { type: 'write', text: r`$4$ ta bog'lam va $7$ ta tayoqcha $= 47$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{O'nliklab sanaymiz.} Har bir bog'lamda $10$ ta tayoqcha bor:
\[ 10,\ 20,\ 30,\ 40,\ 50,\ 60,\ 70,\ 80,\ 90,\ 100. \]
O'nta o'nlik — bu \textbf{bir yuz}: $100$.

Sonni bog'lam va yolg'iz tayoqchalardan yig'amiz: $4$ ta bog'lam va $7$ ta tayoqcha — $47$; $7$ ta bog'lam va $4$ ta tayoqcha — $74$.
\begin{remark}
$47$ va $74$ bir xil raqamlardan yozilgan, lekin bular har xil sonlar! Qaysi raqam qaysi o'rinda turgani juda muhim.
\end{remark}`,
      steps: [
        {
          say: r`Keling, bog'lamlar bilan sanaymiz. Bitta bog'lam — o'n, ikkita — yigirma, uchta — o'ttiz... va hokazo. O'nta bog'lam bo'lganda — yuz! O'nta o'nlik bitta yuzni hosil qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'nliklab sanaymiz:", color: BLUE },
            { type: 'write', text: r`$10,\ 20,\ 30,\ 40,\ 50,$` },
            { type: 'write', text: r`$60,\ 70,\ 80,\ 90,\ 100$` },
            { type: 'write', text: r`$10$ ta o'nlik $= 100$ (bir yuz)`, color: RED },
            { type: 'box', color: RED },
            ...tens(10, -7),
          ],
        },
        {
          say: r`Endi qiziq narsa. Chapda to'rtta bog'lam va yettita tayoqcha — qirq yetti. O'ngda yettita bog'lam va to'rtta tayoqcha — yetmish to'rt. Raqamlar bir xil, lekin sonlar butunlay boshqa! Qaysi biri ko'p, qarang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4$ bog'lam, $7$ dona $= 47$` },
            { type: 'write', text: r`$7$ bog'lam, $4$ dona $= 74$` },
            { type: 'write', text: 'Raqamlar bir xil, sonlar har xil!', color: RED },
            { type: 'underline', color: RED },
            ...tens(7, -8),
            ...ones(4, -0.5),
          ],
        },
        {
          say: r`Endi o'zingiz yig'ib ko'ring. Oltita bog'lam va ikkita yolg'iz tayoqcha olsak, qaysi son hosil bo'ladi? Bog'lamlarni o'nliklab sanang, keyin tayoqchalarni qo'shing.`,
          board: [{ type: 'write', text: r`$6$ bog'lam va $2$ dona $= \ ?$`, color: RED }],
          check: {
            question: r`$6$ ta o'nlik va $2$ ta birlikdan qaysi son hosil bo'ladi?`,
            choices: ['$62$', '$26$', '$8$', '$602$'],
            answerIndex: 0,
            explanation: r`$6$ ta o'nlik — bu $60$, yana $2$ ta birlik: $60 + 2 = 62$.`,
          },
        },
      ],
    },
    /* 4. place value (define) */
    {
      materialLatex: r`\begin{definition}
Ikki xonali sonda har bir raqamning o'z o'rni — \textbf{xonasi} bor. O'ngdagi raqam — \textbf{birliklar} xonasida, chapdagi raqam — \textbf{o'nliklar} xonasida turadi.
\end{definition}
\begin{example}
$58$ sonida $5$ ta o'nlik ($50$) va $8$ ta birlik bor:
\[ 58 = 50 + 8. \]
Bu sonning \textbf{xona qo'shiluvchilari} yig'indisi.
\end{example}
Bir xil raqam turli xonada turli qiymatga ega: $35$ dagi $3$ — bu $30$, $53$ dagi $3$ esa — atigi $3$. $6$ ta o'nlik va $0$ ta birlik — bu $60$.
\begin{rule}[taqqoslash]
Avval o'nliklarni solishtiramiz. O'nliklar teng bo'lsa, birliklarni solishtiramiz: $52 > 48$, chunki $5$ o'nlik $4$ o'nlikdan ko'p; $63 < 67$, chunki o'nliklar teng, $3 < 7$.
\end{rule}
\begin{rule}[1 ta va 10 ta katta]
Keyingi son $1$ ta katta: $29 + 1 = 30$. Sondan $10$ ta katta sonni topish uchun o'nliklar raqamini $1$ ga oshiramiz: $34 + 10 = 44$.
\end{rule}`,
      steps: [
        {
          say: r`Endi muhim so'zni o'rganamiz: xona. Ellik sakkiz sonini yozaman. O'ngdagi sakkiz — birliklar xonasida, chapdagi besh — o'nliklar xonasida. Besh o'nlik — bu ellik, demak ellik sakkiz — bu ellik qo'shuv sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xonalar', color: BLUE },
            { type: 'write', text: r`$58$: $5$ — o'nliklar, $8$ — birliklar` },
            { type: 'formula', latex: r`58 = 50 + 8` },
            { type: 'box', color: RED },
            ...tens(5, -7),
            ...ones(4, -1.5, -4.5),
            ...ones(4, -1.5, -6),
          ],
        },
        {
          say: r`Qarang, bir xil raqam har xil joyda har xil qiymatga ega. O'ttiz beshdagi uch — bu o'ttiz, ellik uchdagi uch esa — atigi uch. Oltmish sonida esa birliklar yo'q, shuning uchun u yerga nol yozamiz.`,
          board: [
            { type: 'write', text: r`$35$: $3$ — bu $30$` },
            { type: 'write', text: r`$53$: $3$ — bu $3$` },
            { type: 'write', text: r`$6$ o'nlik va $0$ birlik $= 60$`, color: GREEN },
          ],
        },
        {
          say: r`Sonlarni qanday taqqoslaymiz? Avval o'nliklarga qaraymiz: ellik ikkida beshta o'nlik, qirq sakkizda to'rtta — demak ellik ikki katta. O'nliklar teng bo'lsa, birliklarga qaraymiz. Endi siz yetmish bir va oltmish to'qqizni taqqoslang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Avval o'nliklar, keyin birliklar", color: BLUE },
            { type: 'write', text: r`$52 > 48$, chunki $5 > 4$ (o'nliklar)` },
            { type: 'write', text: r`$63 < 67$: o'nliklar teng, $3 < 7$` },
            { type: 'write', text: r`$29 + 1 = 30$, $\quad 34 + 10 = 44$`, color: GREEN },
            { type: 'write', text: r`$71 \ ? \ 69$`, color: RED },
          ],
          check: {
            question: r`$71$ va $69$ sonlari orasiga qaysi belgi qo'yiladi?`,
            choices: ['$71 > 69$', '$71 < 69$', '$71 = 69$'],
            answerIndex: 0,
            explanation: r`O'nliklarni solishtiramiz: $7 > 6$. Birliklarga qarash shart emas, $71 > 69$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[qo'shish]
Ikki xonali sonlarni qo'shishda \textbf{o'nliklarni o'nliklarga}, \textbf{birliklarni birliklarga} qo'shamiz:
\[ 34 + 25:\quad 30 + 20 = 50,\quad 4 + 5 = 9,\quad 50 + 9 = 59. \]
Agar birliklar yig'indisi $10$ yoki undan ko'p bo'lsa, ulardan \textbf{yangi o'nlik} hosil bo'ladi:
\[ 38 + 27:\quad 30 + 20 = 50,\quad 8 + 7 = 15,\quad 50 + 15 = 65. \]
\end{rule}
\begin{rule}[ayirish]
Avval o'nliklarni, keyin birliklarni ayiramiz:
\[ 52 - 17:\quad 52 - 10 = 42,\quad 42 - 7 = 35. \]
Javobni \textbf{teskari amal} bilan tekshiramiz: $35 + 17 = 52$.
\end{rule}
\begin{enumerate}
\item Sonlarni o'nlik va birliklarga ajrating.
\item O'nliklar bilan o'nliklarni, birliklar bilan birliklarni hisoblang.
\item Natijalarni qo'shing; $10$ ta birlik — bitta yangi o'nlik.
\item Javobni tekshiring.
\end{enumerate}`,
      steps: [
        {
          say: r`Endi qo'shishni o'rganamiz. O'ttiz to'rt — uchta bog'lam va to'rtta tayoqcha. Yigirma besh — ikkita bog'lam va beshta tayoqcha. Bog'lamlarni bog'lamlarga, tayoqchalarni tayoqchalarga qo'shamiz: beshta bog'lam va to'qqizta tayoqcha — ellik to'qqiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$34 + 25$`, color: BLUE },
            { type: 'write', text: r`O'nliklar: $30 + 20 = 50$` },
            { type: 'write', text: r`Birliklar: $4 + 5 = 9$` },
            { type: 'write', text: r`$50 + 9 = 59$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...tens(3, -8),
            ...tens(2, -4.5),
            ...ones(4, -1, -3.5),
            ...ones(5, -1, -6),
          ],
        },
        {
          say: r`Endi qiyinroq: o'ttiz sakkiz qo'shuv yigirma yetti. O'nliklar — ellik. Birliklar: sakkiz qo'shuv yetti — o'n besh! O'nta tayoqcha yangi bog'lamga aylanadi. Shuning uchun ellik qo'shuv o'n besh — oltmish besh.`,
          board: [
            { type: 'write', text: r`$38 + 27$`, color: BLUE },
            { type: 'write', text: r`O'nliklar: $30 + 20 = 50$` },
            { type: 'write', text: r`Birliklar: $8 + 7 = 15$ — yangi o'nlik!`, color: RED },
            { type: 'write', text: r`$50 + 15 = 65$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ayirish ham shunday oson. Ellik ikkidan o'n yettini ayiramiz: avval o'nni ayiramiz — qirq ikki, keyin yettini — o'ttiz besh. Tekshiramiz: o'ttiz besh qo'shuv o'n yetti — ellik ikki. To'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$52 - 17$`, color: BLUE },
            { type: 'write', text: r`$52 - 10 = 42$` },
            { type: 'write', text: r`$42 - 7 = 35$`, color: GREEN },
            { type: 'write', text: r`Tekshiramiz: $35 + 17 = 52$ ✓` },
            { type: 'write', text: "O'nlik — o'nlikka, birlik — birlikka!", color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$45 + 32$.
\end{example}
\begin{solution}
$40 + 30 = 70$, $5 + 2 = 7$, $70 + 7 = 77$.
\end{solution}
\begin{example}
$46 + 28$.
\end{example}
\begin{solution}
$40 + 20 = 60$, $6 + 8 = 14$ — yangi o'nlik. $60 + 14 = 74$.
\end{solution}
\begin{example}
$70 - 26$.
\end{example}
\begin{solution}
$70 - 20 = 50$, $50 - 6 = 44$. Tekshirish: $44 + 26 = 70$.
\end{solution}
\begin{example}[kitob]
Kitobda $85$ bet bor. Malika birinchi kuni $32$ bet, ikkinchi kuni $27$ bet o'qidi. Yana necha bet o'qishi kerak?
\end{example}
\begin{solution}
Ikki kunda: $32 + 27 = 59$ bet. Qoldi: $85 - 59 = 26$ bet ($85 - 50 = 35$, $35 - 9 = 26$).
\end{solution}
\begin{example}[topishmoq]
Qaysi songa $26$ ni qo'shsak, $63$ hosil bo'ladi?
\end{example}
\begin{solution}
Noma'lum son $= 63 - 26$: $63 - 20 = 43$, $43 - 6 = 37$. Tekshirish: $37 + 26 = 63$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: qirq besh qo'shuv o'ttiz ikki. O'nliklar: qirq qo'shuv o'ttiz — yetmish. Birliklar: besh qo'shuv ikki — yetti. Javob — yetmish yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $45 + 32$`, color: BLUE },
            { type: 'write', text: r`$40 + 30 = 70$, $\ 5 + 2 = 7$` },
            { type: 'write', text: r`$70 + 7 = 77$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: qirq olti qo'shuv yigirma sakkiz. O'nliklar — oltmish. Birliklar: olti qo'shuv sakkiz — o'n to'rt, yangi o'nlik chiqdi! Oltmish qo'shuv o'n to'rt — yetmish to'rt. Endi siz bittasini yeching.`,
          board: [
            { type: 'write', text: r`2) $46 + 28$`, color: BLUE },
            { type: 'write', text: r`$40 + 20 = 60$, $\ 6 + 8 = 14$` },
            { type: 'write', text: r`$60 + 14 = 74$`, color: GREEN },
          ],
          check: {
            question: r`$57 + 36$ nechaga teng?`,
            choices: ['$93$', '$83$', '$813$', '$21$'],
            answerIndex: 0,
            explanation: r`$50 + 30 = 80$, $7 + 6 = 13$ — yangi o'nlik. $80 + 13 = 93$.`,
          },
        },
        {
          say: r`Uchinchisi: yetmishdan yigirma oltini ayiramiz. Avval yigirmani ayiramiz — ellik. Keyin oltini — qirq to'rt. Tekshiramiz: qirq to'rt qo'shuv yigirma olti — yetmish. Hammasi joyida!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $70 - 26$`, color: BLUE },
            { type: 'write', text: r`$70 - 20 = 50$` },
            { type: 'write', text: r`$50 - 6 = 44$`, color: GREEN },
            { type: 'write', text: r`Tekshiramiz: $44 + 26 = 70$ ✓` },
          ],
        },
        {
          say: r`To'rtinchisi — masala. Kitobda sakson besh bet bor. Malika birinchi kuni o'ttiz ikki, ikkinchi kuni yigirma yetti bet o'qidi. Avval ikki kunda qancha o'qiganini topamiz — ellik to'qqiz. Keyin sakson beshdan ayiramiz — yigirma olti bet qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Kitob: $85$ bet; $32$ va $27$ bet o'qidi`, color: BLUE },
            { type: 'write', text: r`O'qidi: $32 + 27 = 59$ bet` },
            { type: 'write', text: r`Qoldi: $85 - 59$` },
            { type: 'write', text: r`$85 - 50 = 35$, $\ 35 - 9 = 26$` },
            { type: 'write', text: r`Javob: $26$ bet`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Qutida $64$ ta qalam bor edi. $28$ tasi olindi. Nechta qalam qoldi?`,
            choices: ['$36$', '$44$', '$92$'],
            answerIndex: 0,
            explanation: r`$64 - 20 = 44$, $44 - 8 = 36$. Tekshirish: $36 + 28 = 64$.`,
          },
        },
        {
          say: r`Va oxirgisi — topishmoq. Qaysi songa yigirma oltini qo'shsak, oltmish uch bo'ladi? O'ylab ko'ring: noma'lum sonni topish uchun oltmish uchdan yigirma oltini ayiramiz. O'ttiz yetti chiqdi, tekshiramiz — to'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $\square + 26 = 63$`, color: BLUE },
            { type: 'write', text: r`$\square = 63 - 26$` },
            { type: 'write', text: r`$63 - 20 = 43$, $\ 43 - 6 = 37$` },
            { type: 'write', text: r`Tekshiramiz: $37 + 26 = 63$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$29$ dan keyin $210$ deb yozish \emph{noto'g'ri}. $9$ ta birlikka yana $1$ qo'shilsa, $10$ ta birlik — yangi o'nlik bo'ladi: $29 + 1 = 30$.
\end{remark}
\begin{remark}[2-xato]
«$4$ o'nlik va $7$ birlik»ni $4 + 7 = 11$ deb hisoblash \emph{noto'g'ri}. $4$ ta o'nlik — bu $40$: $40 + 7 = 47$.
\end{remark}
\begin{remark}[3-xato]
Yangi o'nlikni unutish: $38 + 27 = 55$ \emph{noto'g'ri}. $8 + 7 = 15$, shuning uchun $50 + 15 = 65$.
\end{remark}
\begin{remark}[4-xato]
$52 - 17$ da birliklarni teskari ayirish ($7 - 2 = 5$) va $45$ deb yozish \emph{noto'g'ri}. To'g'risi: $52 - 10 = 42$, $42 - 7 = 35$. Tekshirish: $35 + 17 = 52$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolarni ko'raylik. Ba'zilar yigirma to'qqizdan keyin "ikki yuz o'n" deb yozib qo'yishadi. Bu xato! To'qqizta birlikka yana bitta qo'shilsa, o'nta bo'ladi — yangi bog'lam. Demak keyingi son — o'ttiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$29$ dan keyin $210$ ✗`, color: RED },
            { type: 'write', text: r`$29 + 1 = 30$ ✓`, color: GREEN },
            { type: 'write', text: r`$4$ o'nlik $7$ birlik $= 4 + 7 = 11$ ✗`, color: RED },
            { type: 'write', text: r`$4$ o'nlik $7$ birlik $= 40 + 7 = 47$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Yana bir xato: yangi o'nlikni unutish. O'ttiz sakkiz qo'shuv yigirma yettida sakkiz qo'shuv yetti — o'n besh. Kimdir faqat beshni yozib, o'nni yo'qotib qo'yadi va ellik besh chiqaradi. To'g'risi — oltmish besh!`,
          board: [
            { type: 'write', text: r`$38 + 27 = 55$ ✗`, color: RED },
            { type: 'write', text: r`$8 + 7 = 15$: $50 + 15 = 65$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ayirishdagi xato: ellik ikkidan o'n yettini ayirishda ikkidan yettini ayirib bo'lmaydi, shuning uchun kimdir yettidan ikkini ayirib qo'yadi. Bu xato! Avval o'nni, keyin yettini ayiramiz. Endi siz Alining xatosini toping.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$52 - 17 = 45$ ✗`, color: RED },
            { type: 'write', text: r`$52 - 10 = 42$, $42 - 7 = 35$ ✓`, color: GREEN },
            { type: 'write', text: 'Tekshiruv xatoni darrov ushlaydi!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Ali $46 + 37 = 73$ deb yozdi. To'g'ri javob qaysi?`,
            choices: ['$83$', '$73$', '$713$', '$93$'],
            answerIndex: 0,
            explanation: r`$40 + 30 = 70$, $6 + 7 = 13$ — yangi o'nlik. $70 + 13 = 83$. Ali yangi o'nlikni unutgan.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ikki xonali son o'nliklar va birliklardan tuziladi: $47 = 40 + 7$.
\item $10$ ta birlik $= 1$ ta o'nlik, $10$ ta o'nlik $= 100$.
\item Taqqoslash: avval o'nliklar, keyin birliklar.
\item Qo'shish va ayirish: o'nlik o'nlikka, birlik birlikka; javobni teskari amal bilan tekshiramiz.
\end{itemize}
\textbf{Keyingi mavzu:} ko'paytirish va bo'lish — teng guruhlarni tez sanash.`,
      steps: [
        {
          say: r`Bugun ko'p narsani o'rgandik! Ikki xonali son o'nliklar va birliklardan tuziladi. Taqqoslashda avval o'nliklarga qaraymiz. Qo'shish va ayirishda esa o'nlikni o'nlikka, birlikni birlikka qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`47 = 40 + 7` },
            { type: 'write', text: r`$10$ birlik $= 1$ o'nlik, $10$ o'nlik $= 100$` },
            { type: 'write', text: "O'nlik — o'nlikka, birlik — birlikka", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Esingizda bo'lsin: o'nta birlik yig'ilsa — yangi o'nlik. Javobni doim teskari amal bilan tekshiring. Keyingi darsda ko'paytirishni o'rganamiz. Barakalla, bugun juda yaxshi ishladingiz!`,
          board: [
            { type: 'write', text: r`$38 + 27 = 65$, $\ 52 - 17 = 35$`, color: GREEN },
            { type: 'write', text: "Keyin: ko'paytirish va bo'lish" },
          ],
        },
      ],
    },
  ],
};
