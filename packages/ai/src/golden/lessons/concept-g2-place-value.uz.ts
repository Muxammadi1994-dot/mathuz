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
/** An "o'nlik tayoqcha": a column of 10 unit cells (0.6 × 0.5), bottom-left corner at (x, y). */
const bar = (x: number, y: number): A[] => [
  rect(x, y, x + 0.6, y + 5),
  ...range(1, 10).map(
    (k): A => ({ type: 'line', from: [x, y + 0.5 * k], to: [x + 0.6, y + 0.5 * k] }),
  ),
];
const bars = (n: number, x: number, y: number): A[] => range(0, n).flatMap((i) => bar(x + i, y));
/** n unit cubes in two columns, bottom-left corner at (x, y) */
const cubes = (n: number, x: number, y: number): A[] =>
  range(0, n).map((k) => {
    const cx = x + (k % 2) * 0.8;
    const cy = y + Math.floor(k / 2) * 0.8;
    return rect(cx, cy, cx + 0.6, cy + 0.6);
  });
/** the place value table with digits t (tens) and o (ones) */
const table = (t: string, o: string): A[] => [
  rect(-4, 3, 4, -2),
  { type: 'line', from: [0, 3], to: [0, -2] },
  { type: 'line', from: [-4, 1.2], to: [4, 1.2] },
  { type: 'point', at: [-3.4, 1.7], label: "o'nliklar" },
  { type: 'point', at: [0.6, 1.7], label: 'birliklar' },
  { type: 'point', at: [-2, -0.8], label: t },
  { type: 'point', at: [2, -0.8], label: o },
];

/** 2-sinf. Tushuncha darsi: xona birliklari — o'nlik va birlik — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s1',
  conceptId: 'g2-place-value',
  locale: 'uz',
  grade: 2,
  plan: {
    title: "Xona birliklari: o'nlik va birlik",
    objectives: [
      "Ikki xonali sonda har bir raqam nimani bildirishini ayta oladi: 34 = 3 o'nlik 4 birlik",
      "Sonni xona qo'shiluvchilari yig'indisi ko'rinishida yoza oladi: 67 = 60 + 7",
      "Ikki xonali sonlarni avval o'nliklar, keyin birliklar bo'yicha taqqoslay oladi",
      "10 birlikni 1 o'nlikka almashtira oladi: 2 o'nlik 15 birlik = 35",
      "Nolning o'rnini tushuntira oladi: 40 va 4 har xil sonlar",
    ],
    prerequisites: ["O'nlab sanash: 10, 20, …, 100", '20 gacha sonlar'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'nlab sanash",
        goal: "10, 20, …, 100 sonlarini va «o'nlik» so'zini yangilash",
        keyPoints: ["10 ta birlik — 1 o'nlik", "100 — 10 ta o'nlik"],
        exampleIdeas: ["70 da nechta o'nlik?"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Raqamlar bir xil, sonlar har xil',
        goal: "Raqamning joyi muhim ekanini ko'rsatish",
        keyPoints: ['Dilnozada 34 ta, Jasurda 43 ta marka', 'Raqamlar bir xil — kimda ko‘p?'],
        exampleIdeas: ['34 va 43'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tayoqchalar va kubiklar bilan yasaymiz',
        goal: "O'nlik tayoqchalari va birlik kubiklari bilan sonni ko'rsatish",
        keyPoints: ['34 = 3 tayoqcha va 4 kubik', '43 = 4 tayoqcha va 3 kubik'],
        exampleIdeas: ['2 tayoqcha va 6 kubik'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif: birliklar va o'nliklar xonasi",
        goal: "Xona tushunchasi, xona qo'shiluvchilari va nolning vazifasi",
        keyPoints: [
          "O'ngdagi raqam — birliklar, chapdagi — o'nliklar",
          '34 = 30 + 4',
          "10 birlik = 1 o'nlik, shuning uchun bir xonada ko'pi bilan 9",
          "40 — 4 o'nlik va 0 birlik",
        ],
        exampleIdeas: ['58 dagi 5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yoyib yozish, taqqoslash, almashtirish',
        goal: "Xona bo'yicha uchta asosiy ish usuli",
        keyPoints: [
          '67 = 60 + 7',
          "Taqqoslash: avval o'nliklar, keyin birliklar",
          "2 o'nlik 15 birlik = 3 o'nlik 5 birlik = 35",
        ],
        exampleIdeas: ['47 < 52', '63 < 68', "4 o'nlik 12 birlik = 52"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Qutilar → taqqoslash → raqamlardan son tuzish → keyingi son → topishmoq',
        keyPoints: [
          '7 quti va 6 ta qalam',
          '69, 71, 17, 70',
          '3 va 8 raqamlari',
          '59 dan keyin',
          "O'nliklar 3 ta ko'p, yig'indi 9",
        ],
        exampleIdeas: ['76', '71', '83', '60', '63'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "«304» deb yozish, raqamlarni almashtirish, oxirgi raqam bo'yicha taqqoslash",
        keyPoints: ["O'ttiz to'rt = 304 ✗", "4 o'nlik 7 birlik = 74 ✗", '29 > 31 ✗'],
        exampleIdeas: ['To‘g‘ri taqqoslashni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Chapda o'nliklar, o'ngda birliklar",
          '10 birlik = 1 o‘nlik',
          "Taqqoslash o'nliklardan boshlanadi",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`O'nta birlik birgalikda bitta \textbf{o'nlik} bo'ladi. O'nlab sanaymiz:
\[ 10, \ 20, \ 30, \ 40, \ 50, \ 60, \ 70, \ 80, \ 90, \ 100. \]
O'n, yigirma, o'ttiz, qirq, ellik, oltmish, yetmish, sakson, to'qson, yuz. $\ 70$ — bu $7$ ta o'nlik, $\ 100$ — bu $10$ ta o'nlik.`,
      steps: [
        {
          say: r`Salom, do'stim! Doskaga qarang: bu uzun tayoqchada o'nta katak bor. Uni o'nlik tayoqchasi deymiz — unda o'nta birlik birga yashaydi. Bitta tayoqcha — o'n, ikkitasi — yigirma, uchtasi — o'ttiz.`,
          board: [
            { type: 'write', text: "1 tayoqcha = 10 ta birlik = 1 o'nlik", color: BLUE },
            { type: 'write', text: r`$10, \ 20, \ 30$` },
            ...bars(3, -1.5, -2.5),
            { type: 'point', at: [-1.2, -3.3], label: '10' },
            { type: 'point', at: [-0.2, -3.3], label: '20' },
            { type: 'point', at: [0.8, -3.3], label: '30' },
          ],
        },
        {
          say: r`Keling, birga o'nlab yuzgacha sanaymiz: o'n, yigirma, o'ttiz, qirq, ellik, oltmish, yetmish, sakson, to'qson, yuz! Yuz — bu o'nta o'nlik. Qarang, har bir sonning oxirida nol turibdi.`,
          board: [
            { type: 'write', text: r`$10, 20, 30, 40, 50, 60, 70, 80, 90, 100$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$100 = 10$ ta o'nlik` },
          ],
        },
        {
          say: r`Qani, ayting-chi: yetmish sonida nechta o'nlik bor? O'nlab sanab ko'ring va barmoqlaringizni bukib boring.`,
          board: [{ type: 'write', text: r`$70$ — nechta o'nlik?`, color: RED }],
          check: {
            question: r`$70$ sonida nechta o'nlik bor?`,
            choices: ['$7$', '$70$', '$10$', '$17$'],
            answerIndex: 0,
            explanation: r`O'n, yigirma, …, yetmish — yettita o'nlik: $70 = 7 \cdot 10$. ($70$ — bu birliklar soni, $10$ — bitta o'nlikdagi birliklar.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Dilnozada $34$ ta marka, Jasurda $43$ ta marka bor. Ikkala sonda ham $3$ va $4$ raqamlari bor. Kimda marka ko'p?
\end{example}
Raqamlar bir xil, lekin sonlar har xil. Demak, raqamning \emph{qaysi joyda} turgani muhim.`,
      steps: [
        {
          say: r`Bir qiziq voqea. Dilnozada o'ttiz to'rtta marka, Jasurda qirq uchta marka bor. Ikkalasining sonida ham uch va to'rt raqamlari bor. Dilnoza: «Markalarimiz teng!» — deydi. Rostdanmi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Dilnoza: $34$ ta marka`, color: BLUE },
            { type: 'write', text: r`Jasur: $43$ ta marka`, color: BLUE },
            { type: 'write', text: 'Raqamlar bir xil — sonlar tengmi?', color: RED },
          ],
        },
        {
          say: r`Yo'q, teng emas! Raqamlar bir xil, lekin ular turgan joy har xil. Sonda raqamlar kinoteatrdagi o'rindiqlarga o'xshaydi: chapdagi o'rindiq bir xil ma'noni, o'ngdagisi boshqa ma'noni beradi. Bugun shu o'rindiqlar sirini ochamiz.`,
          board: [
            { type: 'write', text: 'Raqamning joyi muhim!', color: RED },
            { type: 'underline', color: RED },
            rect(-4, 2, -0.5, -1),
            rect(0.5, 2, 4, -1),
            { type: 'point', at: [-2.25, 0.2], label: '?' },
            { type: 'point', at: [2.25, 0.2], label: '?' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`O'nlik tayoqchalari va birlik kubiklari bilan sonlarni yasaymiz.
\begin{itemize}
\item $34$: $\ 3$ ta tayoqcha va $4$ ta kubik — $30 + 4$.
\item $43$: $\ 4$ ta tayoqcha va $3$ ta kubik — $40 + 3$.
\end{itemize}
$43$ da tayoqcha ko'p, shuning uchun $43 > 34$.`,
      steps: [
        {
          say: r`Dilnozaning markalarini yasaymiz. O'ttiz to'rt — bu uchta o'nlik tayoqcha va to'rtta alohida kubik. O'n, yigirma, o'ttiz — va yana bir, ikki, uch, to'rt. O'ttiz to'rt! Raqam uch tayoqchalar sonini, raqam to'rt kubiklar sonini ko'rsatyapti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$34$: $3$ tayoqcha va $4$ kubik`, color: BLUE },
            { type: 'write', text: r`$34 = 30 + 4$` },
            ...bars(3, -6, -3),
            ...cubes(4, -2, -3),
          ],
        },
        {
          say: r`Endi Jasurniki: qirq uch — to'rtta tayoqcha va uchta kubik. Taqqoslang: Jasurda tayoqchalar ko'p! Bitta tayoqcha o'nta kubikka teng, uni bir nechta ortiqcha kubik yengolmaydi. Demak, qirq uch o'ttiz to'rtdan katta. Jasurda marka ko'p.`,
          board: [
            { type: 'write', text: r`$43$: $4$ tayoqcha va $3$ kubik`, color: BLUE },
            { type: 'write', text: r`$43 = 40 + 3$` },
            { type: 'write', text: r`$43 > 34$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(4, -6, -3),
            ...cubes(3, -1, -3),
          ],
        },
        {
          say: r`Endi siz o'qing. Doskada ikkita tayoqcha va oltita kubik. Bu qaysi son?`,
          board: [
            { type: 'write', text: 'Bu qaysi son?', color: RED },
            ...bars(2, -4, -3),
            ...cubes(6, -1, -3),
          ],
          check: {
            question: 'Ikkita tayoqcha va oltita kubik — bu qaysi son?',
            choices: ['$26$', '$62$', '$8$', '$206$'],
            answerIndex: 0,
            explanation: r`$2$ o'nlik va $6$ birlik: $20 + 6 = 26$. ($62$ — raqamlar almashib ketgan, $8 = 2 + 6$ — tayoqcha bitta birlik deb sanalgan, $206$ — «yigirma» va «olti» yonma-yon yozilgan.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Ikki xonali sonda \textbf{o'ngdagi} raqam \textbf{birliklar} xonasini, \textbf{chapdagi} raqam \textbf{o'nliklar} xonasini bildiradi. $34$ da: $3$ ta o'nlik va $4$ ta birlik.
\end{definition}
\begin{rule}
Son xona qo'shiluvchilarining yig'indisiga teng: $\ 34 = 30 + 4$, $\ 58 = 50 + 8$.
\end{rule}
\textbf{Nega bir xonada $9$ dan katta raqam bo'lmaydi?} Chunki $10$ ta birlik yig'ilishi bilan ular bitta o'nlikka aylanadi va chap xonaga o'tadi.

\textbf{Nolning vazifasi.} $40$ — bu $4$ ta o'nlik va $0$ ta birlik. Nol birliklar xonasini band qilib turadi: u bo'lmasa, $4$ qolardi — bu butunlay boshqa son.`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Ikki xonali sonda o'ngdagi raqam — birliklar xonasi, chapdagi raqam — o'nliklar xonasi. Jadval chizamiz: chap ustun — o'nliklar, o'ng ustun — birliklar. O'ttiz to'rtda o'nliklar ustunida uch, birliklar ustunida to'rt. Demak, o'ttiz to'rt — o'ttiz qo'shuv to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Chapda — o'nliklar, o'ngda — birliklar", color: BLUE },
            { type: 'write', text: r`$34 = 30 + 4$`, color: GREEN },
            { type: 'box', color: RED },
            ...table('3', '4'),
          ],
        },
        {
          say: r`Nega birliklar xonasida to'qqizdan katta raqam bo'lmaydi? Qarang: o'nta kubikni ustma-ust qo'ysak, xuddi bitta tayoqchaning o'zi bo'ladi. O'nta birlik yig'ilishi bilan ular bitta o'nlikka aylanib, chap xonaga ko'chib o'tadi.`,
          board: [
            { type: 'write', text: "10 ta birlik = 1 o'nlik", color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: "Bir xonada ko'pi bilan 9" },
            ...bar(-2, -3),
            ...range(0, 10).map((k): A => rect(1, -3 + 0.5 * k, 1.6, -2.5 + 0.5 * k)),
            { type: 'point', at: [-0.8, -0.5], label: '=' },
          ],
        },
        {
          say: r`Endi nol haqida. Qirq — bu to'rtta o'nlik va birorta ham birlik yo'q. Birliklar xonasida nol turibdi. Nolni o'chirib qo'ysak, to'rt qoladi — to'rtta kubik xolos! Nol kichkina, lekin joyni qo'riqlab turadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$40$ — $4$ o'nlik va $0$ birlik`, color: BLUE },
            { type: 'write', text: r`$40 \ne 4$`, color: RED },
            ...table('4', '0'),
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ellik sakkiz sonida besh raqami nimani bildiradi?`,
          board: [{ type: 'write', text: r`$58$: $5$ nimani bildiradi?`, color: RED }],
          check: {
            question: r`$58$ sonida $5$ raqami nimani bildiradi?`,
            choices: ['5 ta birlik', "5 ta o'nlik", '58 ta birlik', '5 ta yuzlik'],
            answerIndex: 1,
            explanation: r`$5$ chapda — o'nliklar xonasida turibdi: $58 = 50 + 8$, ya'ni $5$ ta o'nlik va $8$ ta birlik. Ikki xonali sonda yuzliklar yo'q.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[Uchta usul]
\begin{enumerate}
\item \textbf{Yoyib yozish:} $67 = 60 + 7$; $\ 8$ o'nlik $3$ birlik $= 83$.
\item \textbf{Taqqoslash:} avval o'nliklarni taqqoslaymiz; ular teng bo'lsa — birliklarni. $47 < 52$ (chunki $4 < 5$), $\ 63 < 68$ (o'nliklar teng, $3 < 8$).
\item \textbf{Almashtirish:} $10$ birlikni $1$ o'nlikka almashtiramiz: $2$ o'nlik $15$ birlik $= 3$ o'nlik $5$ birlik $= 35$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Birinchi usul — sonni yoyib yozish. Oltmish yetti — oltmish qo'shuv yetti. Teskarisi ham bor: sakkizta o'nlik va uchta birlik — sakson uch. Shunchaki o'nliklar raqamini chapga, birliklar raqamini o'ngga yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Yoyib yozish', color: BLUE },
            { type: 'write', text: r`$67 = 60 + 7$` },
            { type: 'write', text: r`$8$ o'nlik $3$ birlik $= 83$` },
          ],
        },
        {
          say: r`Ikkinchi usul — taqqoslash. Qirq yetti va ellik ikki: avval o'nliklarga qaraymiz. To'rt beshdan kichik — demak, qirq yetti kichik, birliklarga qarash ham shart emas. Oltmish uch va oltmish sakkiz: o'nliklar teng, endi birliklarga qaraymiz — uch sakkizdan kichik.`,
          board: [
            { type: 'write', text: "2) Taqqoslash: avval o'nliklar", color: BLUE },
            { type: 'write', text: r`$47 < 52$, chunki $4 < 5$` },
            { type: 'write', text: r`$63 < 68$: o'nliklar teng, $3 < 8$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi usul — almashtirish. Bizda ikkita tayoqcha va o'n beshta kubik bor. O'n besh kubikdan o'ntasini yig'ib, bitta yangi tayoqcha qilamiz. Endi uchta tayoqcha va beshta kubik — o'ttiz besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "3) 10 birlik → 1 o'nlik", color: BLUE },
            { type: 'write', text: r`$2$ o'nlik $15$ birlik` },
            { type: 'write', text: r`$= 3$ o'nlik $5$ birlik $= 35$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...bars(2, -6, -4),
            ...cubes(15, -2.5, -4),
            rect(-2.7, -4.2, -0.9, -0.1),
          ],
        },
        {
          say: r`Endi siz almashtiring: to'rtta o'nlik va o'n ikkita birlik. O'n ikki birlikdan o'ntasi yangi o'nlik bo'ladi. Qaysi son chiqadi?`,
          board: [{ type: 'write', text: r`$4$ o'nlik $12$ birlik $= \ ?$`, color: RED }],
          check: {
            question: r`$4$ o'nlik va $12$ birlik — bu qaysi son?`,
            choices: ['$52$', '$412$', '$16$', '$42$'],
            answerIndex: 0,
            explanation: r`$12$ birlik $= 1$ o'nlik $2$ birlik. Jami $5$ o'nlik $2$ birlik $= 52$ (yoki $40 + 12 = 52$). ($412$ — yonma-yon yozilgan, $16 = 4 + 12$, $42$ — o'nta birlik yo'qolgan.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Har bir qutida $10$ tadan qalam bor. $7$ ta quti va yana $6$ ta alohida qalam bor. Jami nechta qalam?
\end{example}
\begin{solution}
$7$ o'nlik $6$ birlik $= 76$ ta qalam.
\end{solution}
\begin{example}
$69$, $71$, $17$, $70$ sonlarining eng kattasini toping.
\end{example}
\begin{solution}
Eng ko'p o'nlik — $7$ ta: $71$ va $70$. Birliklari: $1 > 0$. Eng kattasi — $71$.
\end{solution}
\begin{example}
$3$ va $8$ raqamlaridan (har birini bir marta ishlatib) eng katta ikki xonali sonni tuzing.
\end{example}
\begin{solution}
Katta raqamni o'nliklar xonasiga qo'yamiz: $83$. (Eng kichigi — $38$.)
\end{solution}
\begin{example}
$59$ dan keyin keladigan sonni toping.
\end{example}
\begin{solution}
$9$ birlikka $1$ qo'shilsa, $10$ birlik — yangi o'nlik bo'ladi: $5$ o'nlik $+ 1$ o'nlik $= 6$ o'nlik, $\ 60$.
\end{solution}
\begin{example}
Ikki xonali sonning o'nliklari birliklaridan $3$ ta ko'p, raqamlarining yig'indisi esa $9$ ga teng. Bu qaysi son?
\end{example}
\begin{solution}
Yig'indisi $9$ bo'lgan raqam juftlarini tekshiramiz: $9$ va $0$, $8$ va $1$, $7$ va $2$, $6$ va $3$, $5$ va $4$. Ayirmasi $3$ bo'lgani — $6$ va $3$. O'nliklar ko'p, demak son — $63$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: har bir qutida o'ntadan qalam, yettita quti va yana oltita alohida qalam. Har bir quti — bitta o'nlik. Yetti o'nlik va olti birlik — yetmish olti ta qalam.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7$ quti (har birida $10$) va $6$ qalam`, color: BLUE },
            { type: 'write', text: r`$7$ o'nlik $6$ birlik $= 76$`, color: GREEN },
            ...range(0, 7).map((i): A => rect(-7 + 1.4 * i, -1, -6 + 1.4 * i, 2)),
            ...range(0, 6).map(
              (i): A => ({
                type: 'line',
                from: [3.2 + 0.6 * i, -1],
                to: [3.2 + 0.6 * i, 2],
                color: BLUE,
              }),
            ),
          ],
        },
        {
          say: r`Ikkinchisi: oltmish to'qqiz, yetmish bir, o'n yetti va yetmish. Qaysi biri eng katta? Avval o'nliklarga qarang, kerak bo'lsa — birliklarga.`,
          board: [
            { type: 'write', text: r`2) $69, \ 71, \ 17, \ 70$ — eng kattasi?`, color: BLUE },
          ],
          check: {
            question: 'Eng katta sonni toping.',
            choices: ['$69$', '$71$', '$17$', '$70$'],
            answerIndex: 1,
            explanation: r`O'nliklari: $6$, $7$, $1$, $7$. Eng ko'p — $7$ ta: $71$ va $70$. Birliklari $1 > 0$, demak $71$ eng katta. ($69$ da birliklar ko'p, lekin o'nliklar kam; $17$ da o'nlik bitta xolos.)`,
          },
        },
        {
          say: r`Uchinchisi: uch va sakkiz raqamlarining har biridan bir marta foydalanib, eng katta ikki xonali sonni tuzing. Maslahat: qaysi xona «qimmatroq» — o'nliklarmi yoki birliklar?`,
          board: [{ type: 'write', text: r`3) $3$ va $8$ dan eng katta son`, color: BLUE }],
          check: {
            question: r`$3$ va $8$ raqamlaridan tuzilgan eng katta ikki xonali son:`,
            choices: ['$83$', '$38$', '$11$', '$88$'],
            answerIndex: 0,
            explanation: r`Katta raqam $8$ o'nliklar xonasiga: $83 = 80 + 3$. $38$ — eng kichigi; $11 = 3 + 8$ — yig'indi; $88$ da $8$ ikki marta ishlatilgan, $3$ esa yo'q.`,
          },
        },
        {
          say: r`To'rtinchisi: ellik to'qqizdan keyin qaysi son keladi? Ellik to'qqiz — besh o'nlik va to'qqiz birlik. Yana bitta birlik qo'shsak, birliklar o'nta bo'ladi. Ular nima bo'ladi?`,
          board: [{ type: 'write', text: r`4) $59 + 1 = \ ?$`, color: BLUE }],
          check: {
            question: r`$59$ dan keyin keladigan son:`,
            choices: ['$60$', '$510$', '$50$', '$69$'],
            answerIndex: 0,
            explanation: r`$9 + 1 = 10$ birlik — bu yangi o'nlik: $5 + 1 = 6$ o'nlik va $0$ birlik, ya'ni $60$. ($510$ — «besh» va «o'n» yonma-yon yozilgan; $50$ — oldingi o'nlik; $69$ — o'nta qo'shilgan.)`,
          },
        },
        {
          say: r`Va topishmoq! Ikki xonali sonning o'nliklari birliklaridan uchta ko'p, raqamlari qo'shilsa esa to'qqiz bo'ladi. Yig'indisi to'qqiz bo'lgan juftlarni tartib bilan yozib chiqamiz: to'qqiz va nol, sakkiz va bir, yetti va ikki, olti va uch, besh va to'rt. Qaysi juftda farq uchga teng?`,
          board: [
            { type: 'write', text: r`5) O'nliklar birliklardan $3$ ta ko'p,`, color: BLUE },
            { type: 'write', text: r`raqamlar yig'indisi $9$`, color: BLUE },
            { type: 'write', text: r`$9{+}0, \ 8{+}1, \ 7{+}2, \ 6{+}3, \ 5{+}4$` },
          ],
          check: {
            question: 'Bu qaysi son?',
            choices: ['$63$', '$36$', '$93$', '$54$'],
            answerIndex: 0,
            explanation: r`$6 + 3 = 9$ va $6 - 3 = 3$, o'nliklar ko'p — $63$. $36$ da birliklar ko'p; $93$ da yig'indi $12$; $54$ da farq $1$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«O'ttiz to'rt»ni eshitganicha «$304$» deb yozish. $304$ — uch xonali, juda katta son! $\ 30 + 4 = 34$: o'nliklar raqami $3$, birliklar raqami $4$.
\end{remark}
\begin{remark}[2-xato]
Raqamlarni almashtirib yozish: $4$ o'nlik $7$ birlik — «$74$» \emph{noto'g'ri}, to'g'risi $47$. O'nliklar doim chapda!
\end{remark}
\begin{remark}[3-xato]
Oxirgi raqam bo'yicha taqqoslash: «$29 > 31$, chunki $9 > 1$» — \emph{noto'g'ri}. Avval o'nliklar: $2 < 3$, demak $29 < 31$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi: «o'ttiz to'rt» deganda o'ttizni yozib, yoniga to'rtni qo'shib qo'yish — uch yuz to'rt chiqadi! Bu juda katta son. O'ttiz to'rtda bor-yo'g'i ikkita raqam: uch va to'rt. Ikkinchi xato — raqamlarni almashtirish: to'rt o'nlik yetti birlik — qirq yetti, yetmish to'rt emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`O'ttiz to'rt $= 304$ ✗`, color: RED },
            { type: 'write', text: r`To'g'ri: $30 + 4 = 34$`, color: GREEN },
            { type: 'write', text: r`$4$ o'nlik $7$ birlik $= 74$ ✗`, color: RED },
            { type: 'write', text: r`To'g'ri: $47$ — o'nliklar chapda`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — oxirgi raqamga qarab taqqoslash. «Yigirma to'qqiz katta, chunki to'qqiz birdan katta» — bu xato! Yigirma to'qqizda ikkita tayoqcha, o'ttiz birda uchta. Bitta tayoqcha o'nta kubikka teng, to'qqizta kubik uni yengolmaydi. Avval o'nliklar!`,
          board: [
            { type: 'write', text: r`$29 > 31$ ✗`, color: RED },
            { type: 'write', text: r`$2 < 3$ o'nlik $\Rightarrow 29 < 31$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...bars(2, -7, -4),
            ...cubes(9, -4.6, -4),
            ...bars(3, 1, -4),
            ...cubes(1, 4.4, -4),
          ],
        },
        {
          say: r`Siz hakam bo'ling: qaysi taqqoslash to'g'ri yozilgan?`,
          board: [{ type: 'write', text: 'Qaysi taqqoslash to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi taqqoslash to‘g‘ri?',
            choices: ['$29 > 31$', '$58 < 49$', '$70 < 67$', '$46 < 64$'],
            answerIndex: 3,
            explanation: r`$46$ da $4$ o'nlik, $64$ da $6$ o'nlik: $4 < 6$, demak $46 < 64$ ✓. Qolganlari xato: $29 < 31$, $\ 58 > 49$, $\ 70 > 67$ — hammasida oxirgi raqamga qarab adashilgan.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ikki xonali sonda chapdagi raqam — o'nliklar, o'ngdagi — birliklar: $34 = 30 + 4$.
\item $10$ ta birlik $= 1$ o'nlik; shuning uchun bir xonada ko'pi bilan $9$ turadi.
\item Nol bo'sh xonani band qiladi: $40 \ne 4$.
\item Taqqoslash: avval o'nliklar, ular teng bo'lsa — birliklar.
\end{itemize}
\textbf{Keyingi mavzu:} $100$ ichida qo'shish va ayirish — o'nliklarni o'nliklarga, birliklarni birliklarga qo'shamiz.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ikki xonali sonda chapdagi raqam o'nliklarni, o'ngdagi raqam birliklarni bildiradi. O'nta birlik — bitta o'nlik. Nol bo'sh xonani qo'riqlaydi. Sonlarni taqqoslaganda avval o'nliklarga qaraymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$34 = 30 + 4$: $3$ o'nlik, $4$ birlik` },
            { type: 'write', text: r`$10$ birlik $= 1$ o'nlik` },
            { type: 'write', text: r`$40 \ne 4$` },
            { type: 'write', text: "Taqqoslash: avval o'nliklar", color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu bilim keyingi darsda juda kerak bo'ladi: yuzgacha qo'shish va ayirishda o'nliklarni o'nliklarga, birliklarni birliklarga qo'shamiz. Bugun juda yaxshi ishladingiz, barakalla!`,
          board: [{ type: 'write', text: "Keyingi: 100 ichida qo'shish va ayirish", color: GRAY }],
        },
      ],
    },
  ],
};
