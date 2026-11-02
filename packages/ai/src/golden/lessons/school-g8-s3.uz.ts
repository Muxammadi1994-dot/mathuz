import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. To'rtburchaklar (parallelogramm, romb, trapetsiya) va ularning yuzalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s3',
  locale: 'uz',
  grade: 8,
  plan: {
    title: "To'rtburchaklar va yuzalar",
    objectives: [
      r`To'rtburchak burchaklari yig'indisi $360^\circ$ ekanini asoslay oladi`,
      "Parallelogramm, to'g'ri to'rtburchak, romb, kvadrat va trapetsiya xossalarini ajrata oladi",
      'Parallelogramm, uchburchak, romb va trapetsiya yuzasi formulalarini keltirib chiqara oladi',
      "Balandlikni to'g'ri burchakli uchburchakdan topib, yuzani hisoblay oladi",
      "O'lchamlar $k$ marta oshganda yuza $k^2$ marta oshishini qo'llay oladi",
    ],
    prerequisites: [
      "Uchburchak burchaklari yig'indisi",
      "Parallel to'g'ri chiziqlar va kesuvchi hosil qilgan burchaklar",
      "To'g'ri to'rtburchak yuzasi",
      'Pifagor teoremasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: to'rtburchak va uning burchaklari",
        goal: "Uchburchak burchaklari yig'indisidan to'rtburchak burchaklari yig'indisini chiqarish",
        keyPoints: [
          "Diagonal to'rtburchakni ikki uchburchakka bo'ladi",
          r`Burchaklar yig'indisi $2\cdot180^\circ = 360^\circ$`,
        ],
        exampleIdeas: ['80°, 100°, 70° → 110°'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Trapetsiya shaklidagi yer maydonining yuzasini hisoblash savoli',
        keyPoints: [
          "To'g'ri to'rtburchak yuzasini bilamiz, lekin yer maydoni qiyshiq",
          'Kvadratchalarga bo‘lib sanash noqulay',
        ],
        exampleIdeas: ['asoslari 30 m va 50 m, balandligi 20 m'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Kesib, qayta yig‘amiz',
        goal: "Parallelogrammni to'g'ri to'rtburchakka aylantirib, $S = ah$ ni topish",
        keyPoints: [
          'Balandlik bo‘yicha uchburchakni kesib, narigi tomonga suramiz',
          'Parallelogramm = asosi va balandligi shunday to‘g‘ri to‘rtburchak',
          'Diagonal parallelogrammni ikki teng uchburchakka bo‘ladi',
        ],
        exampleIdeas: ['asos 8, balandlik 4 → 32'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "To'rtburchaklar oilasi",
        goal: "Parallelogramm, to'g'ri to'rtburchak, romb, kvadrat, trapetsiya ta'riflari va xossalari",
        keyPoints: [
          'Parallelogramm: qarama-qarshi tomonlar parallel; tomonlar, burchaklar teng; diagonallar teng ikkiga bo‘linadi',
          "To'g'ri to'rtburchak: diagonallar teng; romb: diagonallar perpendikulyar",
          r`Trapetsiya: faqat ikki tomoni parallel, o'rta chiziq $\frac{a+b}{2}$`,
          'Bissektrisa teng yonli uchburchak kesib oladi',
        ],
        exampleIdeas: ['bir burchak 65° → 115°, 65°, 115°'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yuza formulalari',
        goal: 'Barcha formulalarni bitta g‘oyadan — asos × balandlik — keltirib chiqarish',
        keyPoints: [
          r`$S = ah$, $S = \frac12 ah$, $S = \frac12 d_1d_2$, $S = \frac{a+b}{2}h$`,
          'Trapetsiya diagonal bilan ikki uchburchakka bo‘linadi',
          'O‘lchamlar $k$ marta oshsa, yuza $k^2$ marta oshadi',
        ],
        exampleIdeas: ['yer maydoni: 800 m²'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: xossalar → balandlikni topish → romb → imtihon',
        keyPoints: [
          'Bissektrisa masalasi',
          'Teng yonli trapetsiya, 45°',
          'Parallelogramm, 30°',
          'Romb: tomon va diagonal → yuza va balandlik',
        ],
        exampleIdeas: [
          'BK=5, KC=3 → P=26',
          'asoslar 4 va 10, 45° → S=21',
          'tomonlar 8 va 6, 30° → S=24',
          'tomon 10, diagonal 12 → S=96, h=9,6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          r`Uchburchak yuzasida $\frac12$ ni unutish`,
          'Balandlik o‘rniga yon tomonni olish',
          'Romb yuzasini $d_1 d_2$ deb hisoblash',
        ],
        exampleIdeas: ['tomonlar 8 va 6, 30°: 48 emas, 24', 'd=6, 8: 48 emas, 24'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          r`To'rtburchak burchaklari yig'indisi $360^\circ$; parallelogrammda qarama-qarshi tomonlar va burchaklar teng, diagonallar teng ikkiga bo'linadi.`,
          r`Barcha yuza formulalari bitta g'oyaga tayanadi: parallelogramm $S = ah$, uchburchak uning yarmi $\frac12 ah$, romb $\frac12 d_1d_2$, trapetsiya $\frac{a+b}{2}\cdot h$.`,
          "Balandlik ko'pincha to'g'ri burchakli uchburchakdan topiladi; o'lchamlar $k$ marta oshsa, yuza $k^2$ marta oshadi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To'rt uchi va to'rt tomoni bo'lgan ko'pburchak \textbf{to'rtburchak} deyiladi. Qo'shni bo'lmagan uchlarni tutashtiruvchi kesma \textbf{diagonal} deyiladi.
\begin{theorem}
Qavariq to'rtburchak burchaklarining yig'indisi $360^\circ$ ga teng.
\end{theorem}
\begin{proof}
$AC$ diagonal to'rtburchakni ikki uchburchakka bo'ladi: $\triangle ABC$ va $\triangle ACD$. Har birining burchaklari yig'indisi $180^\circ$, to'rtburchakning burchaklari esa aynan shu olti burchakdan tuzilgan. Demak yig'indi $2\cdot 180^\circ = 360^\circ$.
\end{proof}
\begin{example}
Uch burchak $80^\circ$, $100^\circ$, $70^\circ$ bo'lsa, to'rtinchisi $360^\circ - 250^\circ = 110^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun to'rtburchaklar va ularning yuzalari haqida gaplashamiz. Avval doskaga ixtiyoriy to'rtburchak chizaman va unga bitta diagonal o'tkazaman. Qarang, nima hosil bo'ldi?`,
          board: [
            { type: 'write', text: "To'rtburchak burchaklari", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [4, -4],
                [5, 3],
                [-3, 4],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-5, -3], to: [5, 3], color: RED },
          ],
        },
        {
          say: r`Diagonal to'rtburchakni ikkita uchburchakka bo'ldi. Har bir uchburchak burchaklarining yig'indisi $180^\circ$ ekanini bilasiz. Ikki uchburchak — demak to'rtburchak burchaklarining yig'indisi $360^\circ$.`,
          board: [
            { type: 'write', text: r`$180^\circ + 180^\circ = 360^\circ$` },
            { type: 'formula', latex: r`\angle A + \angle B + \angle C + \angle D = 360^\circ` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, darrov tekshiramiz. To'rtburchakning uch burchagi ma'lum, to'rtinchisini topa olasizmi?`,
          board: [],
          check: {
            question: r`To'rtburchakning uch burchagi $80^\circ$, $100^\circ$ va $70^\circ$. To'rtinchi burchak nechaga teng?`,
            choices: [r`$110^\circ$`, r`$10^\circ$`, r`$130^\circ$`],
            answerIndex: 0,
            explanation: r`$80 + 100 + 70 = 250$, demak $360^\circ - 250^\circ = 110^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Fermerning yer maydoni trapetsiya shaklida: parallel tomonlari $30$ m va $50$ m, ular orasidagi masofa $20$ m. Maydonning yuzasi qancha?
\end{example}
To'g'ri to'rtburchak yuzasini $S = ab$ formula bilan topishni bilamiz. Lekin maydon to'g'ri to'rtburchak emas: yon tomonlari qiya. Bunday shakllarning yuzasini qanday hisoblaymiz? Buning uchun to'rtburchaklarning xossalarini o'rganib, ularni bizga tanish shakllarga keltiramiz.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Fermerning yer maydoni mana shunday shaklda: ikki tomoni parallel — 30 metr va 50 metr, ular orasidagi masofa 20 metr. Maydonga necha kvadrat metr urug' kerakligini bilish uchun yuzasini topishimiz kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yer maydoni', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [2, 3],
                [-4, 3],
              ],
            },
            { type: 'write', text: '$30$ m va $50$ m parallel, oraliq $20$ m' },
          ],
        },
        {
          say: r`To'g'ri to'rtburchak bo'lganida, bo'yini eniga ko'paytirardik. Ammo bu yerda yon tomonlar qiya. Kvadratchalarga bo'lib sanash ham noqulay. Bugun bunday shakllar uchun aniq formulalarni o'zimiz chiqaramiz.`,
          board: [
            { type: 'write', text: '$S = ab$ — faqat to‘g‘ri to‘rtburchak uchun', color: RED },
            { type: 'write', text: '$S = ?$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Parallelogrammning bir uchidan qarama-qarshi tomonga perpendikulyar tushiramiz — bu \textbf{balandlik} $h$. Balandlik kesib olgan to'g'ri burchakli uchburchakni parallelogrammning narigi tomoniga ko'chirsak, asosi $a$ va bo'yi $h$ bo'lgan \textbf{to'g'ri to'rtburchak} hosil bo'ladi. Yuza o'zgarmadi (hech narsa qo'shilmadi ham, olinmadi ham), demak
\[ S_{\text{parallelogramm}} = a\cdot h. \]
Diagonal parallelogrammni ikki teng uchburchakka bo'ladi. Shuning uchun asosi $a$, balandligi $h$ bo'lgan uchburchakning yuzasi
\[ S_{\triangle} = \frac{1}{2}\, a\cdot h. \]`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Doskada parallelogramm: asosi 8 katak, balandligi 4 katak. B uchidan pastga perpendikulyar tushiraman — bu balandlik. U chap tomondan kichkina to'g'ri burchakli uchburchak kesib oladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [-2, 2],
                [6, 2],
                [3, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-2, 2], to: [-2, -2], color: RED },
            { type: 'point', at: [-2, -2], label: 'H' },
          ],
        },
        {
          say: r`Endi shu uchburchakni qaychi bilan kesib, o'ng tomonga suramiz. Qarang, u D nuqtadan keyin aniq joyiga tushadi va to'g'ri to'rtburchak hosil bo'ladi! Uning bo'yi 8, eni 4, yuzasi 32. Parallelogrammning yuzasi ham 32 — biz hech narsani yo'qotmadik.`,
          board: [
            { type: 'line', from: [3, -2], to: [6, -2], color: GREEN },
            { type: 'line', from: [6, 2], to: [6, -2], color: GREEN },
            { type: 'write', text: r`$S = 8 \cdot 4 = 32$`, color: GREEN },
            { type: 'formula', latex: r`S = a \cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi parallelogrammga diagonal o'tkazsak, u ikkita teng uchburchakka bo'linadi. Demak har bir uchburchakning yuzasi parallelogrammning yarmi. Siz qanday o'ylaysiz, uchburchak yuzasi qanday yoziladi?`,
          board: [{ type: 'write', text: 'Diagonal → ikki teng uchburchak' }],
          check: {
            question: 'Asosi 8, unga tushirilgan balandligi 4 bo‘lgan uchburchakning yuzasi?',
            choices: ['$16$', '$32$', '$12$'],
            answerIndex: 0,
            explanation: r`Uchburchak — parallelogrammning yarmi: $S = \frac{1}{2}\cdot 8 \cdot 4 = 16$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Qarama-qarshi tomonlari juft-jufti bilan parallel bo'lgan to'rtburchak \textbf{parallelogramm} deyiladi.
\end{definition}
\begin{property}
Parallelogrammda: 1) qarama-qarshi tomonlar teng; 2) qarama-qarshi burchaklar teng; 3) bitta tomonga yopishgan burchaklar yig'indisi $180^\circ$; 4) diagonallar kesishish nuqtasida teng ikkiga bo'linadi.
\end{property}
\begin{itemize}
\item \textbf{To'g'ri to'rtburchak} — barcha burchaklari to'g'ri bo'lgan parallelogramm; uning diagonallari teng.
\item \textbf{Romb} — barcha tomonlari teng parallelogramm; diagonallari perpendikulyar va burchaklarining bissektrisalari.
\item \textbf{Kvadrat} — ham to'g'ri to'rtburchak, ham romb.
\item \textbf{Trapetsiya} — faqat ikki tomoni (asoslari) parallel bo'lgan to'rtburchak. O'rta chizig'i asoslarga parallel va $m = \frac{a+b}{2}$.
\end{itemize}
\begin{remark}
$ABCD$ parallelogrammda $A$ burchak bissektrisasi $BC$ ni $K$ da kessa, $\angle BKA = \angle KAD = \angle BAK$, shuning uchun $\triangle ABK$ teng yonli: $AB = BK$.
\end{remark}`,
      steps: [
        {
          say: r`Endi to'rtburchaklar oilasi bilan tanishamiz. Qarama-qarshi tomonlari juft-jufti bilan parallel bo'lgan to'rtburchak parallelogramm deyiladi. Uning qarama-qarshi tomonlari va burchaklari teng, bitta tomonga yopishgan burchaklar yig'indisi esa $180^\circ$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Parallelogramm: $AB \parallel CD$, $BC \parallel AD$`,
              color: BLUE,
            },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [-2, 2],
                [6, 2],
                [3, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-5, -3], to: [6, 2] },
            { type: 'line', from: [-2, 2], to: [3, -3] },
            { type: 'write', text: r`$\angle A + \angle B = 180^\circ$` },
          ],
        },
        {
          say: r`Diagonallarga qarang: ular kesishish nuqtasida teng ikkiga bo'linadi. Parallelogrammning xususiy hollari: to'g'ri to'rtburchakda diagonallar teng, rombda esa perpendikulyar. Kvadrat — ham to'g'ri to'rtburchak, ham romb, shuning uchun ikkala xossa ham bor.`,
          board: [
            { type: 'write', text: "Diagonallar teng ikkiga bo'linadi" },
            { type: 'write', text: "To'g'ri to'rtburchak: diagonallar teng" },
            { type: 'write', text: 'Romb: diagonallar perpendikulyar' },
            { type: 'write', text: 'Kvadrat = to‘g‘ri to‘rtburchak + romb', color: GREEN },
          ],
        },
        {
          say: r`Trapetsiyada esa faqat ikki tomon parallel — ular asoslar deyiladi. Yon tomonlar o'rtalarini tutashtiruvchi kesma o'rta chiziq, u asoslarning o'rta arifmetigiga teng. Masalan, asoslari 4 va 10 bo'lsa, o'rta chiziq 7.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [2, 2],
                [-2, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [-3.5, -0.5], to: [3.5, -0.5], color: RED },
            { type: 'formula', latex: r`m = \frac{a + b}{2} = \frac{4 + 10}{2} = 7` },
          ],
        },
        {
          say: r`Endi savol. Parallelogrammning bir burchagi $65^\circ$. Qolgan uchta burchagi qanday bo'ladi? O'ylab, javobni tanlang.`,
          board: [],
          check: {
            question: r`Parallelogrammning bir burchagi $65^\circ$. Qolgan burchaklari?`,
            choices: [
              r`$115^\circ, 65^\circ, 115^\circ$`,
              r`$65^\circ, 65^\circ, 65^\circ$`,
              r`$115^\circ, 115^\circ, 65^\circ$`,
              r`$25^\circ, 65^\circ, 25^\circ$`,
            ],
            answerIndex: 0,
            explanation: r`Qo'shni burchak $180^\circ - 65^\circ = 115^\circ$, qarama-qarshi burchaklar teng: $65^\circ$, $115^\circ$, $65^\circ$, $115^\circ$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Barcha formulalar bitta g'oyadan kelib chiqadi: parallelogramm yuzasi $S = a h$.
\begin{rule}
\begin{itemize}
\item To'g'ri to'rtburchak: $S = ab$.
\item Parallelogramm: $S = a\cdot h_a$ ($h_a$ — $a$ tomonga tushirilgan balandlik).
\item Uchburchak: $S = \frac{1}{2} a\cdot h_a$.
\item Romb: $S = \frac{1}{2} d_1 d_2$ (yoki $S = a h$, chunki romb ham parallelogramm).
\item Trapetsiya: $S = \frac{a+b}{2}\cdot h$.
\end{itemize}
\end{rule}
\begin{proof}[trapetsiya uchun]
$AC$ diagonal trapetsiyani ikki uchburchakka bo'ladi: asosi $a$ va asosi $b$ bo'lgan, balandliklari bir xil $h$. Demak $S = \frac{1}{2} a h + \frac{1}{2} b h = \frac{a+b}{2}\cdot h$.
\end{proof}
Romb diagonallari perpendikulyar, ular rombni to'rtta teng to'g'ri burchakli uchburchakka bo'ladi; ularning yuzalari yig'indisi $\frac{1}{2}d_1 d_2$.
\begin{property}
Shaklning barcha chiziqli o'lchamlari $k$ marta oshsa, uning yuzasi $k^2$ marta oshadi.
\end{property}
Yer maydoni: $S = \frac{30 + 50}{2}\cdot 20 = 800$ m$^2$.`,
      steps: [
        {
          say: r`Endi barcha yuza formulalarini bir joyga yig'amiz. Hammasi bitta g'oyaga tayanadi: parallelogramm yuzasi asos ko'paytirish balandlik. Uchburchak uning yarmi. Romb esa diagonallari orqali: ko'paytmaning yarmi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yuza formulalari', color: BLUE },
            { type: 'write', text: r`Parallelogramm: $S = a h$` },
            { type: 'write', text: r`Uchburchak: $S = \frac{1}{2} a h$` },
            { type: 'write', text: r`Romb: $S = \frac{1}{2} d_1 d_2$` },
          ],
        },
        {
          say: r`Trapetsiya formulasini o'zimiz chiqaramiz. Diagonal uni ikki uchburchakka bo'ladi: biri asosi $a$, ikkinchisi asosi $b$, balandligi ikkalasida ham $h$. Yuzalarni qo'shib, $h$ ni qavsdan tashqariga chiqaramiz.`,
          board: [
            { type: 'formula', latex: r`S = \frac{1}{2}ah + \frac{1}{2}bh` },
            { type: 'formula', latex: r`S = \frac{a + b}{2}\cdot h` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Maydon: $S = \frac{30 + 50}{2}\cdot 20 = 800$ m²`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Yana bir muhim fakt. Agar shaklning barcha o'lchamlari $k$ marta oshsa, yuzasi $k^2$ marta oshadi. Masalan, kvadrat tomonini ikki marta oshirsak, yuzasi to'rt marta oshadi — u to'rtta eski kvadratga bo'linadi.`,
          board: [
            {
              type: 'write',
              text: r`O'lchamlar $\times k$ $\Rightarrow$ yuza $\times k^2$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
          check: {
            question:
              'Uchburchak yuzasi 12. Uning barcha tomonlari 3 marta oshirildi. Yangi yuza nechaga teng?',
            choices: ['$108$', '$36$', '$72$', '$24$'],
            answerIndex: 0,
            explanation: r`Yuza $k^2 = 3^2 = 9$ marta oshadi: $12 \cdot 9 = 108$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$ABCD$ parallelogrammda $A$ burchak bissektrisasi $BC$ tomonni $K$ nuqtada kesadi, $BK = 5$, $KC = 3$. Perimetrni toping.
\end{example}
\begin{solution}
$\angle BKA = \angle KAD$ (ichki almashinuvchi burchaklar, $BC \parallel AD$) va $\angle KAD = \angle BAK$ (bissektrisa). Demak $\triangle ABK$ teng yonli: $AB = BK = 5$. $BC = 5 + 3 = 8$, $P = 2(5 + 8) = 26$.
\end{solution}
\begin{example}
Teng yonli trapetsiyaning asoslari $4$ va $10$, o'tkir burchagi $45^\circ$. Yuzasini toping.
\end{example}
\begin{solution}
Kichik asos uchlaridan balandliklar tushiramiz. Ular katta asosdan har tomonda $\frac{10 - 4}{2} = 3$ dan kesib oladi. $45^\circ$ li to'g'ri burchakli uchburchak teng yonli, demak $h = 3$. $S = \frac{4 + 10}{2}\cdot 3 = 21$.
\end{solution}
\begin{example}
Parallelogrammning tomonlari $8$ va $6$, ular orasidagi burchak $30^\circ$. Yuzasini toping.
\end{example}
\begin{solution}
Balandlik $30^\circ$ qarshisidagi katet, u gipotenuzaning (yon tomonning) yarmiga teng: $h = \frac{6}{2} = 3$. $S = 8\cdot 3 = 24$.
\end{solution}
\begin{example}[imtihon darajasi]
Rombning tomoni $10$, bir diagonali $12$. Uning yuzasini va balandligini toping.
\end{example}
\begin{solution}
Diagonallar perpendikulyar va teng ikkiga bo'linadi: katetlar $6$ va $x$, gipotenuza $10$. $x = \sqrt{100 - 36} = 8$, ikkinchi diagonal $16$. $S = \frac{1}{2}\cdot 12\cdot 16 = 96$. Romb ham parallelogramm: $S = a h$, demak $h = \frac{96}{10} = 9{,}6$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — mashhur bissektrisa masalasi. A burchak bissektrisasi BC ni K nuqtada kesadi, BK 5 ga, KC 3 ga teng. Qarang: AD va BC parallel, shuning uchun BKA va KAD burchaklar ichki almashinuvchi — teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-3, 2],
                [5, 2],
                [2, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, -2], to: [2, 2], color: RED },
            { type: 'point', at: [2, 2], label: 'K' },
            { type: 'write', text: r`1) $BK = 5$, $KC = 3$, $P = ?$`, color: BLUE },
          ],
        },
        {
          say: r`Bissektrisa bo'lgani uchun KAD burchak BAK burchakka ham teng. Demak ABK uchburchakda ikki burchak teng — u teng yonli, AB tomon BK ga teng, ya'ni 5. Endi perimetr oson.`,
          board: [
            { type: 'write', text: r`$\angle BKA = \angle KAD = \angle BAK$` },
            { type: 'write', text: r`$\Rightarrow AB = BK = 5$, $BC = 8$` },
            { type: 'write', text: r`$P = 2(5 + 8) = 26$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi misol — teng yonli trapetsiya, asoslari 4 va 10, o'tkir burchagi $45^\circ$. Kichik asos uchlaridan balandliklar tushiramiz. Ular katta asosdan ikki chetda 3 dan kesib oladi, chunki 10 ayiruv 4 — 6, yarmi 3.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [2, 1],
                [-2, 1],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [-2, 1], to: [-2, -2], color: RED },
            { type: 'line', from: [2, 1], to: [2, -2], color: RED },
            { type: 'write', text: r`2) $AH = \frac{10 - 4}{2} = 3$`, color: BLUE },
          ],
        },
        {
          say: r`Uchburchak ABH da burchak $45^\circ$ va to'g'ri burchak bor, demak u teng yonli: balandlik ham 3. Endi trapetsiya formulasi: asoslar yig'indisining yarmi 7, ko'paytirish 3 — 21.`,
          board: [
            { type: 'write', text: r`$\angle A = 45^\circ \Rightarrow h = AH = 3$` },
            { type: 'write', text: r`$S = \frac{4 + 10}{2}\cdot 3 = 21$`, color: GREEN },
          ],
          check: {
            question: r`Teng yonli trapetsiyaning asoslari $6$ va $14$, o'tkir burchagi $45^\circ$. Yuzasi?`,
            choices: ['$40$', '$80$', '$20$', '$48$'],
            answerIndex: 0,
            explanation: r`$h = \frac{14 - 6}{2} = 4$, $S = \frac{6 + 14}{2}\cdot 4 = 40$.`,
          },
        },
        {
          say: r`Uchinchi misol: parallelogramm tomonlari 8 va 6, burchagi $30^\circ$. Balandlik — $30^\circ$ qarshisidagi katet, u gipotenuzaning yarmiga teng. Gipotenuza bu yerda yon tomon 6, demak balandlik 3, yuza esa 8 ko'paytirish 3 — 24.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-0.8, 1],
                [7.2, 1],
                [2, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-0.8, 1], to: [-0.8, -2], color: RED },
            { type: 'angle', vertex: [-6, -2], a: [2, -2], b: [-0.8, 1] },
            {
              type: 'write',
              text: r`3) $h = \frac{6}{2} = 3$, $S = 8 \cdot 3 = 24$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala: rombning tomoni 10, bir diagonali 12. Diagonallar perpendikulyar va teng ikkiga bo'linadi. Katetlari 6 va noma'lum, gipotenuzasi 10 — Pifagor bo'yicha ikkinchi yarim 8, butun diagonal 16.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 4],
                [3, 0],
                [0, -4],
                [-3, 0],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, -4] },
            { type: 'line', from: [-3, 0], to: [3, 0] },
            { type: 'write', text: r`4) $\frac{d_2}{2} = \sqrt{10^2 - 6^2} = 8$, $d_2 = 16$` },
            { type: 'write', text: r`$S = \frac{1}{2}\cdot 12 \cdot 16 = 96$`, color: GREEN },
          ],
        },
        {
          say: r`Romb ham parallelogramm, shuning uchun uning yuzasi tomon ko'paytirish balandlik. Bundan balandlik — yuza bo'linsin tomon. Siz hisoblang: 96 ni 10 ga bo'lsak nima chiqadi?`,
          board: [
            { type: 'write', text: r`$S = a h \Rightarrow h = \frac{S}{a}$` },
            { type: 'box', color: RED },
          ],
          check: {
            question: 'Tomoni 10, yuzasi 96 bo‘lgan rombning balandligi?',
            choices: ['$9{,}6$', '$960$', '$19{,}2$', '$8$'],
            answerIndex: 0,
            explanation: r`$h = \frac{S}{a} = \frac{96}{10} = 9{,}6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Uchburchak yuzasida $\frac{1}{2}$ ni unutish. Asosi $8$, balandligi $5$ bo'lsa, $S = 40$ emas, $S = \frac{1}{2}\cdot 8\cdot 5 = 20$.
\end{remark}
\begin{remark}[2-xato]
Balandlik o'rniga yon tomonni olish. Tomonlari $8$ va $6$, burchagi $30^\circ$ bo'lgan parallelogramm yuzasi $8\cdot 6 = 48$ emas: balandlik $3$, $S = 24$. Balandlik har doim asosga \textbf{perpendikulyar}.
\end{remark}
\begin{remark}[3-xato]
Romb yuzasini $d_1 d_2$ deb hisoblash. To'g'risi: $S = \frac{1}{2}d_1 d_2$. Masalan, $d_1 = 6$, $d_2 = 8$ bo'lsa, $S = 24$.
\end{remark}
\begin{remark}[4-xato]
Parallelogrammning qo'shni burchaklarini teng deb olish: teng bo'lganlari \emph{qarama-qarshi} burchaklar, qo'shnilarining yig'indisi $180^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: uchburchak yuzasida yarimni unutish. Asosi 8, balandligi 5 — javob 40 deb yozishadi. Ammo uchburchak parallelogrammning yarmi, to'g'ri javob 20.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_\triangle = 8 \cdot 5 = 40$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$S_\triangle = \frac{1}{2}\cdot 8 \cdot 5 = 20$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato: balandlik o'rniga qiya yon tomonni olish. Tomonlari 8 va 6 bo'lgan parallelogramm yuzasini 48 deb hisoblashadi. Lekin yon tomon qiya, balandlik undan qisqa! Balandlik asosga perpendikulyar bo'lishi shart.`,
          board: [
            { type: 'write', text: r`$S = 8 \cdot 6 = 48$ ✗`, color: RED },
            { type: 'write', text: r`$h = 3$, $S = 8 \cdot 3 = 24$ ✓`, color: GREEN },
            { type: 'write', text: 'Balandlik ⊥ asos!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: romb yuzasini diagonallar ko'paytmasi deb olish. Aslida diagonallar ko'paytmasi rombni o'z ichiga olgan to'g'ri to'rtburchak yuzasi, romb esa uning yarmi. Tekshiramiz.`,
          board: [{ type: 'write', text: r`Romb: $S = \frac{1}{2} d_1 d_2$`, color: RED }],
          check: {
            question: 'Rombning diagonallari 6 va 8. Uning yuzasi nechaga teng?',
            choices: ['$24$', '$48$', '$14$', '$10$'],
            answerIndex: 0,
            explanation: r`$S = \frac{1}{2}\cdot 6 \cdot 8 = 24$. $48$ — bu rombni o'rab turgan to'g'ri to'rtburchak yuzasi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item To'rtburchak burchaklari yig'indisi $360^\circ$.
\item Parallelogrammda qarama-qarshi tomonlar va burchaklar teng, diagonallar teng ikkiga bo'linadi; to'g'ri to'rtburchak diagonallari teng, romb diagonallari perpendikulyar.
\item Yuzalar: $S = ah$, $S_\triangle = \frac{1}{2}ah$, $S_{\text{romb}} = \frac{1}{2}d_1d_2$, $S_{\text{trap}} = \frac{a+b}{2}\cdot h$.
\item O'lchamlar $k$ marta oshsa, yuza $k^2$ marta oshadi.
\end{itemize}
\textbf{Keyingi mavzular:} Pifagor teoremasi (u balandliklarni topishda yordam beradi), o'xshash uchburchaklar yuzalari nisbati, koordinatalar usuli va hajmlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. To'rtburchak burchaklari yig'indisi $360^\circ$. Parallelogramm, romb, trapetsiya xossalarini bilsak, ularning yuzasini bitta g'oya — asos ko'paytirish balandlik — orqali topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$\angle A + \angle B + \angle C + \angle D = 360^\circ$` },
            {
              type: 'write',
              text: r`$S = ah$, $S_\triangle = \frac{1}{2}ah$, $S = \frac{1}{2}d_1d_2$`,
            },
            { type: 'formula', latex: r`S_{\text{trap}} = \frac{a + b}{2}\cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Balandlikni ko'pincha to'g'ri burchakli uchburchakdan topamiz, shuning uchun keyingi darsdagi Pifagor teoremasi juda asqotadi. Endi uy vazifasidagi masalalarni osondan qiyinga qarab yeching. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: Pifagor teoremasi, o‘xshashlik, hajmlar' },
            { type: 'write', text: r`O'lchamlar $\times k$ → yuza $\times k^2$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
