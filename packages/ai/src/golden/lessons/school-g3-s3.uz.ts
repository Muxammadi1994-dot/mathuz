import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 3-sinf. Ulush (kasr) tushunchasi, to'g'ri to'rtburchak yuzasi, o'lchov birliklari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  locale: 'uz',
  grade: 3,
  plan: {
    title: 'Ulush va yuza',
    objectives: [
      "Butunni teng bo'laklarga bo'lib, ulushni kasr ko'rinishida yoza oladi",
      'Sonning ulushini topa oladi va ulushlarni taqqoslay oladi',
      "To'g'ri to'rtburchak va kvadrat yuzasini hisoblay oladi, yuzani perimetrdan ajrata oladi",
      "Uzunlik, massa va sig'im birliklarini bir-biriga o'tkaza oladi",
      "Tort, xona, bog' kabi hayotiy masalalarni ulush va yuza yordamida yecha oladi",
    ],
    prerequisites: [
      "Ko'paytirish jadvali va bo'lish",
      "Uzunlikni santimetr va metrda o'lchash",
      "To'g'ri to'rtburchak va uning perimetri",
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: teng bo'lish va perimetr",
        goal: "Teng bo'lish va to'g'ri to'rtburchak perimetrini yangilash",
        keyPoints: [
          "12 ta konfetni 3 bolaga teng bo'lsak, har biriga 12 : 3 = 4 ta",
          "Perimetr — barcha tomonlar uzunliklari yig'indisi",
        ],
        exampleIdeas: ['12 : 3 = 4', 'P = 5 + 3 + 5 + 3 = 16 sm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Ikki hayotiy savol: tortning bo'lagi va polga kerak bo'lgan kafel",
        keyPoints: [
          "Tortni 4 kishiga teng bo'lsak, har biriga qancha tegadi?",
          "Xona poliga nechta kvadrat kafel sig'adi?",
        ],
        exampleIdeas: ["tortning to'rtdan biri", 'kafellar soni'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Ulushni rasmda ko'ramiz",
        goal: "Ulush nima ekanini va maxraj katta bo'lsa bo'lak kichik bo'lishini o'quvchi o'zi ko'rishi",
        keyPoints: [
          "Tortni 4 ta teng bo'lakka bo'lsak, bitta bo'lak — 1/4",
          '1/3 va 1/8 ni rasmda taqqoslash',
        ],
        exampleIdeas: ['1/4', '1/3 > 1/8'],
      },
      {
        id: 'fraction',
        kind: 'define',
        title: 'Ulush va sonning ulushi',
        goal: "Surat, maxraj tushunchasi va sonning ulushini bo'lish orqali topish",
        keyPoints: [
          "Maxraj — butun nechta teng bo'lakka bo'lingani, surat — nechta bo'lak olingani",
          "Sonning 1/n qismi: sonni n ga bo'lamiz",
        ],
        exampleIdeas: ['12 ning 1/3 qismi = 4', '20 ning 1/4 qismi = 5'],
      },
      {
        id: 'area',
        kind: 'define',
        title: "To'g'ri to'rtburchak yuzasi",
        goal: 'Yuzani birlik kvadratlar soni sifatida tushunish va S = a · b formulasiga kelish',
        keyPoints: [
          "Yuza birlik kvadratlarda o'lchanadi: 1 sm²",
          '5 sm va 3 sm: 3 qatordan 5 tadan = 15 sm²',
          'S = a · b, kvadrat uchun S = a · a',
          "Yuza va bir tomon ma'lum bo'lsa: b = S : a",
        ],
        exampleIdeas: ['5 · 3 = 15 sm²', '4 · 4 = 16 sm²'],
      },
      {
        id: 'units',
        kind: 'method',
        title: "O'lchov birliklari",
        goal: "Uzunlik, massa va sig'im birliklarini o'tkazish usuli",
        keyPoints: [
          '1 sm = 10 mm, 1 dm = 10 sm, 1 m = 100 sm, 1 km = 1000 m',
          '1 kg = 1000 g, 1 l = 1000 ml',
          "Katta birlikdan kichigiga — ko'paytiramiz",
          'Aralash yozuvni bitta birlikka keltiramiz',
        ],
        exampleIdeas: ['3 kg = 3000 g', '2 m 35 sm = 235 sm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Zinapoya: sonning ulushi → yuza va perimetr → birliklar → yuza va ulush birga',
        keyPoints: [
          'Sonning ulushi',
          "Bitta to'rtburchakning yuzasi va perimetri",
          'Kvadrat yuzasidan tomonini topish',
          "Bog'ning ulushi yuzasi",
        ],
        exampleIdeas: [
          '20 ning 1/4 qismi = 5',
          '6 sm va 4 sm: S = 24 sm², P = 20 sm',
          'S = 36 sm² → a = 6 sm',
          "8 m × 5 m bog'ning 1/4 qismi = 10 m²",
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'risini topish",
        keyPoints: [
          "1/8 ni 1/3 dan katta deb o'ylash",
          'Yuza bilan perimetrni adashtirish',
          "1 m = 10 sm deb o'ylash",
        ],
        exampleIdeas: ['1/8 > 1/3 ✗', '4 sm va 3 sm: S = 14 ✗', '1 m 20 sm = 30 sm ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Butunni teng bo'laklarga bo'lsak, har bir bo'lak ulush bo'ladi, sonning ulushini topish uchun uni maxrajga bo'lamiz.",
          "To'g'ri to'rtburchakning yuzasi bo'yi va enining ko'paytmasiga teng: S = a · b, u kvadrat birliklarda o'lchanadi.",
          "Kattaliklarni qo'shish yoki taqqoslashdan oldin ularni bir xil birlikka keltiramiz: 1 m = 100 sm, 1 kg = 1000 g.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Teng bo'lish.} $12$ ta konfetni $3$ nafar bolaga teng bo'lsak, har biriga $12 : 3 = 4$ tadan tegadi.
\begin{definition}
Shaklning barcha tomonlari uzunliklari yig'indisi uning \textbf{perimetri} deyiladi.
\end{definition}
\begin{example}
Tomonlari $5$ sm va $3$ sm bo'lgan to'g'ri to'rtburchakning perimetri: $P = 5 + 3 + 5 + 3 = 16$ sm.
\end{example}`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun ikki qiziq narsani o'rganamiz: ulush va yuza. Avval eslaymiz: o'n ikki konfetni uch bolaga teng bo'lsak, har biriga nechtadan tegadi? To'g'ri, to'rttadan — o'n ikki bo'lingan uchga teng to'rt.`,
          board: [
            { type: 'write', text: "Teng bo'lish", color: BLUE },
            { type: 'write', text: r`12 konfet, 3 bola: $12 : 3 = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Yana eslaymiz: perimetr — shaklning hamma tomonlari yig'indisi. Qarang, to'g'ri to'rtburchakning bo'yi besh santimetr, eni uch santimetr. Tomonlarni aylanib qo'shamiz: besh, uch, besh, uch — o'n olti santimetr.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -6],
                [5, -6],
                [5, 0],
                [-5, 0],
              ],
            },
            { type: 'write', text: "Bo'yi 5 sm, eni 3 sm", color: BLUE },
            { type: 'write', text: r`$P = 5 + 3 + 5 + 3 = 16$ sm` },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[tort]
Onam tortni $4$ kishiga teng qilib kesdi. Har kimga tortning qancha qismi tegdi? Bu savolga javob — \textbf{ulush}.
\end{example}
\begin{example}[kafel]
Xona poliga tomoni $1$ m bo'lgan kvadrat kafellar terilmoqda. Nechta kafel kerak? Buni bilish uchun polning \textbf{yuzasini} topish kerak — perimetr bu savolga javob bermaydi.
\end{example}`,
      steps: [
        {
          say: r`Endi hayotiy savol. Onangiz tortni to'rt kishiga teng qilib kesdi. Har kimga tortning qancha qismi tegdi? Bu bo'lak tortning to'rtdan biri deb ataladi. Bugun buni qanday yozishni o'rganamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Tort 4 kishiga: har kimga qancha?', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, -1],
                [-6, -1],
              ],
            },
          ],
        },
        {
          say: r`Ikkinchi savol. Xonaning poliga kvadrat kafellar teriladi. Nechta kafel kerak? Perimetr bu yerda yordam bermaydi — polning yuzasini bilish kerak. Yuza nima ekanini ham bugun bilib olamiz.`,
          board: [
            { type: 'write', text: '2) Polga nechta kvadrat kafel kerak?', color: BLUE },
            { type: 'write', text: 'Ulush va yuza kerak!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Tortni $4$ ta \textbf{teng} bo'lakka bo'lsak, bitta bo'lak tortning \emph{to'rtdan biri} bo'ladi va $\frac{1}{4}$ deb yoziladi.

Endi ikkita bir xil tortni olamiz. Birini $3$ ta, ikkinchisini $8$ ta teng bo'lakka bo'lamiz. Rasmda ko'rinadiki, $\frac{1}{3}$ bo'lak $\frac{1}{8}$ bo'lakdan katta:
\[ \frac{1}{3} > \frac{1}{8}. \]
Butun qancha ko'p bo'lakka bo'linsa, har bir bo'lak shuncha \textbf{kichik} bo'ladi.`,
      steps: [
        {
          say: r`Keling, tortni chizamiz va to'rtta teng bo'lakka bo'lamiz. Qizil bilan belgilangan bitta bo'lak — tortning to'rtdan biri. Uni shunday yozamiz: chiziqning ostida to'rt, ustida bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Tort 4 ta teng bo'lakka", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, -1],
                [-6, -1],
              ],
            },
            { type: 'line', from: [-3, -3], to: [-3, -1] },
            { type: 'line', from: [0, -3], to: [0, -1] },
            { type: 'line', from: [3, -3], to: [3, -1] },
            { type: 'line', from: [-6, -3.3], to: [-3, -3.3], color: RED },
            { type: 'write', text: r`Bitta bo'lak: $\frac{1}{4}$`, color: GREEN },
          ],
        },
        {
          say: r`Endi ikkita bir xil tort. Tepadagisini uchta bo'lakka, pastdagisini sakkizta bo'lakka bo'ldim. Qaysi bo'lak kattaroq: uchdan bir yoki sakkizdan bir? Qarang, sakkizta bo'lak ancha mayda!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [6, -2],
                [6, 0],
                [-6, 0],
              ],
            },
            { type: 'line', from: [-2, -2], to: [-2, 0] },
            { type: 'line', from: [2, -2], to: [2, 0] },
            { type: 'line', from: [-6, -2.3], to: [-2, -2.3], color: RED },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, -4],
                [-6, -4],
              ],
            },
            { type: 'line', from: [-4.5, -6], to: [-4.5, -4] },
            { type: 'line', from: [-3, -6], to: [-3, -4] },
            { type: 'line', from: [-1.5, -6], to: [-1.5, -4] },
            { type: 'line', from: [0, -6], to: [0, -4] },
            { type: 'line', from: [1.5, -6], to: [1.5, -4] },
            { type: 'line', from: [3, -6], to: [3, -4] },
            { type: 'line', from: [4.5, -6], to: [4.5, -4] },
            { type: 'line', from: [-6, -6.3], to: [-4.5, -6.3], color: RED },
            { type: 'write', text: r`$\frac{1}{3} > \frac{1}{8}$`, color: GREEN },
          ],
        },
        {
          say: r`Demak, butun qancha ko'p bo'lakka bo'linsa, bo'laklar shuncha kichik bo'ladi. Endi siz ayting: tortning yarmi kattami yoki beshdan biri? Rasmni ko'z oldingizga keltiring.`,
          board: [
            { type: 'write', text: "Bo'lak ko'p — bo'lak kichik", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Qaysi ulush katta: $\frac{1}{2}$ yoki $\frac{1}{5}$?`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{5}$`, 'Ular teng'],
            answerIndex: 0,
            explanation: r`Tortni $2$ ga bo'lsak, bo'laklar $5$ ga bo'lgandagidan katta bo'ladi: $\frac{1}{2} > \frac{1}{5}$.`,
          },
        },
      ],
    },
    /* 4. fraction (define) */
    {
      materialLatex: r`\begin{definition}
Butunni teng bo'laklarga bo'lsak, har bir bo'lak \textbf{ulush} deyiladi. $\frac{1}{4}$ yozuvida chiziq ostidagi son — \textbf{maxraj} (butun nechta teng bo'lakka bo'lingan), ustidagi son — \textbf{surat} (nechta bo'lak olingan).
\end{definition}
Masalan, $\frac{3}{4}$ — to'rtta teng bo'lakdan uchtasi olingan.
\begin{rule}
Sonning ulushini topish uchun sonni maxrajga bo'lamiz:
\[ 12 \text{ ning } \frac{1}{3} \text{ qismi} = 12 : 3 = 4. \]
\end{rule}`,
      steps: [
        {
          say: r`Endi yangi so'zlar. Chiziq ostidagi son — maxraj: butunni nechta teng bo'lakka bo'lganimizni aytadi. Chiziq ustidagi son — surat: nechta bo'lak olganimizni aytadi. Masalan, to'rtdan uch — to'rtta bo'lakdan uchtasi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{3}{4}` },
            { type: 'write', text: "3 — surat: nechta bo'lak olindi", color: BLUE },
            { type: 'write', text: "4 — maxraj: nechta teng bo'lak", color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi sonning ulushi. O'n ikki konfetning uchdan bir qismi qancha? Konfetlarni uchta teng to'pga bo'lamiz — bitta to'pda to'rtta. Demak sonning ulushini topish uchun sonni maxrajga bo'lamiz!`,
          board: [
            { type: 'write', text: r`12 ning $\frac{1}{3}$ qismi:` },
            { type: 'write', text: r`$12 : 3 = 4$`, color: GREEN },
            { type: 'write', text: "Sonni maxrajga bo'lamiz", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Savatda o'n beshta olma bor. Ularning beshdan bir qismi nechta olma? Maxrajga bo'lishni unutmang!`,
          board: [{ type: 'write', text: r`15 ning $\frac{1}{5}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$15$ ning $\frac{1}{5}$ qismi nechaga teng?`,
            choices: ['$3$', '$5$', '$10$', '$75$'],
            answerIndex: 0,
            explanation: r`Sonni maxrajga bo'lamiz: $15 : 5 = 3$.`,
          },
        },
      ],
    },
    /* 5. area (define) */
    {
      materialLatex: r`\begin{definition}
Shaklning \textbf{yuzasi} — u egallagan tekislik qismining kattaligi. Yuza kvadrat birliklarda o'lchanadi: tomoni $1$ sm bo'lgan kvadratning yuzasi $1$ kvadrat santimetr ($1\ \text{sm}^2$).
\end{definition}
Bo'yi $5$ sm, eni $3$ sm bo'lgan to'g'ri to'rtburchakka $3$ qatordan $5$ tadan birlik kvadrat sig'adi: $5\cdot 3 = 15$ ta. Demak uning yuzasi $15\ \text{sm}^2$.
\begin{rule}
To'g'ri to'rtburchakning yuzasi bo'yi va enining ko'paytmasiga teng:
\[ S = a\cdot b. \]
Kvadrat uchun $S = a\cdot a$. Yuza va bir tomon ma'lum bo'lsa, ikkinchi tomon: $b = S : a$.
\end{rule}`,
      steps: [
        {
          say: r`Endi yuza. Tomoni bir santimetr bo'lgan kichkina kvadratni olamiz — bu birlik kvadrat. Uning yuzasi bir kvadrat santimetr. Yuzani o'lchash — shaklga nechta shunday kvadrat sig'ishini sanash demak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Birlik kvadrat', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [1, -3],
                [1, -1],
                [-1, -1],
              ],
            },
            { type: 'write', text: r`Tomoni 1 sm, yuzasi $1\ \text{sm}^2$` },
          ],
        },
        {
          say: r`Endi bo'yi besh, eni uch santimetr bo'lgan to'rtburchakni birlik kvadratlarga bo'laman. Har bir qatorda beshta kvadrat, qatorlar esa uchta. Hammasini birma-bir sanash shart emas: besh karra uch — o'n besh!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -6],
                [5, -6],
                [5, 0],
                [-5, 0],
              ],
            },
            { type: 'line', from: [-3, -6], to: [-3, 0] },
            { type: 'line', from: [-1, -6], to: [-1, 0] },
            { type: 'line', from: [1, -6], to: [1, 0] },
            { type: 'line', from: [3, -6], to: [3, 0] },
            { type: 'line', from: [-5, -4], to: [5, -4] },
            { type: 'line', from: [-5, -2], to: [5, -2] },
            { type: 'write', text: r`3 qator, har birida 5 ta: $5\cdot 3 = 15$` },
            { type: 'write', text: r`$S = 15\ \text{sm}^2$`, color: GREEN },
          ],
        },
        {
          say: r`Demak to'g'ri to'rtburchakning yuzasi bo'yi karra eni. Kvadratda hamma tomonlar teng, shuning uchun tomonni o'ziga ko'paytiramiz. Yuza va bitta tomon ma'lum bo'lsa, ikkinchi tomonni bo'lish bilan topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yuza formulasi', color: BLUE },
            { type: 'formula', latex: r`S = a\cdot b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Kvadrat: $S = a\cdot a$` },
            { type: 'write', text: r`Tomon: $b = S : a$` },
          ],
        },
        {
          say: r`Qani, hisoblang. Kvadratning tomoni to'rt santimetr. Uning yuzasi qancha? Javobni kvadrat santimetrda ayting.`,
          board: [{ type: 'write', text: r`Kvadrat, $a = 4$ sm. $S = \ ?$`, color: RED }],
          check: {
            question: r`Tomoni $4$ sm bo'lgan kvadratning yuzasi qancha?`,
            choices: [r`$16\ \text{sm}^2$`, r`$8\ \text{sm}^2$`, r`$16$ sm`, r`$12\ \text{sm}^2$`],
            answerIndex: 0,
            explanation: r`$S = a\cdot a = 4\cdot 4 = 16\ \text{sm}^2$. $16$ sm — bu perimetr, yuza emas.`,
          },
        },
      ],
    },
    /* 6. units (method) */
    {
      materialLatex: r`\begin{rule}[o'lchov birliklari]
\begin{itemize}
\item Uzunlik: $1\ \text{sm} = 10\ \text{mm}$, $1\ \text{dm} = 10\ \text{sm}$, $1\ \text{m} = 100\ \text{sm}$, $1\ \text{km} = 1000\ \text{m}$.
\item Massa: $1\ \text{kg} = 1000\ \text{g}$.
\item Sig'im: $1\ \text{l} = 1000\ \text{ml}$.
\end{itemize}
\end{rule}
Katta birlikdan kichigiga o'tishda \textbf{ko'paytiramiz}: $3\ \text{kg} = 3\cdot 1000 = 3000\ \text{g}$.

Aralash yozuvni bitta birlikka keltiramiz: $2\ \text{m}\ 35\ \text{sm} = 200 + 35 = 235\ \text{sm}$.

Kattaliklarni qo'shish yoki taqqoslashdan oldin ularni \textbf{bir xil birlikka} keltiramiz.`,
      steps: [
        {
          say: r`Endi o'lchov birliklari. Bir metrda yuz santimetr, bir kilometrda ming metr. Bir kilogrammda ming gramm, bir litrda ming millilitr. Bu jadvalni daftaringizga yozib qo'ying!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Birliklar', color: BLUE },
            { type: 'write', text: '1 sm = 10 mm, 1 dm = 10 sm' },
            { type: 'write', text: '1 m = 100 sm, 1 km = 1000 m' },
            { type: 'write', text: '1 kg = 1000 g, 1 l = 1000 ml' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Katta birlikdan kichigiga o'tsak, ko'paytiramiz. Uch kilogramm — uch karra ming, uch ming gramm. Ikki metr o'ttiz besh santimetr-chi? Ikki metr — ikki yuz santimetr, qo'shuv o'ttiz besh — ikki yuz o'ttiz besh santimetr.`,
          board: [
            { type: 'write', text: r`$3$ kg $= 3\cdot 1000 = 3000$ g`, color: GREEN },
            { type: 'write', text: r`$2$ m $35$ sm $= 200 + 35 = 235$ sm`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz bajaring. Besh metr necha santimetr bo'ladi? Bir metrda nechta santimetr borligini eslang.`,
          board: [{ type: 'write', text: r`$5$ m $= \ ?$ sm`, color: RED }],
          check: {
            question: r`$5$ m necha santimetr?`,
            choices: ['$500$ sm', '$50$ sm', '$5000$ sm', '$105$ sm'],
            answerIndex: 0,
            explanation: r`$1$ m $= 100$ sm, shuning uchun $5$ m $= 5\cdot 100 = 500$ sm.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$20$ ning $\frac{1}{4}$ qismini toping.
\end{example}
\begin{solution}
$20 : 4 = 5$.
\end{solution}
\begin{example}
To'g'ri to'rtburchakning bo'yi $6$ sm, eni $4$ sm. Uning yuzasi va perimetrini toping.
\end{example}
\begin{solution}
$S = 6\cdot 4 = 24\ \text{sm}^2$. $\ P = 6 + 4 + 6 + 4 = 20$ sm.
\end{solution}
\begin{example}
Kvadratning yuzasi $36\ \text{sm}^2$. Uning tomoni nechaga teng?
\end{example}
\begin{solution}
Qaysi son o'ziga ko'paytirilsa $36$ chiqadi? $6\cdot 6 = 36$, demak tomoni $6$ sm.
\end{solution}
\begin{example}[bog']
Bog'ning bo'yi $8$ m, eni $5$ m. Bog'ning $\frac{1}{4}$ qismiga gul ekildi. Gullar qancha yuzani egallaydi?
\end{example}
\begin{solution}
Bog'ning yuzasi: $8\cdot 5 = 40\ \text{m}^2$. Uning $\frac{1}{4}$ qismi: $40 : 4 = 10\ \text{m}^2$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: yigirmaning to'rtdan bir qismi. Maxrajga bo'lamiz: yigirma bo'lingan to'rt — besh. Oson-a?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) 20 ning $\frac{1}{4}$ qismi`, color: BLUE },
            { type: 'write', text: r`$20 : 4 = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: bo'yi olti, eni to'rt santimetr. Yuzasi — olti karra to'rt, yigirma to'rt kvadrat santimetr. Perimetri — olti, to'rt, olti, to'rt, jami yigirma santimetr. Qarang, bular har xil narsalar!`,
          board: [
            { type: 'write', text: '2) 6 sm va 4 sm', color: BLUE },
            { type: 'write', text: r`Yuza: $S = 6\cdot 4 = 24\ \text{sm}^2$`, color: GREEN },
            { type: 'write', text: r`Perimetr: $P = 6 + 4 + 6 + 4 = 20$ sm` },
          ],
        },
        {
          say: r`Uchinchisi: kvadratning yuzasi o'ttiz olti kvadrat santimetr. Tomoni-chi? Qaysi son o'ziga ko'paytirilsa o'ttiz olti chiqadi? Jadvalni eslaymiz: olti karra olti — o'ttiz olti. Demak tomoni olti santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) Kvadrat, $S = 36\ \text{sm}^2$. $a = \ ?$`, color: BLUE },
            { type: 'write', text: r`$6\cdot 6 = 36$` },
            { type: 'write', text: r`$a = 6$ sm`, color: GREEN },
          ],
          check: {
            question: r`To'g'ri to'rtburchakning yuzasi $24\ \text{sm}^2$, bo'yi $8$ sm. Eni nechaga teng?`,
            choices: ['$3$ sm', '$16$ sm', '$4$ sm', '$32$ sm'],
            answerIndex: 0,
            explanation: r`$b = S : a = 24 : 8 = 3$ sm. Tekshiramiz: $8\cdot 3 = 24$.`,
          },
        },
        {
          say: r`To'rtinchisi — bog' masalasi. Bog'ning bo'yi sakkiz metr, eni besh metr. Uning to'rtdan bir qismiga gul ekildi. Avval butun bog'ning yuzasini topamiz: sakkiz karra besh — qirq kvadrat metr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "4) Bog' 8 m va 5 m, gul — $\\frac{1}{4}$ qismi", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -6],
                [4, -6],
                [4, -1],
                [-4, -1],
              ],
            },
            { type: 'line', from: [-2, -6], to: [-2, -1], color: RED },
            { type: 'write', text: r`Bog': $8\cdot 5 = 40\ \text{m}^2$` },
          ],
        },
        {
          say: r`Endi qirq kvadrat metrning to'rtdan bir qismini topamiz: qirq bo'lingan to'rt — o'n. Gullar o'n kvadrat metr joyni egallaydi. Mana, ulush va yuza bitta masalada birlashdi!`,
          board: [
            { type: 'write', text: r`Gul: $40 : 4 = 10\ \text{m}^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Xonaning bo'yi $6$ m, eni $3$ m. Polning $\frac{1}{2}$ qismiga gilam to'shaldi. Gilamning yuzasi qancha?`,
            choices: [r`$9\ \text{m}^2$`, r`$18\ \text{m}^2$`, r`$9$ m`, r`$4\ \text{m}^2$`],
            answerIndex: 0,
            explanation: r`Pol: $6\cdot 3 = 18\ \text{m}^2$. Uning yarmi: $18 : 2 = 9\ \text{m}^2$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\frac{1}{8} > \frac{1}{3}$, chunki $8 > 3$ — \emph{noto'g'ri}. Bo'laklar qancha ko'p bo'lsa, ular shuncha mayda: $\frac{1}{8} < \frac{1}{3}$.
\end{remark}
\begin{remark}[2-xato]
Yuza bilan perimetrni adashtirish. $4$ sm va $3$ sm li to'g'ri to'rtburchak uchun $S = 4 + 3 + 4 + 3 = 14$ — \emph{noto'g'ri}, bu perimetr. Yuza: $S = 4\cdot 3 = 12\ \text{sm}^2$.
\end{remark}
\begin{remark}[3-xato]
$1\ \text{m} = 10\ \text{sm}$ deb o'ylash. To'g'risi: $1\ \text{m} = 100\ \text{sm}$. Shuning uchun $1\ \text{m}\ 20\ \text{sm} = 120\ \text{sm}$, $30$ sm emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: sakkiz uchdan katta, demak sakkizdan bir ham katta deb o'ylash. Yo'q! Tortni sakkizga bo'lsak, bo'laklar mayda bo'ladi. Sakkizdan bir uchdan birdan kichik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{8} > \frac{1}{3}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{1}{8} < \frac{1}{3}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: yuzani topish o'rniga tomonlarni qo'shib yuborish. To'rt va uch santimetrlik to'rtburchakda o'n to'rt — bu perimetr! Yuza esa to'rt karra uch, o'n ikki kvadrat santimetr.`,
          board: [
            { type: 'write', text: r`$S = 4 + 3 + 4 + 3 = 14$ ✗`, color: RED },
            { type: 'write', text: r`$S = 4\cdot 3 = 12\ \text{sm}^2$ ✓`, color: GREEN },
            { type: 'write', text: "Yuza — ko'paytma, perimetr — yig'indi" },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: bir metrni o'n santimetr deb o'ylash. Bir metrda yuz santimetr bor! Shuning uchun bir metr yigirma santimetr — bir yuz yigirma santimetr. Qani, o'zingiz sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ m $20$ sm $= 30$ sm ✗`, color: RED },
            { type: 'write', text: r`$1$ m $20$ sm $= 100 + 20 = 120$ sm ✓`, color: GREEN },
          ],
          check: {
            question: r`$2$ kg $500$ g necha gramm?`,
            choices: ['$2500$ g', '$700$ g', '$2050$ g', '$25$ g'],
            answerIndex: 0,
            explanation: r`$2$ kg $= 2000$ g, $\ 2000 + 500 = 2500$ g.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ulush — butunning teng bo'lagi. Maxraj — nechta bo'lak, surat — nechta olingan. Sonning ulushi: sonni maxrajga bo'lamiz.
\item Maxraj katta bo'lsa, bo'lak kichik: $\frac{1}{8} < \frac{1}{3}$.
\item To'g'ri to'rtburchak yuzasi: $S = a\cdot b$, kvadrat birliklarda ($\text{sm}^2$, $\text{m}^2$).
\item $1\ \text{m} = 100\ \text{sm}$, $1\ \text{kg} = 1000\ \text{g}$, $1\ \text{l} = 1000\ \text{ml}$; avval bir xil birlikka keltiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} sonning bir nechta ulushini topish, kasrlar, ko'p xonali sonlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ulush — butunning teng bo'lagi, sonning ulushini topish uchun uni maxrajga bo'lamiz. To'g'ri to'rtburchakning yuzasi — bo'yi karra eni. Birliklarni esa doim bir xil qilib olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`12 ning $\frac{1}{3}$ qismi $= 12 : 3 = 4$` },
            { type: 'formula', latex: r`S = a\cdot b` },
            { type: 'write', text: '1 m = 100 sm, 1 kg = 1000 g', color: RED },
          ],
        },
        {
          say: r`Bugun tortni bo'ldik, kvadratlarni sanadik va bog'ga gul ektik. Uyda xonangizning bo'yi va enini qadam bilan o'lchab, yuzasini taxminan hisoblab ko'ring. Barakalla, siz ajoyib ishladingiz!`,
          board: [
            { type: 'write', text: 'Uyga: xonangiz yuzasini toping', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
