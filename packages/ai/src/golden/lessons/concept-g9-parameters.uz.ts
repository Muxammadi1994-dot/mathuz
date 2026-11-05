import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 9-sinf. Tushuncha darsi: parametrli tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s7',
  conceptId: 'g9-parameters',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Parametrli tenglamalar',
    objectives: [
      'Parametr nima ekanini va «parametrli tenglamani yechish» nimani anglatishini tushuntira oladi',
      "ax = b tenglamani a ≠ 0, a = 0 hollariga ajratib to'liq tekshira oladi",
      'Kvadrat tenglamada avval bosh koeffitsiyent nolga teng holini, keyin diskriminantni tekshiradi',
      "Ildizlar sonini grafik usulda — parabola va y = a to'g'ri chizig'i kesishishi bo'yicha aniqlay oladi",
      'Ildizlarning ishorasiga oid shartlarni Viet teoremasi bilan yoza oladi',
    ],
    prerequisites: [
      'Chiziqli va kvadrat tenglamalar, diskriminant',
      'Viet teoremasi',
      'Kvadrat funksiya grafigi',
      'Modul',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: ildizlar soni',
        goal: 'Chiziqli tenglama yechimi va diskriminant bo‘yicha ildizlar sonini yangilash',
        keyPoints: ['3x = 12 → x = 4', 'D > 0 — 2 ildiz, D = 0 — 1, D < 0 — yo‘q'],
        exampleIdeas: ['x² + 2x + 5 = 0: D = −16'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bitta tenglama — cheksiz ko‘p tenglama',
        goal: "Parametr tenglamalar oilasini berishini va imtihonda qanday so'ralishini ko'rsatish",
        keyPoints: ['ax = 2: a = 1, 2, 0 …', '«a ning qanday qiymatlarida … ikki ildizga ega?»'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Har xil a larda sinab ko‘ramiz',
        goal: "Koeffitsiyent nolga aylanganda tenglama tabiati o'zgarishini kashf qilish",
        keyPoints: [
          'ax = a: a ≠ 0 → x = 1; a = 0 → har qanday x',
          '(a − 1)x = 2: a = 1 → yechim yo‘q',
        ],
        exampleIdeas: ['(a + 2)x = 4, a = −2'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va chiziqli tenglama qoidasi",
        goal: "Parametr ta'rifi, ax = b ning uchta holi va nega nolga bo'lib bo'lmaydi",
        keyPoints: [
          'Parametr — tayinlangan, lekin noma’lum son',
          'Yechish — har bir a uchun yechimlar to‘plamini topish',
          'a ≠ 0: x = b/a; a = 0, b = 0: x — ixtiyoriy; a = 0, b ≠ 0: yechim yo‘q',
          'Kvadrat tenglama: avval bosh koeffitsiyent = 0 holi',
        ],
        exampleIdeas: ['(a² − 4)x = a − 2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Kvadrat tenglama: diskriminant va grafik usul',
        goal: "D bo'yicha va y = f(x), y = a kesishmalari bo'yicha ildizlar sonini topish",
        keyPoints: [
          'x² − 4x + a = 0: D = 16 − 4a',
          'x² − 4x + 3 = a: uch (2; −1)',
          'a > −1 — 2, a = −1 — 1, a < −1 — 0',
        ],
        exampleIdeas: ['x² + 6x + a = 0, bitta ildiz → a = 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'D sharti → chiziqli holat → bosh koeffitsiyent → modulli grafik → ildizlar ishorasi',
        keyPoints: [
          'x² − 2x + a = 0 — ikki xil ildiz',
          '(a − 3)x = a − 2',
          '(a − 1)x² + 2x + 1 = 0 — bitta ildiz',
          '|x² − 4x + 3| = a, a = 1',
          'x² + ax + 4 = 0 — ikki xil musbat ildiz',
        ],
        exampleIdeas: ['a < 1', 'a = 3 da yechim yo‘q', 'a ∈ {1; 2}', '3 ta ildiz', 'a < −4'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Parametrli ifodaga tekshirmay bo'lish, a = 0 holini unutish, D > 0 va D ≥ 0 ni adashtirish",
        keyPoints: [
          'x = (a − 2)/(a − 3) «har qanday a da» ✗',
          'ax² − 2x + 1: a = 0 unutiladi ✗',
          '«Ikki ildiz» → D ≥ 0 ✗',
        ],
        exampleIdeas: ['ax² − 2x + 1 = 0 ildizga ega → a ≤ 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Reja va qoidalarni jamlash',
        keyPoints: [
          'Nolga bo‘lishdan oldin — alohida hol',
          'Bosh koeffitsiyent = 0',
          'D yoki grafik',
          'Viet — ishoralar',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$3x = 12$ tenglamaning yagona yechimi $x = 4$. Kvadrat tenglama $ax^2 + bx + c = 0$ ($a \ne 0$) ning ildizlari soni diskriminantga bog'liq: $D = b^2 - 4ac$;
\[ D > 0 \text{ — ikkita ildiz}, \qquad D = 0 \text{ — bitta ildiz}, \qquad D < 0 \text{ — ildiz yo'q}. \]
Masalan, $x^2 - 6x + 9 = 0$: $D = 36 - 36 = 0$, yagona ildiz $x = 3$.`,
      steps: [
        {
          say: r`Salom! Bugun imtihonlarning eng «qo'rqinchli» mavzusini — parametrli tenglamalarni o'rganamiz. Qo'rqmang: unda yangi formulalar yo'q, faqat tartibli fikrlash bor. Avval eslaylik: uch iks teng o'n ikki — ikkala tomonni uchga bo'lamiz, iks teng to'rt. Uchga bo'lish mumkin, chunki uch nol emas.`,
          board: [
            { type: 'write', text: 'Eslaymiz', color: BLUE },
            { type: 'write', text: r`$3x = 12 \ \Rightarrow\ x = 12 : 3 = 4$ ($3 \ne 0$)` },
          ],
        },
        {
          say: r`Kvadrat tenglamada ildizlar sonini diskriminant aytadi. D noldan katta — ikkita ildiz, nolga teng — bitta, noldan kichik — ildiz yo'q. Masalan, iks kvadrat ayiruv olti iks qo'shuv to'qqiz: D teng o'ttiz olti ayiruv o'ttiz olti, nol — yagona ildiz uch.`,
          board: [
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            {
              type: 'write',
              text: r`$D > 0$ — $2$ ta, $\ D = 0$ — $1$ ta, $\ D < 0$ — yo'q`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`$x^2 - 6x + 9 = 0$: $\ D = 0$, $\ x = 3$` },
          ],
        },
        {
          say: r`Tekshirib ko'raylik: iks kvadrat qo'shuv ikki iks qo'shuv besh teng nol tenglama nechta ildizga ega?`,
          board: [{ type: 'formula', latex: r`x^2 + 2x + 5 = 0` }],
          check: {
            question: r`$x^2 + 2x + 5 = 0$ tenglama nechta haqiqiy ildizga ega?`,
            choices: ['$0$', '$1$', '$2$', 'Cheksiz ko‘p'],
            answerIndex: 0,
            explanation: r`$D = 4 - 4 \cdot 5 = -16 < 0$ — haqiqiy ildiz yo'q. ($x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`$ax = 2$ yozuvi bitta tenglama emas — bu \emph{tenglamalar oilasi}: $a = 1$ da $x = 2$, $a = 4$ da $x = \tfrac{1}{2}$, $a = 0$ da esa $0 \cdot x = 2$ — yechim yo'q. Bu yerda $a$ — \textbf{parametr}.

Imtihonlarda odatda shunday so'raladi: «$a$ ning qanday qiymatlarida $x^2 - 4x + a = 0$ tenglama ikkita ildizga ega?», «$a$ ning har bir qiymati uchun tenglamani yeching».`,
      steps: [
        {
          say: r`Bu yozuvga qarang: a iks teng ikki. Bu bitta tenglama emas — butun bir oila! A bir bo'lsa — iks teng ikki. A to'rt bo'lsa — iks teng yarim. A nol bo'lsa-chi? Nol karra iks teng ikki — hech qanday iks bunga to'g'ri kelmaydi. A — parametr deyiladi: u har bir tenglamada tayinlangan, lekin biz uni oldindan bilmaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`ax = 2` },
            { type: 'write', text: r`$a = 1$: $x = 2$; $\quad a = 4$: $x = \frac{1}{2}$` },
            { type: 'write', text: r`$a = 0$: $\ 0 \cdot x = 2$ — yechim yo'q!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Imtihonda savollar shunday bo'ladi: «a ning qanday qiymatlarida tenglama ikkita ildizga ega?» yoki «a ning har bir qiymati uchun tenglamani yeching». Bitta a ni yo'qotib qo'ysangiz — javob noto'g'ri. Shuning uchun bugun hech qanday holni unutmaydigan reja tuzamiz.`,
          board: [
            {
              type: 'write',
              text: r`«$a$ ning qanday qiymatlarida $x^2 - 4x + a = 0$ ikki ildizga ega?»`,
              color: BLUE,
            },
            { type: 'write', text: 'Maqsad: birorta holni ham unutmaslik', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$ax = a$ tenglamasini har xil $a$ larda yechamiz: $a = 2$: $2x = 2$, $x = 1$; $\ a = -5$: $x = 1$; $\ a = 0$: $0 \cdot x = 0$ — \emph{har qanday} $x$ yechim.

$(a - 1)x = 2$: $\ a = 3$: $x = 1$; $\ a = 1$: $0 \cdot x = 2$ — yechim yo'q.

Xulosa: $x$ oldidagi koeffitsiyent nolga aylanganda tenglamaning tabiati butunlay o'zgaradi. Bunday qiymatlarni alohida tekshirish kerak.`,
      steps: [
        {
          say: r`Keling, tajriba qilamiz. A iks teng a tenglamasi. A ikki bo'lsa: ikki iks teng ikki, iks bir. A minus besh bo'lsa: yana iks bir. Demak, doim iks bir? Yo'q! A nol bo'lsa: nol karra iks teng nol — bu har qanday iks uchun to'g'ri. Cheksiz ko'p yechim!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`ax = a` },
            { type: 'write', text: r`$a = 2$: $x = 1$; $\quad a = -5$: $x = 1$` },
            { type: 'write', text: r`$a = 0$: $\ 0 \cdot x = 0$ — har qanday $x$!`, color: RED },
          ],
        },
        {
          say: r`Yana bittasi: a ayiruv bir, karra iks, teng ikki. A uch bo'lsa: ikki iks teng ikki, iks bir. A bir bo'lsa: nol karra iks teng ikki — yechim yo'q. Payqadingizmi? Iks oldidagi koeffitsiyent nolga aylanganda hammasi o'zgaradi: yoki yechim umuman yo'q, yoki cheksiz ko'p. Bunday qiymatlar — «xavfli nuqtalar», ularni alohida tekshiramiz.`,
          board: [
            { type: 'formula', latex: r`(a - 1)x = 2` },
            {
              type: 'write',
              text: r`$a = 3$: $x = 1$; $\quad a = 1$: $0 \cdot x = 2$ — yo'q`,
              color: RED,
            },
            { type: 'write', text: 'Koeffitsiyent = 0 — alohida hol!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. A qo'shuv ikki, karra iks, teng to'rt. A minus ikki bo'lganda tenglama nechta yechimga ega?`,
          board: [{ type: 'formula', latex: r`(a + 2)x = 4, \quad a = -2` }],
          check: {
            question: r`$(a + 2)x = 4$ tenglama $a = -2$ da:`,
            choices: [
              'Yechimga ega emas',
              'Bitta yechim: $x = 0$',
              'Cheksiz ko‘p yechim',
              'Bitta yechim: $x = -2$',
            ],
            answerIndex: 0,
            explanation: r`$a = -2$ da $0 \cdot x = 4$ — hech qanday $x$ uchun to'g'ri emas. Cheksiz ko'p yechim o'ng tomon ham $0$ bo'lganda bo'lardi.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Tenglamadagi tayinlangan, lekin qiymati oldindan berilmagan son \textbf{parametr} deyiladi. Parametrli tenglamani \textbf{yechish} — parametrning \emph{har bir} qiymati uchun yechimlar to'plamini ko'rsatish.
\end{definition}
\begin{rule}[$ax = b$ tenglama]
\begin{itemize}
\item $a \ne 0$: yagona yechim $x = \dfrac{b}{a}$;
\item $a = 0$, $b = 0$: $0 \cdot x = 0$ — har qanday $x$ yechim;
\item $a = 0$, $b \ne 0$: $0 \cdot x = b$ — yechim yo'q.
\end{itemize}
\end{rule}
\textbf{Nega?} Ikkala tomonni $a$ ga bo'lish faqat $a \ne 0$ da mumkin. Shuning uchun parametrli ifodaga bo'lishdan oldin u nolga teng bo'ladigan qiymatlarni alohida ko'rib chiqamiz.

\textbf{Kvadrat tenglama} $ax^2 + bx + c = 0$ parametr bilan: avval bosh koeffitsiyent nolga teng holini tekshiramiz (tenglama chiziqli bo'lib qoladi!), keyin $a \ne 0$ da diskriminantni.`,
      steps: [
        {
          say: r`Endi aniq ta'riflar. Parametr — tenglamadagi tayinlangan, lekin bizga oldindan aytilmagan son. Parametrli tenglamani yechish — parametrning har bir qiymati uchun yechimni ko'rsatish degani. Birorta qiymatni ham tashlab ketmaslik kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Parametr — tayinlangan, lekin noma’lum son', color: BLUE },
            { type: 'write', text: 'Yechish — HAR BIR $a$ uchun javob', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Chiziqli tenglama a iks teng b uchun uchta hol. A nol emas — yagona yechim, b ni a ga bo'lamiz. A nol va b nol — nol teng nol, har qanday iks yechim. A nol, b nol emas — yechim yo'q. Nega bunday ajratamiz? Chunki ikkala tomonni a ga bo'lish faqat a nol bo'lmaganda mumkin. Nolga bo'lib bo'lmaydi!`,
          board: [
            { type: 'write', text: r`$ax = b$:`, color: BLUE },
            { type: 'write', text: r`$a \ne 0$: $\ x = \frac{b}{a}$ — yagona` },
            { type: 'write', text: r`$a = 0, \ b = 0$: $\ x$ — ixtiyoriy` },
            { type: 'write', text: r`$a = 0, \ b \ne 0$: yechim yo'q` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kvadrat tenglamada ham shunday xavfli nuqta bor — bosh koeffitsiyent. Agar iks kvadrat oldidagi son parametrga bog'liq bo'lsa, avval u nolga teng holni tekshiramiz: unda tenglama chiziqli bo'lib qoladi va diskriminant ishlamaydi. Faqat keyin, bosh koeffitsiyent nol bo'lmaganda, D ni hisoblaymiz.`,
          board: [
            { type: 'write', text: r`$ax^2 + bx + c = 0$ (parametr bilan):`, color: BLUE },
            { type: 'write', text: r`1) $a = 0$ — tenglama chiziqli!` },
            { type: 'write', text: r`2) $a \ne 0$ — diskriminant $D$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. A kvadrat ayiruv to'rt, karra iks, teng a ayiruv ikki. A ning qaysi qiymatida tenglama cheksiz ko'p yechimga ega? Koeffitsiyentni nolga aylantiradigan qiymatlarni toping va o'ng tomonni tekshiring.`,
          board: [{ type: 'formula', latex: r`(a^2 - 4)\,x = a - 2` }],
          check: {
            question: 'Tenglama $a$ ning qaysi qiymatida cheksiz ko‘p yechimga ega?',
            choices: ['$a = 2$', '$a = -2$', r`$a = \pm 2$`, '$a = 0$'],
            answerIndex: 0,
            explanation: r`$a^2 - 4 = 0$ da $a = \pm 2$. $a = 2$: $0 \cdot x = 0$ — cheksiz ko'p yechim. $a = -2$: $0 \cdot x = -4$ — yechim yo'q. $a = 0$: $-4x = -2$, $x = \tfrac{1}{2}$ — bitta yechim.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Diskriminant usuli.} $x^2 - 4x + a = 0$: $\ D = 16 - 4a$. $\ a < 4$ — ikki ildiz, $a = 4$ — bitta ($x = 2$), $a > 4$ — ildiz yo'q.

\textbf{Grafik usul.} Parametrni bir tomonga ajratamiz: $x^2 - 4x + 3 = a$. Ildizlar soni — $y = x^2 - 4x + 3$ parabola bilan $y = a$ gorizontal to'g'ri chiziq kesishish nuqtalari soni. Parabola uchi $(2;\ -1)$:
\[ a > -1 \text{ — } 2 \text{ ta}, \qquad a = -1 \text{ — } 1 \text{ ta}, \qquad a < -1 \text{ — ildiz yo'q}. \]
Grafik usul parametrni ajratish oson bo'lganda va tenglama murakkabroq (modul bilan va h.k.) bo'lganda ayniqsa qulay.`,
      steps: [
        {
          say: r`Birinchi usul — diskriminant. Iks kvadrat ayiruv to'rt iks qo'shuv a teng nol. Bosh koeffitsiyent bir — xavfli nuqta yo'q. D teng o'n olti ayiruv to'rt a. D musbat bo'lsa, ya'ni a to'rtdan kichik — ikki ildiz. A to'rt — bitta ildiz, iks ikki. A to'rtdan katta — ildiz yo'q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 4x + a = 0$, $\quad D = 16 - 4a$`, color: BLUE },
            {
              type: 'write',
              text: r`$a < 4$ — $2$ ta, $\ a = 4$ — $1$ ta, $\ a > 4$ — yo'q`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi usul — grafik. Parametrni bir tomonga o'tkazamiz: iks kvadrat ayiruv to'rt iks qo'shuv uch teng a. Chap tomon — parabola, uchi ikki va minus bir nuqtada. O'ng tomon — gorizontal to'g'ri chiziq y teng a. Chiziqni yuqoriga-pastga suramiz: uchdan yuqorida — ikkita kesishish, aynan uchda — bitta, pastda — birorta ham yo'q. Kesishishlar soni — ildizlar soni!`,
          board: [
            { type: 'write', text: r`$x^2 - 4x + 3 = a$, uchi $(2;\ -1)$`, color: BLUE },
            {
              type: 'write',
              text: r`$a > -1$ — $2$; $\ a = -1$ — $1$; $\ a < -1$ — $0$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'line', from: [-8, 2], to: [8, 2], color: GREEN },
            { type: 'line', from: [-8, -1], to: [8, -1], color: RED },
            { type: 'line', from: [-8, -3], to: [8, -3], color: GRAY },
            { type: 'point', at: [2, -1], label: '(2; −1)' },
          ],
        },
        {
          say: r`Endi siz. Iks kvadrat qo'shuv olti iks qo'shuv a teng nol tenglama a ning qaysi qiymatida aynan bitta ildizga ega?`,
          board: [{ type: 'formula', latex: r`x^2 + 6x + a = 0 \ \text{— bitta ildiz}` }],
          check: {
            question: r`$a$ ning qaysi qiymatida $x^2 + 6x + a = 0$ bitta ildizga ega?`,
            choices: ['$9$', '$-9$', '$36$', '$3$'],
            answerIndex: 0,
            explanation: r`$D = 36 - 4a = 0$, $\ a = 9$: $\ x^2 + 6x + 9 = (x + 3)^2$, ildiz $x = -3$. ($36$ — $4$ ga bo'lish unutilgan; $-9$ — ishora xatosi; $3$ — ildiz bilan adashtirilgan.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$a$ ning qanday qiymatlarida $x^2 - 2x + a = 0$ tenglama ikki xil ildizga ega?
\end{example}
\begin{solution}
$D = 4 - 4a > 0$, $\ a < 1$.
\end{solution}
\begin{example}
$a$ ning har bir qiymati uchun $ax - a = 3x - 2$ tenglamani yeching.
\end{example}
\begin{solution}
$(a - 3)x = a - 2$. $\ a \ne 3$: $x = \dfrac{a - 2}{a - 3}$; $\ a = 3$: $0 \cdot x = 1$ — yechim yo'q.
\end{solution}
\begin{example}
$a$ ning qanday qiymatlarida $(a - 1)x^2 + 2x + 1 = 0$ tenglama aynan bitta ildizga ega?
\end{example}
\begin{solution}
$a = 1$: $2x + 1 = 0$, $x = -\tfrac{1}{2}$ — bitta ildiz. $a \ne 1$: $D = 4 - 4(a - 1) = 8 - 4a = 0$, $a = 2$ ($x^2 + 2x + 1 = (x + 1)^2$). Javob: $a \in \{1;\ 2\}$.
\end{solution}
\begin{example}
$|x^2 - 4x + 3| = a$ tenglama $a = 1$ da nechta ildizga ega?
\end{example}
\begin{solution}
$y = |x^2 - 4x + 3|$ grafigi: parabolaning $x$ o'qidan pastdagi qismi yuqoriga aks ettiriladi, «tepalik» $(2;\ 1)$ da. $y = 1$ to'g'ri chiziq tepalikka tegadi va yana ikki joyda kesadi: $3$ ta ildiz ($2 - \sqrt{2}$, $2$, $2 + \sqrt{2}$).
\end{solution}
\begin{example}[imtihon darajasi]
$a$ ning qanday qiymatlarida $x^2 + ax + 4 = 0$ tenglama ikkita har xil musbat ildizga ega?
\end{example}
\begin{solution}
$D = a^2 - 16 > 0$; Viet: $x_1 x_2 = 4 > 0$, $\ x_1 + x_2 = -a > 0$. Demak $|a| > 4$ va $a < 0$: $\ a < -4$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: a ning qanday qiymatlarida iks kvadrat ayiruv ikki iks qo'shuv a teng nol ikki xil ildizga ega? Bosh koeffitsiyent bir, xavfli nuqta yo'q. Ikki xil ildiz — D qat'iy musbat: to'rt ayiruv to'rt a noldan katta, a birdan kichik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - 2x + a = 0$, ikki xil ildiz`, color: BLUE },
            { type: 'write', text: r`$D = 4 - 4a > 0 \ \Rightarrow\ a < 1$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: a iks ayiruv a teng uch iks ayiruv ikki. Iksli hadlarni chapga yig'amiz: a ayiruv uch, karra iks, teng a ayiruv ikki. Xavfli nuqta — a ayiruv uch nolga teng bo'ladigan qiymat. A ning qaysi qiymatida tenglama yechimga ega emas?`,
          board: [
            { type: 'write', text: r`2) $ax - a = 3x - 2$`, color: BLUE },
            { type: 'formula', latex: r`(a - 3)\,x = a - 2` },
          ],
          check: {
            question: '$a$ ning qaysi qiymatida tenglama yechimga ega emas?',
            choices: ['$a = 3$', '$a = 2$', '$a = 0$', '$a = -3$'],
            answerIndex: 0,
            explanation: r`$a = 3$: $0 \cdot x = 1$ — yechim yo'q. $a = 2$: $-x = 0$, $x = 0$ — yechim bor; $a = 0$: $x = \tfrac{2}{3}$; $a = -3$: $x = \tfrac{5}{6}$. Qolgan hamma $a$ da $x = \tfrac{a - 2}{a - 3}$.`,
          },
        },
        {
          say: r`Uchinchisi — bosh koeffitsiyent parametrga bog'liq: a ayiruv bir, karra iks kvadrat, qo'shuv ikki iks qo'shuv bir teng nol. Aynan bitta ildizga ega bo'ladigan barcha a larni toping. Rejani eslang: avval bosh koeffitsiyent nol bo'lgan holni tekshiring!`,
          board: [
            { type: 'write', text: r`3) $(a - 1)x^2 + 2x + 1 = 0$ — bitta ildiz`, color: BLUE },
            { type: 'write', text: r`$a = 1$: $\ 2x + 1 = 0$` },
            { type: 'write', text: r`$a \ne 1$: $\ D = 4 - 4(a - 1) = 8 - 4a$` },
          ],
          check: {
            question: '$a$ ning barcha qiymatlari:',
            choices: [r`$\{1;\ 2\}$`, r`$\{2\}$`, r`$\{1\}$`, r`$\{0;\ 2\}$`],
            answerIndex: 0,
            explanation: r`$a = 1$: $x = -\tfrac{1}{2}$ — bitta ildiz. $a \ne 1$: $8 - 4a = 0$, $a = 2$, $\ (x + 1)^2 = 0$. Javob $\{1; 2\}$. Faqat $\{2\}$ — chiziqli hol unutilgan.`,
          },
        },
        {
          say: r`To'rtinchisi — grafik usul o'zini ko'rsatadi. Modul iks kvadrat ayiruv to'rt iks qo'shuv uch teng a. Grafikni yasaymiz: parabolaning o'qdan pastdagi qismini yuqoriga ag'daramiz — ikki va bir nuqtada «tepalik» hosil bo'ladi. A teng bir bo'lsa, nechta ildiz? Chiziqni chizib, kesishishlarni sanang.`,
          board: [
            { type: 'write', text: r`4) $|x^2 - 4x + 3| = a$, $\ a = 1$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'abs(x^2 - 4*x + 3)', color: BLUE },
            { type: 'line', from: [-8, 1], to: [8, 1], color: RED },
            { type: 'point', at: [2, 1], label: '(2; 1)' },
          ],
          check: {
            question: r`$|x^2 - 4x + 3| = 1$ tenglama nechta ildizga ega?`,
            choices: ['$3$', '$2$', '$4$', '$1$'],
            answerIndex: 0,
            explanation: r`$x^2 - 4x + 3 = 1$: $x = 2 \pm \sqrt{2}$ — ikkita; $\ x^2 - 4x + 3 = -1$: $(x - 2)^2 = 0$, $x = 2$ — bitta. Jami $3$. ($4$ ta ildiz $0 < a < 1$ da, $2$ ta $a > 1$ yoki $a = 0$ da bo'ladi.)`,
          },
        },
        {
          say: r`Va imtihon darajasi. A ning qanday qiymatlarida iks kvadrat qo'shuv a iks qo'shuv to'rt teng nol ikkita har xil musbat ildizga ega? Uchta shart: ildizlar har xil — D musbat; ikkalasi musbat — Viet bo'yicha ko'paytma musbat va yig'indi musbat. Ko'paytma to'rt — har doim musbat. Yig'indi — minus a.`,
          board: [
            { type: 'write', text: r`5) $x^2 + ax + 4 = 0$: ikki xil musbat ildiz`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{cases} D = a^2 - 16 > 0 \\ x_1 x_2 = 4 > 0 \\ x_1 + x_2 = -a > 0 \end{cases}`,
            },
          ],
          check: {
            question: '$a$ ning qiymatlari:',
            choices: [r`$a < -4$`, r`$a > 4$`, r`$|a| > 4$`, r`$a < 0$`],
            answerIndex: 0,
            explanation: r`$a^2 > 16 \iff |a| > 4$; $\ -a > 0 \iff a < 0$. Birgalikda $a < -4$. ($a > 4$ da ikkala ildiz manfiy; $|a| > 4$ — yig'indi sharti unutilgan; $a < 0$ — $D$ sharti unutilgan, masalan $a = -1$ da ildiz yo'q.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Parametrli ifodaga tekshirmasdan bo'lish: «$(a - 3)x = a - 2 \Rightarrow x = \tfrac{a - 2}{a - 3}$» va shu bilan tamom — \emph{noto'g'ri}. $a = 3$ holi yo'qoldi (unda yechim yo'q).
\end{remark}
\begin{remark}[2-xato]
Bosh koeffitsiyent nolga teng holni unutish: $ax^2 - 2x + 1 = 0$ da darhol $D$ ni yozish. $a = 0$ da tenglama $-2x + 1 = 0$ — u ham ildizga ega!
\end{remark}
\begin{remark}[3-xato]
Shartni noto'g'ri tarjima qilish: «ikki xil ildiz» — $D > 0$; «ildizga ega» — $D \ge 0$ (yoki chiziqli holda yechim bor). Bularni adashtirish chegaraviy qiymatni yo'qotadi yoki ortiqcha qo'shadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — parametrli ifodaga tekshirmasdan bo'lish: iks teng a ayiruv ikki bo'lingan a ayiruv uch, deb yozib, tamom deyish. A uch bo'lganda maxraj nol — bu holda tenglama yechimga ega emas, uni alohida yozish shart. Ikkinchisi — bosh koeffitsiyent nolga teng holni unutish. A iks kvadrat ayiruv ikki iks qo'shuv birda a nol bo'lsa, tenglama chiziqli bo'ladi va uning ildizi bor!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$x = \frac{a - 2}{a - 3}$ «har doim» ✗ — $a = 3$ yo'qoldi`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$ax^2 - 2x + 1 = 0$: darhol $D$ ✗ — $a = 0$ unutildi`,
              color: RED,
            },
            { type: 'write', text: 'Xavfli nuqtalarni birinchi tekshiramiz!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — shartni noto'g'ri tarjima qilish. «Ikki xil ildiz» — D qat'iy musbat. «Ildizga ega» — D manfiy emas, nolga teng bo'lishi ham mumkin. Bitta tenglik belgisi chegaradagi qiymatni yo'qotadi yoki ortiqcha qo'shadi — imtihonda javob shu bilan noto'g'ri bo'ladi.`,
          board: [
            { type: 'write', text: r`«Ikki xil ildiz» → $D > 0$`, color: BLUE },
            { type: 'write', text: r`«Ildizga ega» → $D \ge 0$ (+ chiziqli hol)`, color: BLUE },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Siz tekshiring: a iks kvadrat ayiruv ikki iks qo'shuv bir teng nol tenglama ildizga ega bo'ladigan a ning barcha qiymatlarini toping. Ikkala xatoga ham tushmang!`,
          board: [{ type: 'formula', latex: r`ax^2 - 2x + 1 = 0 \ \text{— ildizga ega}` }],
          check: {
            question: 'Tenglama ildizga ega bo‘ladigan $a$ ning barcha qiymatlari:',
            choices: [r`$a \le 1$`, r`$a < 1$`, r`$a \le 1, \ a \ne 0$`, r`$a \ge 1$`],
            answerIndex: 0,
            explanation: r`$a = 0$: $-2x + 1 = 0$, $x = \tfrac{1}{2}$ — ildiz bor. $a \ne 0$: $D = 4 - 4a \ge 0$, $a \le 1$ ($a = 1$ da $(x - 1)^2 = 0$). Birgalikda $a \le 1$. ($a < 1$ — $a = 1$ yo'qolgan; $a \ne 0$ — chiziqli hol tashlab ketilgan.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Parametrli tenglamani yechish — parametrning \emph{har bir} qiymati uchun javob berish.
\item $ax = b$: $a \ne 0$ — yagona yechim; $a = 0$, $b = 0$ — cheksiz ko'p; $a = 0$, $b \ne 0$ — yo'q.
\item Parametrli ifodaga bo'lishdan oldin u nolga teng holni alohida ko'ramiz; kvadrat tenglamada — avval bosh koeffitsiyent.
\item Ildizlar soni: diskriminant yoki grafik usul ($y = f(x)$ va $y = a$).
\item Ildizlar ishorasi: Viet teoremasi ($x_1 x_2$, $x_1 + x_2$) va $D$.
\end{itemize}
\textbf{Keyingi mavzular:} parametrli tengsizliklar va sistemalar; 10–11-sinfda — parametrli trigonometrik va logarifmik tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Parametrli tenglamani yechish — har bir parametr qiymati uchun javob berish. Avval xavfli nuqtalarni topamiz: parametrli ifodaga bo'lishdan oldin u nol bo'ladigan holni, kvadrat tenglamada — bosh koeffitsiyent nol bo'ladigan holni. Keyin diskriminant yoki grafik usul. Ishoralar haqida savol bo'lsa — Viet teoremasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa: reja', color: BLUE },
            { type: 'write', text: '1) Xavfli nuqtalar: koeffitsiyent = 0' },
            { type: 'write', text: r`2) $D$ yoki grafik: $y = f(x)$ va $y = a$` },
            { type: 'write', text: r`3) Ishoralar — Viet: $x_1 x_2$, $\ x_1 + x_2$` },
            { type: 'write', text: '4) Javobda HAR BIR holni yozamiz', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Parametrli masalalar — imtihonda eng ko'p ball keltiradigan masalalar, chunki ularni ko'pchilik tashlab ketadi. Endi sizda reja bor. Keyingi mavzularda parametrli tengsizliklar va sistemalar bilan ishlaymiz. Omad!`,
          board: [
            { type: 'write', text: 'Keyingi: parametrli tengsizliklar va sistemalar', color: GRAY },
          ],
        },
      ],
    },
  ],
};
