import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 7-sinf. Tushuncha darsi: chiziqli funksiya y = kx + b va uning grafigi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s3',
  conceptId: 'sat-alg-linear-func',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Chiziqli funksiya va uning grafigi',
    objectives: [
      'y = kx + b funksiyada k va b ning ma’nosini tushuntiradi',
      "Grafikni ikki nuqta bo'yicha yasaydi va o'qlar bilan kesishish nuqtalarini topadi",
      "Ikki nuqta bo'yicha to'g'ri chiziq tenglamasini tuzadi",
      'Parallellik shartini va ikki grafik kesishish nuqtasini topishni qo‘llaydi',
    ],
    prerequisites: [
      'Koordinata tekisligi',
      'Bir noma’lumli chiziqli tenglama',
      'Funksiya qiymatini hisoblash',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: nuqta va funksiya qiymati',
        goal: 'Koordinatalar bo‘yicha nuqta qo‘yish va formula bo‘yicha qiymat hisoblashni yangilash',
        keyPoints: ['(2; 3): avval x, keyin y', 'y = 2x + 1, x = 3 → y = 7'],
        exampleIdeas: ['y = 3x − 2, x = −1 → −5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Taksi narxi',
        goal: "Bir tekis o'zgaradigan miqdorni ko'rsatish",
        keyPoints: ["O'tirish 5 ming, har km 2 ming so'm", 'y = 2x + 5', 'Jadval: 5, 7, 9, 11'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Nuqtalar bir chiziqda yotadi',
        goal: "Jadval nuqtalarini qo'yib, grafik to'g'ri chiziq ekanini va k, b ning rolini payqash",
        keyPoints: [
          'y = 2x + 1: (−2; −3), (0; 1), (1; 3), (2; 5)',
          'x bittaga ortsa, y k taga ortadi',
          '(0; b) — Oy bilan kesishish',
        ],
        exampleIdeas: ['y = −x + 3'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va xossalar",
        goal: "Chiziqli funksiya ta'rifi, grafigi to'g'ri chiziq ekanini asoslash, k ning ishorasi, parallellik",
        keyPoints: [
          'y = kx + b',
          '(y₂ − y₁)/(x₂ − x₁) = k — doim bir xil',
          'k > 0 o‘sadi, k < 0 kamayadi, k = 0 — gorizontal',
          'k₁ = k₂, b₁ ≠ b₂ — parallel',
        ],
        exampleIdeas: ['y = 0,5x + 2 va y = 0,5x − 1'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Ikki nuqta bo'yicha tenglama",
        goal: 'k = (y₂ − y₁)/(x₂ − x₁), b = y₁ − kx₁',
        keyPoints: ['Grafik uchun ikki nuqta yetarli', 'A(1; 3), B(3; 7) → y = 2x + 1'],
        exampleIdeas: ['(0; −1), (2; 5) → y = 3x − 1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Grafik yasash → kesishish nuqtasi → taksi → parallel to'g'ri chiziq → uchburchak yuzi",
        keyPoints: [
          'y = −2x + 4',
          'y = 2x − 1 va y = −x + 5',
          "y = 2x + 5: 12 km va 35 ming so'm",
          'y = 3x − 2 ga parallel, (1; 7) orqali',
          'y = −2x + 6 va o‘qlar: yuz',
        ],
        exampleIdeas: ['(0; 4), (2; 0)', '(2; 3)', '29 ming; 15 km', 'y = 3x + 4', 'S = 9'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'k va b ni adashtirish, Oy bilan kesishishni noto‘g‘ri yozish, k ni teskari hisoblash',
        keyPoints: [
          'y = 5 − 3x: k = −3, b = 5',
          'Oy bilan kesishish (0; b), (b; 0) emas',
          'k = Δy/Δx, Δx/Δy emas',
        ],
        exampleIdeas: ['y = 4 − 2x'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Chiziqli funksiyani jamlash',
        keyPoints: [
          "y = kx + b grafigi — to'g'ri chiziq.",
          'k — burchak koeffitsiyenti: x bittaga ortganda y ning o‘zgarishi.',
          'b — Oy o‘qi bilan kesishish nuqtasining ordinatasi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Koordinata tekisligida har bir nuqta ikki son bilan beriladi: $(x; y)$ — avval abssissa, keyin ordinata. Masalan, $(2; 3)$ nuqta koordinatalar boshidan $2$ birlik o'ngda va $3$ birlik yuqorida.

Funksiya formula bilan berilsa, $x$ ning har bir qiymatiga $y$ ning bitta qiymati mos keladi: $y = 2x + 1$ da $x = 3$ bo'lsa, $y = 2 \cdot 3 + 1 = 7$.`,
      steps: [
        {
          say: r`Salom! Bugun algebraning eng muhim funksiyalaridan biri — chiziqli funksiya bilan tanishamiz. Avval koordinata tekisligini eslaylik. Har bir nuqta ikki son bilan beriladi: avval iks, keyin igrek. Ikki, uch nuqtasi — ikki birlik o'ngga va uch birlik yuqoriga.`,
          board: [
            { type: 'write', text: r`Nuqta $(x; y)$`, color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: '(2; 3)' },
            { type: 'point', at: [-3, 1], label: '(−3; 1)' },
            { type: 'line', from: [2, 0], to: [2, 3], color: GRAY },
            { type: 'line', from: [0, 3], to: [2, 3], color: GRAY },
          ],
        },
        {
          say: r`Funksiya — bu qoida: har bir iksga bitta igrek mos keladi. Igrek teng ikki iks qo'shuv bir. Iks uch bo'lsa, ikki karra uch — olti, qo'shuv bir — yetti. Demak, uch, yetti nuqtasi shu funksiyaga tegishli.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 2x + 1$`, color: BLUE },
            { type: 'write', text: r`$x = 3$: $\ y = 2 \cdot 3 + 1 = 7$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Igrek teng uch iks ayiruv ikki funksiyasida iks minus bir bo'lsa, igrek nechaga teng? Minus ishorasiga ehtiyot bo'ling.`,
          board: [{ type: 'write', text: r`$y = 3x - 2$, $\ x = -1$: $\ y = \ ?$`, color: RED }],
          check: {
            question: r`$y = 3x - 2$ funksiyaning $x = -1$ dagi qiymati:`,
            choices: ['$-5$', '$1$', '$-1$', '$5$'],
            answerIndex: 0,
            explanation: r`$y = 3 \cdot (-1) - 2 = -3 - 2 = -5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Taksida o'tirish narxi $5$ ming so'm, har bir kilometr uchun yana $2$ ming so'm to'lanadi. $x$ km yo'l narxi $y$ (ming so'm) qanday formula bilan ifodalanadi?
\end{example}
$y = 2x + 5$. Jadval:
\begin{center}
\begin{tabular}{ccccc}
$x$ (km) & $0$ & $1$ & $2$ & $3$ \\
$y$ (ming so'm) & $5$ & $7$ & $9$ & $11$
\end{tabular}
\end{center}
Har bir kilometrda narx bir xil — $2$ ming so'mga ortadi. Bunday bir tekis o'zgarishni \textbf{chiziqli funksiya} ifodalaydi.`,
      steps: [
        {
          say: r`Endi hayotiy misol. Taksiga o'tirishning o'zi besh ming so'm, har kilometr uchun yana ikki ming so'm. Iks kilometr yo'l narxi qancha? Ikki karra iks qo'shuv besh. Jadval tuzamiz: nol kilometr — besh ming, bir — yetti, ikki — to'qqiz, uch — o'n bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taksi narxi', color: BLUE },
            { type: 'formula', latex: r`y = 2x + 5` },
            { type: 'write', text: r`$x$: $\ 0,\ 1,\ 2,\ 3$ km` },
            { type: 'write', text: r`$y$: $\ 5,\ 7,\ 9,\ 11$ ming so'm` },
          ],
        },
        {
          say: r`Qarang: har kilometrda narx bir xil — ikki mingga ortadi. Boshlang'ich besh ming esa yo'l bo'lmasa ham to'lanadi. Mana shunday bir tekis o'zgarish chiziqli funksiya deyiladi. Uning grafigi qanday ko'rinishda, ikki va besh sonlari grafikda nimani anglatadi — shuni bilib olamiz.`,
          board: [
            { type: 'write', text: r`Har km: $+2$ — bir tekis o'sish`, color: GREEN },
            { type: 'write', text: r`$5$ — boshlang'ich narx`, color: GREEN },
            { type: 'write', text: 'Grafigi qanday?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$y = 2x + 1$ funksiya uchun jadval tuzamiz va nuqtalarni koordinata tekisligiga qo'yamiz:
\begin{center}
\begin{tabular}{ccccc}
$x$ & $-2$ & $0$ & $1$ & $2$ \\
$y$ & $-3$ & $1$ & $3$ & $5$
\end{tabular}
\end{center}
Barcha nuqtalar bitta to'g'ri chiziqda yotadi. $x$ bittaga ortganda $y$ har safar $2$ ga ortadi — bu $x$ oldidagi son. $x = 0$ da $y = 1$ — grafik $Oy$ o'qini $(0; 1)$ nuqtada kesadi, bu ozod had. $y = -x + 3$ da esa $x$ bittaga ortganda $y$ bittaga kamayadi, grafik $(0; 3)$ dan o'tadi.`,
      steps: [
        {
          say: r`Keling, grafikni o'zimiz chizamiz. Igrek teng ikki iks qo'shuv bir. Jadval: minus ikkida minus uch, nolda bir, birda uch, ikkida besh. Nuqtalarni qo'yaman. Qarang — ularning hammasi bitta to'g'ri chiziqda yotibdi! Chizg'ich bilan tutashtiraman.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [-2, -3], label: '(−2; −3)' },
            { type: 'point', at: [0, 1], label: '(0; 1)' },
            { type: 'point', at: [1, 3], label: '(1; 3)' },
            { type: 'point', at: [2, 5], label: '(2; 5)' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'write', text: r`$y = 2x + 1$`, color: BLUE },
          ],
        },
        {
          say: r`Endi ikki narsani payqang. Birinchisi: iks bittaga ortsa, igrek har safar ikkiga ortadi — bu iks oldidagi son. Kulrang zinapoyaga qarang: bir qadam o'ngga, ikki qadam yuqoriga. Ikkinchisi: iks nol bo'lganda igrek bir — grafik igrek o'qini nol, bir nuqtada kesadi, bu qo'shiladigan son. Igrek teng minus iks qo'shuv uch grafigi esa pastga tushadi.`,
          board: [
            { type: 'line', from: [0, 1], to: [1, 1], color: GRAY },
            { type: 'line', from: [1, 1], to: [1, 3], color: GRAY },
            { type: 'plot', expr: '-x + 3', color: RED },
            { type: 'write', text: r`$x$: $+1$ → $y$: $+2$ (ko'k)`, color: BLUE },
            { type: 'write', text: r`$y = -x + 3$: $\ x$: $+1$ → $y$: $-1$`, color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz. Igrek teng ikki iks qo'shuv bir grafigi igrek o'qini qaysi nuqtada kesadi? Igrek o'qidagi har bir nuqtada iks nimaga teng ekanini eslang.`,
          board: [{ type: 'write', text: r`$y = 2x + 1$ va $Oy$: kesishish?`, color: RED }],
          check: {
            question: r`$y = 2x + 1$ grafigi $Oy$ o'qini qaysi nuqtada kesadi?`,
            choices: [r`$(1; 0)$`, r`$(0; 1)$`, r`$(0; 2)$`, r`$(-0{,}5; 0)$`],
            answerIndex: 1,
            explanation: r`$Oy$ o'qida $x = 0$: $\ y = 2 \cdot 0 + 1 = 1$, nuqta $(0; 1)$. $\ (-0{,}5; 0)$ — $Ox$ o'qi bilan kesishish nuqtasi.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$y = kx + b$ ko'rinishidagi funksiya \textbf{chiziqli funksiya} deyiladi ($k$, $b$ — sonlar). $k$ — \textbf{burchak koeffitsiyenti}, $b$ — ozod had.
\end{definition}
\begin{theorem}
Chiziqli funksiya grafigi — to'g'ri chiziq.
\end{theorem}
\textit{Asoslash.} Grafikning istalgan ikki nuqtasi $(x_1; y_1)$ va $(x_2; y_2)$ uchun $y_2 - y_1 = (kx_2 + b) - (kx_1 + b) = k(x_2 - x_1)$, ya'ni
\[ \frac{y_2 - y_1}{x_2 - x_1} = k. \]
Har qanday ikki nuqta orasida «ko'tarilishning siljishga nisbati» bir xil — grafik hamma joyda bir xil qiyalikda, ya'ni to'g'ri chiziq (bu yerdagi to'g'ri burchakli uchburchaklar o'xshash).

\textbf{Xossalar.} $k > 0$ — funksiya o'sadi; $k < 0$ — kamayadi; $k = 0$ — $y = b$, grafik $Ox$ ga parallel. Grafik $Oy$ ni $(0; b)$ nuqtada kesadi. $k_1 = k_2$ va $b_1 \ne b_2$ bo'lsa, $y = k_1x + b_1$ va $y = k_2x + b_2$ grafiklari parallel.`,
      steps: [
        {
          say: r`Endi qat'iy ta'rif. Igrek teng k iks qo'shuv b ko'rinishidagi funksiya chiziqli funksiya deyiladi. k — burchak koeffitsiyenti, u grafikning qiyaligini belgilaydi. b — ozod had, grafik igrek o'qini nol, b nuqtada kesadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Chiziqli funksiya', color: BLUE },
            { type: 'formula', latex: r`y = kx + b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$k$ — burchak koeffitsiyenti, $\ b$ — ozod had` },
            { type: 'write', text: r`$Oy$ bilan kesishish: $(0; b)$`, color: GREEN },
          ],
        },
        {
          say: r`Nega grafik doim to'g'ri chiziq? Grafikdan ixtiyoriy ikki nuqta olamiz. Igreklar ayirmasi — k karra ikslar ayirmasi, chunki b lar qisqaradi. Demak, ko'tarilishning siljishga nisbati hamma joyda bir xil — k. Har qayerda bir xil qiyalik — bu aynan to'g'ri chiziq.`,
          board: [
            { type: 'formula', latex: r`y_2 - y_1 = (kx_2 + b) - (kx_1 + b) = k(x_2 - x_1)` },
            { type: 'formula', latex: r`\frac{y_2 - y_1}{x_2 - x_1} = k` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi k ning ishorasi. k musbat bo'lsa, chiziq chapdan o'ngga ko'tariladi — funksiya o'sadi. k manfiy bo'lsa — tushadi, funksiya kamayadi. k nol bo'lsa — gorizontal chiziq. k lari teng, b lari har xil bo'lgan chiziqlar parallel: ko'k va yashil chiziqlarga qarang, ikkalasida k nol butun o'ndan besh.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '0.5*x + 2', color: BLUE },
            { type: 'plot', expr: '0.5*x - 1', color: GREEN },
            { type: 'plot', expr: '-2*x + 1', color: RED },
            { type: 'write', text: r`$k > 0$ — o'sadi, $\ k < 0$ — kamayadi` },
            { type: 'write', text: r`$k_1 = k_2$, $\ b_1 \ne b_2$ → parallel`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz: to'rtta funksiyadan qaysi biri kamayuvchi? Faqat iks oldidagi songa qarang.`,
          board: [{ type: 'write', text: 'Qaysi funksiya kamayadi?', color: RED }],
          check: {
            question: 'Qaysi funksiya kamayuvchi?',
            choices: [r`$y = 3x - 5$`, r`$y = -2x + 7$`, r`$y = 0{,}5x$`, r`$y = 4$`],
            answerIndex: 1,
            explanation: r`Kamayuvchi funksiyada $k < 0$: faqat $y = -2x + 7$ da $k = -2$. $\ y = 4$ da $k = 0$ — funksiya o'zgarmas, kamaymaydi ham, o'smaydi ham.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[grafik yasash]
To'g'ri chiziq ikki nuqta bilan to'liq aniqlanadi: ikkita qulay $x$ qiymat olib, $y$ ni hisoblaymiz va nuqtalarni tutashtiramiz.
\end{rule}
\begin{rule}[ikki nuqta bo'yicha tenglama]
$A(x_1; y_1)$ va $B(x_2; y_2)$ nuqtalardan o'tuvchi $y = kx + b$ uchun:
\[ k = \frac{y_2 - y_1}{x_2 - x_1}, \qquad b = y_1 - kx_1. \]
\end{rule}
Masalan, $A(1; 3)$, $B(3; 7)$: $k = \frac{7 - 3}{3 - 1} = 2$, $\ b = 3 - 2 \cdot 1 = 1$; $\ y = 2x + 1$. Tekshiruv: $2 \cdot 3 + 1 = 7$.`,
      steps: [
        {
          say: r`Endi usul. Grafik chizish uchun ikki nuqta yetarli — ikki nuqtadan faqat bitta to'g'ri chiziq o'tadi. Teskari masala ham ko'p uchraydi: ikki nuqta berilgan, tenglamani toping. k — igreklar ayirmasining ikslar ayirmasiga nisbati. b ni esa nuqtalardan birini qo'yib topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ikki nuqta bo'yicha tenglama", color: BLUE },
            { type: 'formula', latex: r`k = \frac{y_2 - y_1}{x_2 - x_1}, \qquad b = y_1 - kx_1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masalan, A bir, uch va B uch, yetti. Igreklar ayirmasi — yetti ayiruv uch, to'rt. Ikslar ayirmasi — uch ayiruv bir, ikki. k — ikki. b — uch ayiruv ikki karra bir, ya'ni bir. Tenglama: igrek teng ikki iks qo'shuv bir. Ikkinchi nuqta bilan tekshiramiz: ikki karra uch qo'shuv bir — yetti. To'g'ri!`,
          board: [
            { type: 'write', text: r`$A(1; 3)$, $\ B(3; 7)$` },
            { type: 'write', text: r`$k = \frac{7 - 3}{3 - 1} = 2$, $\ b = 3 - 2 \cdot 1 = 1$` },
            { type: 'write', text: r`$y = 2x + 1$; tekshiruv: $2 \cdot 3 + 1 = 7$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: nol, minus bir va ikki, besh nuqtalaridan o'tuvchi to'g'ri chiziq tenglamasini toping. Birinchi nuqta igrek o'qida yotibdi — bu b ni darhol beradi.`,
          board: [{ type: 'write', text: r`$(0; -1)$ va $(2; 5)$: $\ y = \ ?$`, color: RED }],
          check: {
            question: r`$(0; -1)$ va $(2; 5)$ nuqtalardan o'tuvchi to'g'ri chiziq:`,
            choices: [r`$y = 3x - 1$`, r`$y = 2x - 1$`, r`$y = -x + 5$`, r`$y = 3x + 5$`],
            answerIndex: 0,
            explanation: r`$k = \frac{5 - (-1)}{2 - 0} = 3$, $\ b = -1$ (nuqta $Oy$ da): $\ y = 3x - 1$. Tekshiruv: $3 \cdot 2 - 1 = 5$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$y = -2x + 4$ funksiya grafigini yasang va uning o'qlar bilan kesishish nuqtalarini toping.
\end{example}
\begin{solution}
$x = 0$: $y = 4$ — nuqta $(0; 4)$. $\ y = 0$: $-2x + 4 = 0$, $x = 2$ — nuqta $(2; 0)$. Grafik shu ikki nuqtadan o'tadi, $k = -2 < 0$ — funksiya kamayadi.
\end{solution}
\begin{example}
$y = 2x - 1$ va $y = -x + 5$ grafiklarining kesishish nuqtasini toping.
\end{example}
\begin{solution}
Kesishish nuqtasida $y$ lar teng: $2x - 1 = -x + 5$, $\ 3x = 6$, $\ x = 2$, $\ y = 2 \cdot 2 - 1 = 3$. Javob: $(2; 3)$.
\end{solution}
\begin{example}
Taksi narxi $y = 2x + 5$ (ming so'm, $x$ — km). $12$ km yo'l necha so'm? $35$ ming so'mga necha km yurish mumkin?
\end{example}
\begin{solution}
$y = 2 \cdot 12 + 5 = 29$ ming so'm. $\ 2x + 5 = 35$, $\ x = 15$ km.
\end{solution}
\begin{example}
$y = 3x - 2$ grafigiga parallel va $(1; 7)$ nuqtadan o'tuvchi to'g'ri chiziq tenglamasini toping.
\end{example}
\begin{solution}
Parallel: $k = 3$. $\ 7 = 3 \cdot 1 + b$, $\ b = 4$. Javob: $y = 3x + 4$.
\end{solution}
\begin{example}[imtihon darajasi]
$y = -2x + 6$ to'g'ri chizig'i va koordinata o'qlari bilan chegaralangan uchburchak yuzini toping.
\end{example}
\begin{solution}
O'qlar bilan kesishish: $(0; 6)$ va $(3; 0)$. Uchburchak to'g'ri burchakli, katetlari $3$ va $6$: $\ S = \frac{1}{2} \cdot 3 \cdot 6 = 9$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: igrek teng minus ikki iks qo'shuv to'rt. Eng qulay ikki nuqta — o'qlar bilan kesishish. Iks nol bo'lsa, igrek to'rt. Igrek nol bo'lsa, minus ikki iks qo'shuv to'rt nol, iks ikki. Nol, to'rt va ikki, nol nuqtalarini tutashtiramiz. k manfiy — chiziq tushyapti.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 4', color: BLUE },
            { type: 'point', at: [0, 4], label: '(0; 4)' },
            { type: 'point', at: [2, 0], label: '(2; 0)' },
            { type: 'write', text: r`1) $y = -2x + 4$`, color: BLUE },
            { type: 'write', text: r`$x = 0 \Rightarrow y = 4$; $\ y = 0 \Rightarrow x = 2$` },
          ],
        },
        {
          say: r`Ikkinchisi: igrek teng ikki iks ayiruv bir va igrek teng minus iks qo'shuv besh grafiklari qayerda kesishadi? Kesishish nuqtasida ikkala funksiyaning igreki teng. Tenglama tuzib, nuqtani toping va grafikda tekshiring.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x - 1', color: BLUE },
            { type: 'plot', expr: '-x + 5', color: RED },
            { type: 'write', text: r`2) $2x - 1 = -x + 5$`, color: RED },
          ],
          check: {
            question: r`$y = 2x - 1$ va $y = -x + 5$ grafiklari qaysi nuqtada kesishadi?`,
            choices: [r`$(2; 3)$`, r`$(3; 2)$`, r`$(-2; -5)$`, r`$(6; 11)$`],
            answerIndex: 0,
            explanation: r`$3x = 6$, $\ x = 2$, $\ y = 2 \cdot 2 - 1 = 3$; tekshiruv: $-2 + 5 = 3$. $\ (-2; -5)$ va $(6; 11)$ faqat birinchi chiziqda yotadi.`,
          },
        },
        {
          say: r`Uchinchisi — taksi. O'n ikki kilometr: ikki karra o'n ikki qo'shuv besh — yigirma to'qqiz ming so'm. Teskari savol: o'ttiz besh ming so'mga necha kilometr? Endi igrek ma'lum: ikki iks qo'shuv besh teng o'ttiz besh, ikki iks — o'ttiz, iks — o'n besh kilometr. To'rtinchisi: igrek teng uch iks ayiruv ikkiga parallel chiziq — k o'sha, uch. Bir, yetti nuqtasini qo'yamiz: yetti teng uch qo'shuv b, b — to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $y = 2 \cdot 12 + 5 = 29$ ming so'm`, color: BLUE },
            { type: 'write', text: r`$2x + 5 = 35$ → $x = 15$ km`, color: GREEN },
            { type: 'write', text: r`4) $\parallel$ $y = 3x - 2$ → $k = 3$`, color: BLUE },
            { type: 'write', text: r`$7 = 3 \cdot 1 + b$ → $b = 4$: $\ y = 3x + 4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Igrek teng minus ikki iks qo'shuv olti chizig'i koordinata o'qlari bilan uchburchak hosil qiladi. Uchburchakning uchlari — koordinatalar boshi va chiziqning o'qlar bilan kesishish nuqtalari. Avval o'sha nuqtalarni toping.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 6', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [3, 0],
                [0, 6],
              ],
            },
            { type: 'point', at: [0, 6], label: '(0; 6)' },
            { type: 'point', at: [3, 0], label: '(3; 0)' },
            { type: 'write', text: r`5) $y = -2x + 6$ va o'qlar`, color: BLUE },
          ],
        },
        {
          say: r`Kesishish nuqtalari nol, olti va uch, nol. Uchburchak to'g'ri burchakli: katetlari o'qlar bo'ylab yotadi. Yuzini hisoblang.`,
          board: [{ type: 'write', text: r`Katetlar $3$ va $6$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`$y = -2x + 6$ va koordinata o'qlari bilan chegaralangan uchburchak yuzi:`,
            choices: ['$9$', '$18$', '$6$', r`$4{,}5$`],
            answerIndex: 0,
            explanation: r`Katetlar $3$ va $6$: $\ S = \frac{1}{2} \cdot 3 \cdot 6 = 9$. $\ 18$ — $\frac{1}{2}$ ni unutish.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$k$ va $b$ ni yozilish tartibiga qarab aniqlash. $y = 5 - 3x$ da «$k = 5$» \emph{noto'g'ri}: $k$ — $x$ oldidagi son. $y = -3x + 5$: $\ k = -3$, $\ b = 5$.
\end{remark}
\begin{remark}[2-xato]
$Oy$ o'qi bilan kesishish nuqtasini «$(b; 0)$» deb yozish. $Oy$ o'qida $x = 0$, nuqta $(0; b)$. $Ox$ o'qi bilan kesishishni esa $y = 0$ dan topamiz.
\end{remark}
\begin{remark}[3-xato]
Burchak koeffitsiyentini teskari hisoblash: «$k = \frac{x_2 - x_1}{y_2 - y_1}$» \emph{noto'g'ri}. $k = \frac{y_2 - y_1}{x_2 - x_1}$ — igreklar ayirmasi suratda. Topilgan tenglamani ikkala nuqta bilan tekshiring.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — k va b ni joyiga qarab aniqlash. Igrek teng besh ayiruv uch iksda k besh emas! k — doim iks oldidagi son, ishorasi bilan: minus uch. b esa besh. Ikkinchi xato — igrek o'qi bilan kesishishni b, nol deb yozish. Igrek o'qida iks nol, shuning uchun nuqta nol, b.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 5 - 3x$: $\ k = 5$ ✗`, color: RED },
            { type: 'write', text: r`$y = -3x + 5$: $\ k = -3$, $\ b = 5$ ✓`, color: GREEN },
            { type: 'write', text: r`$Oy$ bilan: $(b; 0)$ ✗ $\quad (0; b)$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — k ni teskari hisoblash: ikslar ayirmasini igreklar ayirmasiga bo'lish. Esda tuting: k — iks bittaga ortganda igrek qanchaga o'zgarishi, shuning uchun igreklar ayirmasi suratda. Va har doim tekshiring: topilgan tenglama ikkala nuqtada ham bajarilishi kerak.`,
          board: [
            { type: 'formula', latex: r`k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'box', color: GREEN },
            { type: 'write', text: 'Tekshiruv: ikkala nuqtani qo‘ying', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Igrek teng to'rt ayiruv ikki iks funksiyasida k va b nimaga teng? Ishoralarga diqqat!`,
          board: [{ type: 'write', text: r`$y = 4 - 2x$: $\ k = \ ?$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`$y = 4 - 2x$ funksiyada:`,
            choices: [
              r`$k = 4$, $\ b = -2$`,
              r`$k = -2$, $\ b = 4$`,
              r`$k = 2$, $\ b = 4$`,
              r`$k = -2$, $\ b = -4$`,
            ],
            answerIndex: 1,
            explanation: r`$y = -2x + 4$: $\ x$ oldida $-2$, ozod had $4$. Demak, $k = -2$, $\ b = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = kx + b$ — chiziqli funksiya, grafigi to'g'ri chiziq.
\item $k = \frac{y_2 - y_1}{x_2 - x_1}$ — $x$ bittaga ortganda $y$ ning o'zgarishi; $k > 0$ o'sadi, $k < 0$ kamayadi.
\item $b$: grafik $Oy$ ni $(0; b)$ da kesadi; $Ox$ bilan kesishish $kx + b = 0$ dan.
\item $k_1 = k_2$, $b_1 \ne b_2$ — parallel chiziqlar; kesishish nuqtasi $k_1x + b_1 = k_2x + b_2$ dan.
\end{itemize}
\textbf{Keyingi mavzular:} ikki noma'lumli chiziqli tenglamalar sistemasi, chiziqli tengsizliklar, $y = \frac{k}{x}$ funksiya.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Igrek teng k iks qo'shuv b — chiziqli funksiya, uning grafigi to'g'ri chiziq. k — qiyalik: iks bittaga ortganda igrek qancha o'zgarishi. b — igrek o'qi bilan kesishish nuqtasi. Grafik chizish uchun ikki nuqta yetarli.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`y = kx + b, \qquad k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(0; b)$ — $Oy$ bilan kesishish` },
            { type: 'write', text: r`$k_1 = k_2$ → parallel` },
          ],
        },
        {
          say: r`Chiziqli funksiya hamma joyda: taksi va telefon tariflari, tezlik va yo'l, harorat shkalalari. Keyingi darsda ikki chiziqli tenglama sistemasini yechamiz — bu aslida ikki to'g'ri chiziqning kesishish nuqtasini topish. Mashqlarda k va b ni ishorasi bilan aniqlang va javobni nuqtalar bilan tekshiring. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: chiziqli tenglamalar sistemasi' },
            { type: 'write', text: 'k — ishorasi bilan, tekshiruv — nuqtalar bilan', color: GREEN },
          ],
        },
      ],
    },
  ],
};
