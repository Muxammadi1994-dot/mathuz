import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

/** 9-sinf. Koordinatalar usuli: to'g'ri chiziq va aylana tenglamalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s5',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Koordinatalar usuli: to‘g‘ri chiziq va aylana tenglamalari',
    objectives: [
      'Ikki nuqta orasidagi masofa va kesma o‘rtasi formulalarini qo‘llay oladi',
      r`Ikki nuqtadan o'tuvchi to'g'ri chiziq tenglamasini $y = kx + b$ ko'rinishida tuza oladi`,
      'Parallellik va perpendikulyarlik shartlarini burchak koeffitsiyentlari orqali ifodalay oladi',
      r`Aylana tenglamasini $(x - a)^2 + (y - b)^2 = R^2$ masofa formulasidan keltirib chiqara oladi`,
      'To‘la kvadrat ajratib, aylananing markazi va radiusini topa oladi',
    ],
    prerequisites: [
      'Koordinata tekisligi',
      'Chiziqli funksiya $y = kx + b$',
      'Pifagor teoremasi',
      'To‘la kvadrat ajratish',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: masofa va kesma o‘rtasi',
        goal: 'Koordinatalardagi asosiy formulalarni yangilash',
        keyPoints: [
          r`$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ — Pifagor teoremasidan`,
          r`O'rta nuqta: $\left(\frac{x_1 + x_2}{2}; \frac{y_1 + y_2}{2}\right)$`,
        ],
        exampleIdeas: ['$A(1;2)$, $B(4;6)$: $d = 5$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Geometrik shaklni tenglama bilan yozish g‘oyasi',
        keyPoints: [
          'Minora 5 km radiusda signal beradi — qaysi nuqtalar chegarada?',
          'Kompyuter shaklni faqat sonlar orqali "ko‘radi"',
        ],
        exampleIdeas: ['GPS, radar'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Markazdan 5 birlik uzoqdagi nuqtalar',
        goal: r`O'quvchi o'zi $x^2 + y^2 = 25$ ekanini payqashi`,
        keyPoints: ['$(5;0)$, $(3;4)$, $(0;5)$, $(-4;3)$', r`Har biri uchun $x^2 + y^2 = 25$`],
        exampleIdeas: [r`$9 + 16 = 25$`],
      },
      {
        id: 'line',
        kind: 'define',
        title: 'To‘g‘ri chiziq tenglamasi',
        goal: 'Burchak koeffitsiyenti, ikki nuqta orqali tenglama, parallel va perpendikulyar',
        keyPoints: [
          r`$k = \frac{y_2 - y_1}{x_2 - x_1}$, $b = y_1 - kx_1$`,
          r`Parallel: $k_1 = k_2$; perpendikulyar: $k_1 k_2 = -1$`,
          'Umumiy ko‘rinish: $ax + by + c = 0$',
        ],
        exampleIdeas: ['$A(1;2)$, $B(2;5)$: $y = 3x - 1$'],
      },
      {
        id: 'circle',
        kind: 'theorem',
        title: 'Aylana tenglamasi',
        goal: 'Tenglamani masofa formulasidan keltirib chiqarish va to‘la kvadrat usuli',
        keyPoints: [
          r`$(x - a)^2 + (y - b)^2 = R^2$`,
          r`$x^2 + y^2 + Dx + Ey + F = 0$ dan to'la kvadrat ajratish`,
          'Nuqtaning holati: masofani $R$ bilan solishtirish',
        ],
        exampleIdeas: [r`$(x + 1)^2 + (y - 2)^2 = 9$: markaz $(-1;2)$, $R = 3$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: chiziq → perpendikulyar → aylana → to‘la kvadrat → kesishish',
        keyPoints: [
          'Ikki nuqtadan o‘tuvchi chiziq',
          'Perpendikulyar chiziq',
          'Markaz va nuqta bo‘yicha aylana',
          'To‘g‘ri chiziq va aylana kesishishi',
        ],
        exampleIdeas: [
          '$A(-1;5)$, $B(3;-3)$: $y = -2x + 3$',
          r`$y = -\frac{1}{2}x + 4$`,
          r`$(x - 2)^2 + (y + 3)^2 = 25$`,
          '$(3;4)$ va $(-4;-3)$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ko‘p uchraydigan xatolarni ko‘rib, sababini tushunish',
        keyPoints: [
          'Markaz koordinatalari ishorasini adashtirish',
          '$R^2$ ni $R$ deb olish',
          'Burchak koeffitsiyentida ayirmalar tartibini buzish',
        ],
        exampleIdeas: [r`$(x + 3)^2$ da $a = -3$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          r`To'g'ri chiziq tenglamasi $y = kx + b$, bunda ikki nuqta bo'yicha $k = \frac{y_2 - y_1}{x_2 - x_1}$; parallel chiziqlarda $k_1 = k_2$, perpendikulyar chiziqlarda $k_1 k_2 = -1$.`,
          r`Markazi $(a;b)$, radiusi $R$ bo'lgan aylana tenglamasi $(x - a)^2 + (y - b)^2 = R^2$ — bu masofa formulasining (Pifagor teoremasining) boshqacha yozuvi.`,
          r`Koordinatalar usuli geometrik masalani algebraik tenglamaga aylantiradi: masalan, chiziq va aylananing kesishish nuqtalari sistemani yechish orqali topiladi.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Koordinata tekisligida $A(x_1; y_1)$ va $B(x_2; y_2)$ nuqtalar orasidagi masofa Pifagor teoremasidan topiladi: katetlar $|x_2 - x_1|$ va $|y_2 - y_1|$, gipotenuza $AB$.
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
$AB$ kesma o'rtasining koordinatalari uchlar koordinatalarining o'rta arifmetigiga teng:
\[ M\left(\frac{x_1 + x_2}{2}; \frac{y_1 + y_2}{2}\right). \]
\begin{example}
$A(1; 2)$, $B(4; 6)$: $AB = \sqrt{3^2 + 4^2} = 5$, o'rtasi $M(2{,}5; 4)$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun geometriyani algebra yordamida yechishni o'rganamiz — bu koordinatalar usuli deyiladi. Avval eslaymiz: $A(1;2)$ va $B(4;6)$ nuqtalar orasidagi masofa. Ular orasida katetlari 3 va 4 bo'lgan to'g'ri burchakli uchburchak bor.`,
          board: [
            { type: 'write', text: 'Masofa formulasi', color: BLUE },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 2],
                [4, 2],
                [4, 6],
              ],
            },
            pt([1, 2], 'A'),
            pt([4, 6], 'B'),
            { type: 'formula', latex: r`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}` },
            { type: 'write', text: r`$AB = \sqrt{3^2 + 4^2} = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Kesma o'rtasi esa yanada sodda: koordinatalarning o'rta arifmetigini olamiz. Qani, o'zingiz tekshiring: $(-2;3)$ va $(4;-1)$ nuqtalarni tutashtiruvchi kesmaning o'rtasi qayerda?`,
          board: [
            {
              type: 'formula',
              latex: r`M\left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right)`,
            },
          ],
          check: {
            question: r`$(-2;3)$ va $(4;-1)$ nuqtalar orasidagi kesma o'rtasi?`,
            choices: ['$(1;1)$', '$(3;2)$', '$(1;2)$', '$(2;1)$'],
            answerIndex: 0,
            explanation: r`$x = \frac{-2 + 4}{2} = 1$, $y = \frac{3 + (-1)}{2} = 1$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Uyali aloqa minorasi koordinata boshida turibdi va $5$ km radiusda signal beradi. Signal chegarasidagi barcha nuqtalarni qanday tavsiflash mumkin? Signal zonasiga kirish uchun yo'lovchi qaysi to'g'ri yo'l bo'ylab yuradi?
\end{example}
Kompyuter, GPS yoki radar shaklni rasm sifatida emas, \emph{tenglama} sifatida "ko'radi": nuqta shaklga tegishli, agar uning koordinatalari tenglamani qanoatlantirsa. Bugun to'g'ri chiziq va aylana tenglamalarini tuzamiz.`,
      steps: [
        {
          say: r`Hayotiy savol. Aloqa minorasi koordinata boshida, u 5 kilometr radiusda signal beradi. Signal chegarasi — aylana. Lekin GPS navigator rasm ko'rmaydi, u faqat sonlar bilan ishlaydi. Unga aylanani qanday "tushuntiramiz"?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Minora: radius 5 km', color: BLUE },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            pt([0, 0], 'O'),
          ],
        },
        {
          say: r`Javob — tenglama orqali! Nuqta shaklda yotadi, agar uning koordinatalari tenglamani qanoatlantirsa. Bugun ikki asosiy shakl — to'g'ri chiziq va aylananing tenglamasini tuzishni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Shakl = tenglama', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'To‘g‘ri chiziq va aylana tenglamalari' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Markaz $O(0;0)$ dan $5$ birlik uzoqlikdagi butun koordinatali nuqtalarni topamiz:
\begin{center}
\begin{tabular}{ccc}
Nuqta & $x^2 + y^2$ & $OM$ \\
$(5; 0)$ & $25 + 0 = 25$ & $5$ \\
$(3; 4)$ & $9 + 16 = 25$ & $5$ \\
$(0; 5)$ & $0 + 25 = 25$ & $5$ \\
$(-4; 3)$ & $16 + 9 = 25$ & $5$
\end{tabular}
\end{center}
Masofa formulasiga ko'ra $OM = \sqrt{x^2 + y^2}$. $OM = 5$ shartini kvadratga ko'tarsak, $x^2 + y^2 = 25$ hosil bo'ladi: aylananing \emph{barcha} nuqtalari va faqat ular shu tenglamani qanoatlantiradi.`,
      steps: [
        {
          say: r`Keling, o'zimiz topamiz. Markazdan 5 birlik uzoqda qanday nuqtalar bor? $(5;0)$ va $(0;5)$ — aniq. Yana $(3;4)$: masofa ildiz ostida 9 qo'shuv 16, ya'ni 5. Va $(-4;3)$ ham!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            pt([5, 0], '(5;0)'),
            pt([3, 4], '(3;4)'),
            pt([0, 5], '(0;5)'),
            pt([-4, 3], '(-4;3)'),
          ],
        },
        {
          say: r`Endi har bir nuqta uchun $x^2 + y^2$ ni hisoblaymiz. 25 qo'shuv 0, 9 qo'shuv 16, 16 qo'shuv 9 — har safar 25! Bu tasodif emas: masofa 5 bo'lsa, masofaning kvadrati 25.`,
          board: [
            { type: 'write', text: r`$5^2 + 0^2 = 25$` },
            { type: 'write', text: r`$3^2 + 4^2 = 25$` },
            { type: 'write', text: r`$(-4)^2 + 3^2 = 25$` },
            { type: 'write', text: r`$x^2 + y^2 = 25$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Demak aylananing tenglamasi topildi: $x^2 + y^2 = 25$. Endi tekshiring: quyidagi nuqtalardan qaysi biri shu aylanada yotadi?`,
          board: [{ type: 'write', text: r`Qaysi nuqta $x^2 + y^2 = 25$ da?`, color: BLUE }],
          check: {
            question: r`Qaysi nuqta $x^2 + y^2 = 25$ aylanada yotadi?`,
            choices: ['$(-3;-4)$', '$(2;4)$', '$(5;5)$', '$(1;4)$'],
            answerIndex: 0,
            explanation: r`$(-3)^2 + (-4)^2 = 9 + 16 = 25$ ✓. Boshqalari: $4 + 16 = 20$, $25 + 25 = 50$, $1 + 16 = 17$.`,
          },
        },
      ],
    },
    /* 4. line */
    {
      materialLatex: r`\begin{definition}
$y = kx + b$ ko'rinishidagi tenglama \textbf{to'g'ri chiziq tenglamasi} deyiladi; $k$ — \textbf{burchak koeffitsiyenti}, $b$ — chiziqning $Oy$ o'qi bilan kesishish nuqtasi ordinatasi. Umumiy ko'rinishi: $ax + by + c = 0$.
\end{definition}
$A(x_1; y_1)$ va $B(x_2; y_2)$ nuqtalardan ($x_1 \ne x_2$) o'tuvchi to'g'ri chiziq uchun
\[ k = \frac{y_2 - y_1}{x_2 - x_1}, \qquad b = y_1 - kx_1. \]
\begin{property}
$y = k_1 x + b_1$ va $y = k_2 x + b_2$ chiziqlar \textbf{parallel} $\iff$ $k_1 = k_2$, $b_1 \ne b_2$; \textbf{perpendikulyar} $\iff$ $k_1 k_2 = -1$.
\end{property}
\begin{remark}
Vertikal to'g'ri chiziq $x = c$ ko'rinishida yoziladi, uning burchak koeffitsiyenti yo'q.
\end{remark}`,
      steps: [
        {
          say: r`Avval to'g'ri chiziq. Uning tenglamasi $y = kx + b$. Bu yerda $k$ — chiziqning qiyaligi: $x$ bir birlikka oshganda $y$ qancha o'zgarishini ko'rsatadi. $b$ esa chiziq $Oy$ o'qini kesib o'tgan nuqta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'To‘g‘ri chiziq tenglamasi', color: BLUE },
            { type: 'formula', latex: r`y = kx + b` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`k = \frac{y_2 - y_1}{x_2 - x_1}, \quad b = y_1 - kx_1` },
          ],
        },
        {
          say: r`Misol: $A(1;2)$ va $B(2;5)$ nuqtalardan o'tuvchi chiziq. $k$ — $y$ lar ayirmasini $x$ lar ayirmasiga bo'lamiz: 3. So'ng $b = 2 - 3 \cdot 1 = -1$. Tenglama: $y = 3x - 1$. Grafikda ikkala nuqta chiziqda yotibdi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '3*x - 1', color: BLUE },
            pt([1, 2], 'A'),
            pt([2, 5], 'B'),
            { type: 'write', text: r`$k = \frac{5 - 2}{2 - 1} = 3$, $b = 2 - 3 = -1$` },
            { type: 'write', text: r`$y = 3x - 1$`, color: GREEN },
          ],
        },
        {
          say: r`Ikki chiziqning o'zaro holati $k$ larga qarab aniqlanadi. Qiyaliklar teng bo'lsa — chiziqlar parallel. Ko'paytmasi minus bir bo'lsa — perpendikulyar. Masalan, $k = 2$ ga perpendikulyar chiziqning qiyaligi $-\frac{1}{2}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Parallel: $k_1 = k_2$`, color: BLUE },
            { type: 'write', text: r`Perpendikulyar: $k_1 \cdot k_2 = -1$`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'plot', expr: '2*x - 3', color: BLUE },
            { type: 'plot', expr: '-0.5*x + 4', color: RED },
          ],
          check: {
            question: r`$(0;1)$ va $(2;7)$ nuqtalardan o'tuvchi chiziqning burchak koeffitsiyenti?`,
            choices: ['$3$', r`$\frac{1}{3}$`, '$4$', '$-3$'],
            answerIndex: 0,
            explanation: r`$k = \frac{7 - 1}{2 - 0} = \frac{6}{2} = 3$.`,
          },
        },
      ],
    },
    /* 5. circle */
    {
      materialLatex: r`\begin{theorem}
Markazi $C(a; b)$ nuqtada, radiusi $R$ bo'lgan aylana tenglamasi:
\[ (x - a)^2 + (y - b)^2 = R^2. \]
\end{theorem}
\begin{proof}
$M(x; y)$ nuqta aylanada yotadi $\iff$ $CM = R$. Masofa formulasiga ko'ra $CM = \sqrt{(x - a)^2 + (y - b)^2}$. Ikkala tomon manfiy emas, kvadratga ko'taramiz: $(x - a)^2 + (y - b)^2 = R^2$.
\end{proof}
\begin{rule}
$x^2 + y^2 + Dx + Ey + F = 0$ ko'rinishidagi tenglamada $x$ va $y$ bo'yicha to'la kvadratlar ajratiladi. Masalan:
\[ x^2 - 4x + y^2 + 6y = 12 \;\Rightarrow\; (x - 2)^2 + (y + 3)^2 = 12 + 4 + 9 = 25. \]
Markaz $(2; -3)$, $R = 5$.
\end{rule}
\begin{remark}
$M$ nuqta uchun $d = CM$ ni hisoblaymiz: $d < R$ — aylana ichida, $d = R$ — aylanada, $d > R$ — tashqarisida.
\end{remark}`,
      steps: [
        {
          say: r`Endi umumiy holat: markaz koordinata boshida emas, $C(a;b)$ nuqtada. $M(x;y)$ nuqta aylanada yotadi, agar $CM$ masofa $R$ ga teng bo'lsa. Masofa formulasini yozib, kvadratga ko'taramiz — mana aylana tenglamasi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$M(x;y)$ aylanada $\iff CM = R$` },
            { type: 'write', text: r`$\sqrt{(x - a)^2 + (y - b)^2} = R$` },
            { type: 'formula', latex: r`(x - a)^2 + (y - b)^2 = R^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: $(x + 1)^2 + (y - 2)^2 = 9$. Diqqat: $x + 1$ bu $x - (-1)$, demak markazning abssissasi minus bir. Markaz $(-1;2)$, radius esa 9 ning ildizi — 3. Chizib ko'ramiz.`,
          board: [
            { type: 'axes' },
            { type: 'circle', center: [-1, 2], r: 3 },
            pt([-1, 2], 'C'),
            { type: 'write', text: r`$(x + 1)^2 + (y - 2)^2 = 9$` },
            { type: 'write', text: r`Markaz $(-1;2)$, $R = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Agar tenglama qavslar ochilgan holda berilsa, to'la kvadrat ajratamiz. $x^2 - 4x$ ga 4 qo'shsak, $(x - 2)^2$ bo'ladi; $y^2 + 6y$ ga 9 qo'shsak, $(y + 3)^2$. Qo'shgan sonlarni o'ng tomonga ham qo'shishni unutmang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + y^2 - 4x + 6y - 12 = 0$`, color: BLUE },
            { type: 'write', text: r`$(x^2 - 4x + 4) + (y^2 + 6y + 9) = 12 + 4 + 9$` },
            { type: 'write', text: r`$(x - 2)^2 + (y + 3)^2 = 25$`, color: GREEN },
          ],
          check: {
            question: r`$(x - 4)^2 + (y + 5)^2 = 49$ aylananing markazi va radiusi?`,
            choices: [r`$(4;-5)$, $R = 7$`, r`$(-4;5)$, $R = 7$`, r`$(4;-5)$, $R = 49$`],
            answerIndex: 0,
            explanation: r`$(x - a)^2$ dan $a = 4$, $(y + 5)^2 = (y - (-5))^2$ dan $b = -5$; $R = \sqrt{49} = 7$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$A(-1; 5)$ va $B(3; -3)$ nuqtalardan o'tuvchi to'g'ri chiziq tenglamasini tuzing.
\end{example}
\begin{solution}
$k = \frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2$, $b = 5 - (-2)(-1) = 3$. Javob: $y = -2x + 3$.
\end{solution}
\begin{example}
$M(2; 3)$ nuqtadan o'tuvchi va $y = 2x + 1$ ga perpendikulyar to'g'ri chiziq tenglamasini tuzing.
\end{example}
\begin{solution}
$k = -\frac{1}{2}$, $b = 3 - \left(-\frac{1}{2}\right)\cdot 2 = 4$. Javob: $y = -\frac{1}{2}x + 4$.
\end{solution}
\begin{example}
Markazi $C(2; -3)$ bo'lgan va $P(5; 1)$ nuqtadan o'tuvchi aylana tenglamasini tuzing.
\end{example}
\begin{solution}
$R^2 = CP^2 = (5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25$. Javob: $(x - 2)^2 + (y + 3)^2 = 25$.
\end{solution}
\begin{example}[imtihon darajasi]
$y = x + 1$ to'g'ri chiziq va $x^2 + y^2 = 25$ aylananing kesishish nuqtalarini toping.
\end{example}
\begin{solution}
$y$ ni o'rniga qo'yamiz: $x^2 + (x + 1)^2 = 25 \Rightarrow 2x^2 + 2x - 24 = 0 \Rightarrow x^2 + x - 12 = 0$, $x_1 = 3$, $x_2 = -4$. Javob: $(3; 4)$ va $(-4; -3)$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: $A(-1;5)$ va $B(3;-3)$ dan o'tuvchi chiziq. $k$ — $y$ lar ayirmasi minus 8, $x$ lar ayirmasi 4, demak $k = -2$. $b$ ni $A$ nuqta orqali topamiz: 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $A(-1;5)$, $B(3;-3)$`, color: BLUE },
            { type: 'write', text: r`$k = \frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2$` },
            { type: 'write', text: r`$b = 5 - (-2)\cdot(-1) = 3$` },
            { type: 'write', text: r`$y = -2x + 3$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: '-2*x + 3', color: GREEN },
            pt([-1, 5], 'A'),
            pt([3, -3], 'B'),
          ],
        },
        {
          say: r`Ikkinchisi: $M(2;3)$ dan o'tuvchi va $y = 2x + 1$ ga perpendikulyar chiziq. Perpendikulyar bo'lgani uchun $k \cdot 2 = -1$, ya'ni $k = -\frac{1}{2}$. Endi $b$ ni siz toping!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $M(2;3)$, $\perp\ y = 2x + 1$`, color: BLUE },
            { type: 'write', text: r`$k \cdot 2 = -1 \Rightarrow k = -\frac{1}{2}$` },
            { type: 'write', text: r`$3 = -\frac{1}{2}\cdot 2 + b$` },
          ],
          check: {
            question: r`$y = -\frac{1}{2}x + b$ chiziq $M(2;3)$ dan o'tadi. $b$ = ?`,
            choices: ['$4$', '$2$', '$3$', '$-4$'],
            answerIndex: 0,
            explanation: r`$3 = -\frac{1}{2}\cdot 2 + b = -1 + b$, demak $b = 4$: $y = -\frac{1}{2}x + 4$.`,
          },
        },
        {
          say: r`Uchinchisi — aylana. Markaz $C(2;-3)$, aylana $P(5;1)$ dan o'tadi. Radius — $CP$ masofa. Uning kvadrati: 3 ning kvadrati qo'shuv 4 ning kvadrati — 25. Tenglama tayyor!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $C(2;-3)$, $P(5;1)$`, color: BLUE },
            { type: 'write', text: r`$R^2 = (5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25$` },
            { type: 'write', text: r`$(x - 2)^2 + (y + 3)^2 = 25$`, color: GREEN },
            { type: 'axes' },
            { type: 'circle', center: [2, -3], r: 5 },
            pt([2, -3], 'C'),
            pt([5, 1], 'P'),
          ],
        },
        {
          say: r`Qiziq tomoni: bu aylana biz avval to'la kvadrat ajratgan $x^2 + y^2 - 4x + 6y - 12 = 0$ tenglamaning aynan o'zi! Bitta aylana ikki xil ko'rinishda yozilishi mumkin. Endi o'zingiz sinab ko'ring.`,
          board: [{ type: 'write', text: r`$= x^2 + y^2 - 4x + 6y - 12 = 0$` }],
          check: {
            question: r`$x^2 + y^2 + 2x - 8y + 8 = 0$ aylananing radiusi?`,
            choices: ['$3$', '$9$', r`$\sqrt{8}$`, '$5$'],
            answerIndex: 0,
            explanation: r`$(x + 1)^2 + (y - 4)^2 = -8 + 1 + 16 = 9$, demak $R = 3$.`,
          },
        },
        {
          say: r`Va imtihon masalasi: $y = x + 1$ chiziq $x^2 + y^2 = 25$ aylanani qayerda kesadi? Kesishish nuqtasi ikkala tenglamani qanoatlantiradi — sistema tuzamiz va $y$ ni o'rniga qo'yamiz. Kvadrat tenglama hosil bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\begin{cases} y = x + 1 \\ x^2 + y^2 = 25 \end{cases}` },
            { type: 'write', text: r`$x^2 + (x + 1)^2 = 25$` },
            { type: 'write', text: r`$2x^2 + 2x - 24 = 0$` },
            { type: 'write', text: r`$x^2 + x - 12 = 0$` },
          ],
        },
        {
          say: r`Vieta teoremasi bo'yicha ildizlar 3 va minus 4. Mos ravishda $y$ lar 4 va minus 3. Grafikda ko'ring: chiziq aylanani aynan shu ikki nuqtada kesib o'tyapti. Geometrik savolga algebra javob berdi!`,
          board: [
            { type: 'write', text: r`$x_1 = 3,\ x_2 = -4$` },
            { type: 'write', text: r`$(3;4)$ va $(-4;-3)$`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'plot', expr: 'x + 1', color: RED },
            pt([3, 4], 'P'),
            pt([-4, -3], 'Q'),
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Markaz ishorasini adashtirish: $(x + 3)^2 + (y - 1)^2 = 16$ uchun markaz $(3; -1)$ \emph{noto'g'ri}. Tenglama $(x - (-3))^2 + (y - 1)^2 = 4^2$, demak markaz $(-3; 1)$.
\end{remark}
\begin{remark}[2-xato]
$R^2$ ni $R$ deb olish: $(x - 1)^2 + y^2 = 16$ da $R = 4$, $16$ emas.
\end{remark}
\begin{remark}[3-xato]
Burchak koeffitsiyentida ayirmalar tartibini buzish: $A(1; 2)$, $B(3; 8)$ uchun $k = \frac{8 - 2}{1 - 3} = -3$ \emph{noto'g'ri}. Surat va maxrajda bir xil tartib: $k = \frac{8 - 2}{3 - 1} = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — markaz ishorasi. $(x + 3)^2$ ni ko'rib, markaz abssissasi 3 deyishadi. Lekin formulada minus turibdi: $x + 3 = x - (-3)$. Demak abssissa minus 3!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x + 3)^2 + (y - 1)^2 = 16$`, color: BLUE },
            { type: 'write', text: r`Markaz $(3;-1)$ ✗`, color: RED },
            { type: 'write', text: r`Markaz $(-3;1)$, $R = 4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: o'ng tomondagi sonni radius deb olish. U radiusning kvadrati! 16 bo'lsa, radius 4. Uchinchi xato: $k$ da surat va maxrajda nuqtalar tartibini aralashtirish — ishora buziladi.`,
          board: [
            { type: 'write', text: r`$R^2 = 16 \Rightarrow R = 4$, $16$ emas!`, color: RED },
            {
              type: 'write',
              text: r`$k = \frac{8 - 2}{1 - 3}$ ✗ $\quad k = \frac{8 - 2}{3 - 1} = 3$ ✓`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi tekshiramiz: bu tuzoqlarga tushmasdan, berilgan aylananing markazi va radiusini toping.`,
          board: [{ type: 'write', text: r`$(x - 3)^2 + (y + 4)^2 = 16$`, color: BLUE }],
          check: {
            question: r`$(x - 3)^2 + (y + 4)^2 = 16$ aylananing markazi va radiusi?`,
            choices: [
              r`$(3;-4)$, $R = 4$`,
              r`$(-3;4)$, $R = 4$`,
              r`$(3;-4)$, $R = 16$`,
              r`$(3;4)$, $R = 4$`,
            ],
            answerIndex: 0,
            explanation: r`$a = 3$, $b = -4$ (chunki $y + 4 = y - (-4)$), $R = \sqrt{16} = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Masofa: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; o'rta nuqta — koordinatalar o'rta arifmetigi.
\item To'g'ri chiziq: $y = kx + b$, $k = \frac{y_2 - y_1}{x_2 - x_1}$; parallel — $k_1 = k_2$, perpendikulyar — $k_1 k_2 = -1$.
\item Aylana: $(x - a)^2 + (y - b)^2 = R^2$; qavslar ochilgan tenglamadan to'la kvadrat ajratiladi.
\item Kesishish nuqtalari — tenglamalar sistemasining yechimlari.
\end{itemize}
\textbf{Keyingi mavzular:} nuqtadan to'g'ri chiziqqacha masofa $d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$, vektorlar va harakatlarning koordinatalardagi ifodasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. To'g'ri chiziq tenglamasi $y = kx + b$, burchak koeffitsiyenti ikki nuqta bo'yicha topiladi. Parallel chiziqlarda $k$ lar teng, perpendikulyar chiziqlarda ko'paytmasi minus bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`y = kx + b, \quad k = \frac{y_2 - y_1}{x_2 - x_1}` },
            { type: 'write', text: r`$\parallel$: $k_1 = k_2$ · $\perp$: $k_1 k_2 = -1$` },
          ],
        },
        {
          say: r`Aylana tenglamasi — bu masofa formulasining boshqa yozuvi, ya'ni yana o'sha Pifagor teoremasi. Koordinatalar usuli geometriyani algebraga aylantiradi. Endi mashqlarni bajaring — omad!`,
          board: [
            { type: 'formula', latex: r`(x - a)^2 + (y - b)^2 = R^2` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Keyin: nuqtadan chiziqqacha masofa, harakatlar' },
          ],
        },
      ],
    },
  ],
};
