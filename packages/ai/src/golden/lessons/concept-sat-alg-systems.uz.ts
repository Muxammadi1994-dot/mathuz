import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Tushuncha darsi: ikki noma'lumli chiziqli tenglamalar sistemasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s3',
  conceptId: 'sat-alg-systems',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Ikki noma’lumli chiziqli tenglamalar sistemasi',
    objectives: [
      'Sistema yechimi — ikkala tenglamani qanoatlantiruvchi (x; y) juftlik ekanini tushuntira oladi',
      'Sistemani grafik usulda yecha oladi va yechimlar soni (bitta, yo‘q, cheksiz) ni aniqlay oladi',
      'Sistemani o‘rniga qo‘yish va qo‘shish usullari bilan yecha oladi',
      'Matnli masalaga sistema tuza oladi',
      'Parametrli sistemada yechim yo‘q bo‘lish shartini topa oladi',
    ],
    prerequisites: [
      'Bir noma’lumli chiziqli tenglama',
      'Chiziqli funksiya va uning grafigi',
      'Koordinata tekisligi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: ikki noma’lumli tenglama',
        goal: 'Ikki noma’lumli tenglama va uning yechimi (x; y) juftlik ekanini yangilash',
        keyPoints: ['2x + y = 7: (2; 3), (0; 7), (3; 1) …', 'Yechimlar cheksiz ko‘p'],
        exampleIdeas: ['3x + y = 10 ning yechimi'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bitta shart yetmaydi',
        goal: 'Ikki shartli masala ikki tenglamaga olib kelishini ko‘rsatish',
        keyPoints: ['Sinfda 30 o‘quvchi, qizlar 4 taga ko‘p'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Umumiy juftlikni qidiramiz',
        goal: 'Ikki to‘g‘ri chiziqning kesishish nuqtasi umumiy yechim ekanini payqash',
        keyPoints: [
          'x + y = 6 va x − y = 2',
          'Jadvallar: umumiy juftlik (4; 2)',
          'Grafiklar (4; 2) da kesishadi',
        ],
        exampleIdeas: ['x + y = 5, x − y = 1'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Sistema va uning yechimi',
        goal: 'Ta’rif, geometrik ma’no va yechimlar soni uch holi',
        keyPoints: [
          'Sistema yechimi — ikkala tenglamaning umumiy yechimi',
          'Kesishadi — bitta, parallel — yo‘q, ustma-ust — cheksiz',
          'Koeffitsiyentlar nisbati bo‘yicha',
        ],
        exampleIdeas: ['x + y = 3, 2x + 2y = 7'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'O‘rniga qo‘yish va qo‘shish usullari',
        goal: 'Ikki algebraik usulni algoritm sifatida berish',
        keyPoints: [
          'O‘rniga qo‘yish: bitta noma’lumni ifodalaymiz',
          'Qo‘shish: koeffitsiyentlarni qarama-qarshi qilamiz',
          'Tekshiruv',
        ],
        exampleIdeas: ['y = 2x − 1, 3x + y = 9', 'x + 2y = 8, 3x − 2y = 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Matnli masala → o‘rniga qo‘yish → ko‘paytirib qo‘shish → narx masalasi → parametr',
        keyPoints: [
          'x + y = 30, x − y = 4',
          'x − 3y = 2, 2x + y = 11',
          '3x + 2y = 12, 5x − 3y = 1',
          '3 daftar + 2 ruchka = 19 000; 1 daftar + 2 ruchka = 9 000',
          '2x + 3y = 5, 4x + ay = 7: yechim yo‘q',
        ],
        exampleIdeas: ['(17; 13)', '(5; 1)', '(2; 3)', '5000 va 2000', 'a = 6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ayirishda ishora, faqat bir tomonni ko‘paytirish, javobni noto‘g‘ri yozish',
        keyPoints: [
          '(2x + 3y) − (2x − y) = 2y deb yozish',
          'Tenglamaning faqat chap tomonini ko‘paytirish',
          'Faqat x ni topib to‘xtash yoki (y; x) deb yozish',
        ],
        exampleIdeas: ['x + y = 7, x − y = 1 → (4; 3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Tushunchani jamlash',
        keyPoints: [
          'Yechim — ikkala tenglamani qanoatlantiruvchi (x; y).',
          'Grafikda — to‘g‘ri chiziqlar kesishish nuqtasi.',
          'O‘rniga qo‘yish va qo‘shish usullari; oxirida tekshiruv.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$ax + by = c$ ko'rinishidagi tenglama \textbf{ikki noma'lumli chiziqli tenglama} deyiladi. Uning yechimi — tenglamani to'g'ri tenglikka aylantiruvchi sonlar \emph{juftligi} $(x; y)$.
\begin{example}
$2x + y = 7$: $(2; 3)$ yechim, chunki $2 \cdot 2 + 3 = 7$. $(0; 7)$, $(3; 1)$, $(1; 5)$ ham yechim. Bunday tenglamaning yechimlari cheksiz ko'p, ularning grafigi — $y = 7 - 2x$ to'g'ri chiziq.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun ikki noma'lumli tenglamalar sistemasini o'rganamiz — matnli masalalarning eng kuchli quroli. Avval ikki noma'lumli tenglamani eslaylik: ikki iks qo'shuv igrek teng yetti. Uning yechimi bitta son emas, sonlar juftligi: masalan, iks ikki, igrek uch.`,
          board: [
            { type: 'write', text: r`$2x + y = 7$`, color: BLUE },
            { type: 'write', text: r`$(2; 3)$: $\ 2 \cdot 2 + 3 = 7$ ✓` },
            { type: 'write', text: r`$(0; 7)$, $\ (3; 1)$, $\ (1; 5)$ … — cheksiz ko'p` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bunday tenglamaning yechimlari cheksiz ko'p. Igrekni ifodalasak — igrek teng yetti ayiruv ikki iks — bu chiziqli funksiya. Demak, barcha yechimlar koordinata tekisligida bitta to'g'ri chiziqni tashkil qiladi.`,
          board: [
            { type: 'write', text: r`$y = 7 - 2x$ — to'g'ri chiziq` },
            { type: 'axes' },
            { type: 'plot', expr: '7 - 2*x', color: BLUE },
            { type: 'point', at: [2, 3], label: '(2; 3)' },
            { type: 'point', at: [3, 1], label: '(3; 1)' },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Qaysi juftlik uch iks qo'shuv igrek teng o'n tenglamaning yechimi? Har birini tenglamaga qo'yib ko'ring.`,
          board: [{ type: 'write', text: r`$3x + y = 10$`, color: RED }],
          check: {
            question: r`Qaysi juftlik $3x + y = 10$ tenglamaning yechimi?`,
            choices: [r`$(4; 2)$`, r`$(3; 2)$`, r`$(2; 4)$`, r`$(1; 6)$`],
            answerIndex: 2,
            explanation: r`$3 \cdot 2 + 4 = 10$ ✓. Boshqalari: $14$, $11$, $9$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Sinfda $30$ o'quvchi bor, qizlar o'g'il bolalardan $4$ taga ko'p. Sinfda nechta qiz va nechta o'g'il bola bor?
\end{example}
Qizlar sonini $x$, o'g'il bolalar sonini $y$ desak, birinchi shart $x + y = 30$ — uning yechimlari ko'p: $(20; 10)$, $(15; 15)$, $(17; 13)$… Ikkinchi shart $x - y = 4$ ham juda ko'p juftlikka to'g'ri keladi. Bizga \emph{ikkala} shartni bir vaqtda qanoatlantiradigan juftlik kerak.`,
      steps: [
        {
          say: r`Endi bir masala. Sinfda o'ttiz o'quvchi, qizlar o'g'il bolalardan to'rttaga ko'p. Nechta qiz, nechta o'g'il bola? Qizlarni iks, o'g'il bolalarni igrek deymiz. Birinchi shart: iks qo'shuv igrek teng o'ttiz. Lekin bunga yigirma va o'n ham, o'n besh va o'n besh ham mos keladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$ — qizlar, $\ y$ — o'g'il bolalar`, color: BLUE },
            { type: 'write', text: r`$x + y = 30$: $\ (20; 10)$, $\ (15; 15)$, $\ (17; 13)$ …` },
          ],
        },
        {
          say: r`Bitta shart javobni aniqlamaydi. Ikkinchi shart ham bor: iks ayiruv igrek teng to'rt. Bizga ikkala tenglamani bir vaqtda qanoatlantiradigan juftlik kerak. Ikki tenglamani birga yozsak, sistema hosil bo'ladi. Uni qanday yechamiz?`,
          board: [
            { type: 'write', text: r`$x - y = 4$` },
            { type: 'formula', latex: r`\begin{cases} x + y = 30 \\ x - y = 4 \end{cases}` },
            { type: 'write', text: 'Ikkala shart bir vaqtda — qanday yechamiz?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$x + y = 6$ va $x - y = 2$ tenglamalarning yechimlarini jadvalga yozamiz:
\begin{center}
\begin{tabular}{cc}
$x + y = 6$ & $x - y = 2$ \\
$(2; 4)$ & $(2; 0)$ \\
$(3; 3)$ & $(3; 1)$ \\
$(4; 2)$ & $(4; 2)$ \\
$(5; 1)$ & $(5; 3)$
\end{tabular}
\end{center}
Umumiy juftlik bitta: $(4; 2)$. Grafikda $y = 6 - x$ va $y = x - 2$ to'g'ri chiziqlar aynan $(4; 2)$ nuqtada kesishadi.`,
      steps: [
        {
          say: r`Keling, javobni o'zimiz topamiz — kichikroq sonlarda. Iks qo'shuv igrek teng olti va iks ayiruv igrek teng ikki. Har bir tenglamaning bir nechta yechimini yozamiz: birinchisida ikki, to'rt; uch, uch; to'rt, ikki. Ikkinchisida ikki, nol; uch, bir; to'rt, ikki. Qarang — to'rt, ikki ikkala ro'yxatda bor!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + y = 6$: $\ (2; 4)$, $\ (3; 3)$, $\ (4; 2)$, $\ (5; 1)$` },
            { type: 'write', text: r`$x - y = 2$: $\ (2; 0)$, $\ (3; 1)$, $\ (4; 2)$, $\ (5; 3)$` },
            { type: 'write', text: r`Umumiy: $(4; 2)$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi grafikka qaraymiz. Birinchi tenglama — igrek teng olti ayiruv iks to'g'ri chizig'i, ikkinchisi — igrek teng iks ayiruv ikki. Ikki to'g'ri chiziq bitta nuqtada kesishadi — aynan to'rt, ikki nuqtada. Umumiy yechim — kesishish nuqtasi!`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '6 - x', color: BLUE },
            { type: 'plot', expr: 'x - 2', color: RED },
            { type: 'point', at: [4, 2], label: '(4; 2)' },
            { type: 'write', text: 'Kesishish nuqtasi = umumiy yechim', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: iks qo'shuv igrek teng besh va iks ayiruv igrek teng bir. Ikkala tenglamani qanoatlantiradigan juftlikni toping.`,
          board: [{ type: 'write', text: r`$x + y = 5$, $\ x - y = 1$`, color: RED }],
          check: {
            question: r`$x + y = 5$ va $x - y = 1$ ning umumiy yechimi:`,
            choices: [r`$(2; 3)$`, r`$(3; 2)$`, r`$(4; 1)$`, r`$(1; 0)$`],
            answerIndex: 1,
            explanation: r`$3 + 2 = 5$ va $3 - 2 = 1$. $(2; 3)$ birinchisini qanoatlantiradi, lekin $2 - 3 = -1 \ne 1$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Bir vaqtda qanoatlantirilishi kerak bo'lgan tenglamalar \textbf{tenglamalar sistemasi} deyiladi va figurali qavs bilan yoziladi. Sistemaning \textbf{yechimi} — sistemaning har bir tenglamasini to'g'ri tenglikka aylantiruvchi $(x; y)$ juftlik. Sistemani yechish — uning barcha yechimlarini topish yoki yechim yo'qligini ko'rsatish.
\end{definition}
\begin{property}[yechimlar soni]
Har bir chiziqli tenglama grafigi — to'g'ri chiziq. Ikki to'g'ri chiziq:
\begin{itemize}
\item kesishadi — sistema \emph{bitta} yechimga ega;
\item parallel — yechim \emph{yo'q};
\item ustma-ust tushadi — yechimlar \emph{cheksiz ko'p}.
\end{itemize}
$\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}$ uchun: $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ — bitta yechim; $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ — yechim yo'q; $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ — cheksiz ko'p.
\end{property}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Bir vaqtda bajarilishi kerak bo'lgan tenglamalar sistema deyiladi va figurali qavs bilan yoziladi. Sistemaning yechimi — har bir tenglamani to'g'ri tenglikka aylantiradigan iks, igrek juftlik. Grafikda esa bu to'g'ri chiziqlarning umumiy nuqtasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sistema yechimi', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}`,
            },
            { type: 'write', text: r`$(x; y)$ — ikkala tenglamani qanoatlantiradi`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikki to'g'ri chiziq tekislikda qanday joylashishi mumkin? Kesishadi — bitta yechim. Parallel — umumiy nuqta yo'q, yechim yo'q. Ustma-ust tushadi — hamma nuqtasi umumiy, yechimlar cheksiz ko'p. Masalan, iks qo'shuv igrek teng uch va iks qo'shuv igrek teng besh — ikkalasining qiyaligi bir xil, chiziqlar parallel.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '3 - x', color: BLUE },
            { type: 'plot', expr: '5 - x', color: RED },
            { type: 'write', text: r`Kesishadi — $1$ ta, parallel — yo'q, ustma-ust — $\infty$` },
          ],
        },
        {
          say: r`Buni chizmasdan ham bilish mumkin: koeffitsiyentlar nisbatiga qarang. Iks va igrek oldidagi koeffitsiyentlar nisbati har xil bo'lsa — bitta yechim. Bir xil, ozod hadlar nisbati esa boshqa bo'lsa — yechim yo'q. Hammasi bir xil bo'lsa — tenglamalar aslida bitta, yechimlar cheksiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$ — bitta yechim`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ — yechim yo'q`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ — cheksiz ko'p`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Tekshiramiz. Iks qo'shuv igrek teng uch va ikki iks qo'shuv ikki igrek teng yetti. Bu sistemaning nechta yechimi bor? Ikkinchi tenglamani ikkiga bo'lib ko'ring.`,
          board: [
            { type: 'formula', latex: r`\begin{cases} x + y = 3 \\ 2x + 2y = 7 \end{cases}` },
          ],
          check: {
            question: r`Sistemaning nechta yechimi bor?`,
            choices: ['bitta', 'ikkita', 'yechim yo‘q', 'cheksiz ko‘p'],
            answerIndex: 2,
            explanation: r`Ikkinchi tenglama: $x + y = 3{,}5$. Bir vaqtda $x + y = 3$ va $3{,}5$ bo'lishi mumkin emas — to'g'ri chiziqlar parallel.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[o'rniga qo'yish usuli]
\begin{enumerate}
\item Bir tenglamadan bitta noma'lumni ifodalang (koeffitsiyenti $1$ yoki $-1$ bo'lganini tanlang).
\item Uni ikkinchi tenglamaga qo'ying va bir noma'lumli tenglamani yeching.
\item Topilgan qiymatni ifodaga qo'yib, ikkinchi noma'lumni toping.
\end{enumerate}
\end{rule}
\begin{rule}[qo'shish usuli]
\begin{enumerate}
\item Tenglamalarni shunday songa ko'paytiringki, bitta noma'lum oldidagi koeffitsiyentlar qarama-qarshi (yoki teng) bo'lsin.
\item Tenglamalarni hadma-had qo'shing (yoki ayiring) — bitta noma'lum yo'qoladi.
\item Hosil bo'lgan tenglamani yechib, ikkinchi noma'lumni toping.
\end{enumerate}
\end{rule}
Oxirida juftlikni \emph{ikkala} tenglamaga qo'yib tekshiring.`,
      steps: [
        {
          say: r`Grafik usul chiroyli, lekin har doim aniq emas. Shuning uchun ikkita algebraik usul bor. Birinchisi — o'rniga qo'yish. Igrek teng ikki iks ayiruv bir va uch iks qo'shuv igrek teng to'qqiz. Igrek allaqachon ifodalangan — uni ikkinchi tenglamaga qo'yamiz: uch iks qo'shuv ikki iks ayiruv bir teng to'qqiz. Besh iks teng o'n, iks — ikki, igrek — uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'rniga qo'yish usuli", color: BLUE },
            { type: 'formula', latex: r`\begin{cases} y = 2x - 1 \\ 3x + y = 9 \end{cases}` },
            { type: 'write', text: r`$3x + (2x - 1) = 9$, $\ 5x = 10$, $\ x = 2$` },
            { type: 'write', text: r`$y = 2 \cdot 2 - 1 = 3$: $\ (2; 3)$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — qo'shish usuli. Ikki iks qo'shuv uch igrek teng o'n uch va ikki iks ayiruv igrek teng bir. Iks oldidagi koeffitsiyentlar bir xil — tenglamalarni ayiramiz, iks yo'qoladi. Uch igrek ayiruv minus igrek — to'rt igrek, o'n uch ayiruv bir — o'n ikki. Igrek — uch, iks — ikki.`,
          board: [
            { type: 'write', text: "Qo'shish (ayirish) usuli", color: BLUE },
            { type: 'formula', latex: r`\begin{cases} 2x + 3y = 13 \\ 2x - y = 1 \end{cases}` },
            { type: 'write', text: r`$(2x + 3y) - (2x - y) = 13 - 1$` },
            { type: 'write', text: r`$4y = 12$, $\ y = 3$, $\ x = 2$: $\ (2; 3)$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Iks qo'shuv ikki igrek teng sakkiz va uch iks ayiruv ikki igrek teng nol. Igrek oldida plyus ikki va minus ikki — qarama-qarshi. Tenglamalarni qo'shing va juftlikni toping.`,
          board: [
            { type: 'formula', latex: r`\begin{cases} x + 2y = 8 \\ 3x - 2y = 0 \end{cases}` },
          ],
          check: {
            question: r`Sistemaning yechimi:`,
            choices: [r`$(3; 2)$`, r`$(2; 3)$`, r`$(4; 2)$`, r`$(2; 4)$`],
            answerIndex: 1,
            explanation: r`Qo'shamiz: $4x = 8$, $x = 2$; $\ 2 + 2y = 8$, $y = 3$. Tekshiruv: $3 \cdot 2 - 2 \cdot 3 = 0$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Darsning boshidagi masala: $x + y = 30$, $x - y = 4$.
\end{example}
\begin{solution}
Qo'shamiz: $2x = 34$, $x = 17$; $\ y = 30 - 17 = 13$. Sinfda $17$ qiz va $13$ o'g'il bola.
\end{solution}
\begin{example}
$\begin{cases} x - 3y = 2 \\ 2x + y = 11 \end{cases}$
\end{example}
\begin{solution}
$x = 2 + 3y$; $\ 2(2 + 3y) + y = 11$, $\ 4 + 7y = 11$, $\ y = 1$, $\ x = 5$. Javob: $(5; 1)$.
\end{solution}
\begin{example}
$\begin{cases} 3x + 2y = 12 \\ 5x - 3y = 1 \end{cases}$
\end{example}
\begin{solution}
Birinchisini $3$ ga, ikkinchisini $2$ ga ko'paytiramiz: $9x + 6y = 36$, $10x - 6y = 2$. Qo'shamiz: $19x = 38$, $x = 2$; $\ 6 + 2y = 12$, $y = 3$. Javob: $(2; 3)$.
\end{solution}
\begin{example}
$3$ ta daftar va $2$ ta ruchka $19\,000$ so'm, $1$ ta daftar va $2$ ta ruchka $9\,000$ so'm turadi. Daftar va ruchka narxini toping.
\end{example}
\begin{solution}
$3d + 2r = 19\,000$, $d + 2r = 9\,000$. Ayiramiz: $2d = 10\,000$, $d = 5\,000$; $\ 2r = 4\,000$, $r = 2\,000$.
\end{solution}
\begin{example}[imtihon darajasi]
$a$ ning qanday qiymatida $\begin{cases} 2x + 3y = 5 \\ 4x + ay = 7 \end{cases}$ sistema yechimga ega emas?
\end{example}
\begin{solution}
Yechim yo'q: $\frac{2}{4} = \frac{3}{a} \ne \frac{5}{7}$. $\frac{3}{a} = \frac{1}{2}$ dan $a = 6$; $\frac{1}{2} \ne \frac{5}{7}$ — shart bajariladi. Javob: $a = 6$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — sinf masalasi. Igrek oldida plyus bir va minus bir — tenglamalarni qo'shamiz: ikki iks teng o'ttiz to'rt, iks — o'n yetti. Igrek — o'ttiz ayiruv o'n yetti, o'n uch. Tekshiruv: o'n yetti ayiruv o'n uch — to'rt. Sinfda o'n yetti qiz va o'n uch o'g'il bola.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`1)\ \begin{cases} x + y = 30 \\ x - y = 4 \end{cases}` },
            { type: 'write', text: r`$2x = 34$, $\ x = 17$, $\ y = 13$` },
            { type: 'write', text: r`$17$ qiz, $\ 13$ o'g'il bola`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — o'rniga qo'yish. Birinchi tenglamada iks oldida bir turibdi — iksni ifodalaymiz: iks teng ikki qo'shuv uch igrek. Ikkinchi tenglamaga qo'yamiz: to'rt qo'shuv olti igrek qo'shuv igrek teng o'n bir. Yetti igrek teng yetti, igrek — bir, iks — besh.`,
          board: [
            { type: 'formula', latex: r`2)\ \begin{cases} x - 3y = 2 \\ 2x + y = 11 \end{cases}` },
            { type: 'write', text: r`$x = 2 + 3y$: $\ 2(2 + 3y) + y = 11$` },
            { type: 'write', text: r`$7y = 7$, $\ y = 1$, $\ x = 5$: $\ (5; 1)$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi qiyinroq: hech bir koeffitsiyent bir emas. Igrekni yo'qotamiz: birinchi tenglamani uchga, ikkinchisini ikkiga ko'paytiramiz — igrek oldida olti va minus olti bo'ladi. Endi qo'shing va juftlikni toping.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \begin{cases} 3x + 2y = 12 \quad | \cdot 3 \\ 5x - 3y = 1 \quad | \cdot 2 \end{cases}`,
            },
            { type: 'formula', latex: r`\begin{cases} 9x + 6y = 36 \\ 10x - 6y = 2 \end{cases}` },
          ],
          check: {
            question: r`Sistemaning yechimi:`,
            choices: [r`$(2; 3)$`, r`$(3; 2)$`, r`$(2; -3)$`, r`$(4; 0)$`],
            answerIndex: 0,
            explanation: r`$19x = 38$, $x = 2$; $\ 3 \cdot 2 + 2y = 12$, $y = 3$. Tekshiruv: $5 \cdot 2 - 3 \cdot 3 = 1$ ✓.`,
          },
        },
        {
          say: r`To'rtinchisi — narx masalasi. Uch daftar va ikki ruchka o'n to'qqiz ming so'm, bir daftar va ikki ruchka to'qqiz ming. Ruchkalar soni bir xil — ayiramiz: ikki daftar o'n ming so'm, daftar — besh ming. Keyin ikki ruchka to'rt ming, ruchka — ikki ming so'm.`,
          board: [
            { type: 'write', text: r`4) $3d + 2r = 19\,000$, $\ d + 2r = 9\,000$`, color: BLUE },
            { type: 'write', text: r`$2d = 10\,000$, $\ d = 5\,000$` },
            { type: 'write', text: r`$2r = 4\,000$, $\ r = 2\,000$ so'm`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala — parametr. A ning qanday qiymatida sistema yechimga ega emas? Yechim yo'q bo'lishi uchun to'g'ri chiziqlar parallel bo'lishi kerak: iks va igrek koeffitsiyentlari nisbatlari teng, ozod hadlar nisbati esa boshqa. Shartni yozing va a ni toping.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`5)\ \begin{cases} 2x + 3y = 5 \\ 4x + ay = 7 \end{cases}` },
            { type: 'formula', latex: r`\frac{2}{4} = \frac{3}{a} \ne \frac{5}{7}` },
          ],
          check: {
            question: r`$a$ ning qanday qiymatida sistema yechimga ega emas?`,
            choices: [r`$a = 6$`, r`$a = 1{,}5$`, r`$a = 4{,}2$`, r`bunday $a$ yo'q`],
            answerIndex: 0,
            explanation: r`$\frac{3}{a} = \frac{1}{2}$, $a = 6$. Va $\frac{1}{2} \ne \frac{5}{7}$ — chiziqlar ustma-ust emas, parallel.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ayirishda ishorani yo'qotish: $(2x + 3y) - (2x - y) = $ «$2y$» \emph{noto'g'ri}. Qavs oldida minus bor: $3y - (-y) = 4y$.
\end{remark}
\begin{remark}[2-xato]
Tenglamani ko'paytirganda faqat chap tomonni ko'paytirish: $3x + 2y = 12 \ | \cdot 3$ dan «$9x + 6y = 12$» \emph{noto'g'ri}, $9x + 6y = 36$.
\end{remark}
\begin{remark}[3-xato]
Faqat bitta noma'lumni topib to'xtash yoki javobni teskari yozish. Javob — juftlik $(x; y)$: avval $x$, keyin $y$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — tenglamalarni ayirishda ishora. Minus igrekni ayirsak, plyus igrek bo'ladi: uch igrek ayiruv minus igrek — to'rt igrek, ikki igrek emas. Ikkinchisi — tenglamani songa ko'paytirganda o'ng tomonni unutish. Tenglamaning ikkala tomoni ko'paytiriladi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(2x + 3y) - (2x - y) = 2y$ ✗ $\quad 4y$ ✓`, color: RED },
            { type: 'write', text: r`$3x + 2y = 12 \ | \cdot 3$: $\ 9x + 6y = 12$ ✗`, color: RED },
            { type: 'write', text: r`$9x + 6y = 36$ ✓ — ikkala tomon!`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — faqat iksni topib to'xtash yoki javobni teskari yozish. Sistemaning javobi — juftlik: birinchi o'rinda iks, ikkinchisida igrek. Va eng yaxshi odat — topilgan juftlikni ikkala tenglamaga qo'yib tekshirish. Bu o'ttiz soniya oladi, lekin ko'p ballni saqlab qoladi.`,
          board: [
            { type: 'write', text: r`Javob — juftlik $(x; y)$`, color: BLUE },
            { type: 'write', text: 'Ikkala tenglamaga qo‘yib tekshiramiz!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks qo'shuv igrek teng yetti va iks ayiruv igrek teng bir. Javob qanday yoziladi? Diqqat bilan qarang.`,
          board: [{ type: 'formula', latex: r`\begin{cases} x + y = 7 \\ x - y = 1 \end{cases}` }],
          check: {
            question: r`Sistemaning javobi:`,
            choices: [r`$(3; 4)$`, r`$(4; 3)$`, r`$x = 4$`, r`$(4; -3)$`],
            answerIndex: 1,
            explanation: r`Qo'shamiz: $2x = 8$, $x = 4$; $\ y = 3$. Javob — juftlik $(4; 3)$: $4 - 3 = 1$ ✓. $(3; 4)$ da $3 - 4 = -1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Sistema yechimi — har bir tenglamani qanoatlantiruvchi $(x; y)$ juftlik.
\item Grafikda: to'g'ri chiziqlarning kesishish nuqtasi. Kesishadi — bitta yechim, parallel — yo'q, ustma-ust — cheksiz ko'p.
\item O'rniga qo'yish usuli: bir noma'lumni ifodalab, ikkinchi tenglamaga qo'yamiz.
\item Qo'shish usuli: koeffitsiyentlarni qarama-qarshi qilib, tenglamalarni qo'shamiz.
\item Oxirida — ikkala tenglamaga qo'yib tekshiruv.
\end{itemize}
\textbf{Keyingi mavzular:} nochiziqli sistemalar ($x^2 + y^2 = 25$, $x + y = 7$), chiziqli tengsizliklar sistemasi, parametrli sistemalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Sistema yechimi — ikkala tenglamani qanoatlantiradigan juftlik, grafikda — to'g'ri chiziqlarning kesishish nuqtasi. Ikkita algebraik usul bor: o'rniga qo'yish va qo'shish. Qaysi birini tanlash koeffitsiyentlarga bog'liq. Oxirida albatta tekshiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`Yechim — $(x; y)$, kesishish nuqtasi` },
            { type: 'write', text: 'Usullar: o‘rniga qo‘yish, qo‘shish', color: RED },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ — yechim yo'q`,
            },
          ],
        },
        {
          say: r`Tenglamalar sistemasi Milliy sertifikatdagi matnli masalalarning asosiy vositasi: narx, harakat, aralashma masalalarida ikki noma'lum va ikki shart bo'ladi. Keyinroq nochiziqli sistemalarni ham shu usullar bilan yechamiz. Omad!`,
          board: [
            {
              type: 'write',
              text: r`Keyin: $\begin{cases} x^2 + y^2 = 25 \\ x + y = 7 \end{cases}$`,
            },
          ],
        },
      ],
    },
  ],
};
