import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Pifagor teoremasi (isboti o'xshash uchburchaklar orqali) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s4',
  locale: 'uz',
  grade: 8,
  plan: {
    title: "Pifagor teoremasi va o'xshash uchburchaklar",
    objectives: [
      "To'g'ri burchakli uchburchakda gipotenuza va katetlarni ajrata oladi",
      "Pifagor teoremasini aytib bera oladi va o'xshash uchburchaklar orqali isbotlay oladi",
      'Ikki tomoni berilganda uchinchi tomonni topa oladi',
      "Teskari teorema yordamida uchburchak to'g'ri burchakli ekanini tekshira oladi",
      'Hayotiy masalalarni (narvon, ekran diagonali, masofa) Pifagor teoremasiga keltira oladi',
    ],
    prerequisites: [
      "To'g'ri burchakli uchburchak",
      "O'xshash uchburchaklar alomatlari",
      'Kvadrat ildiz',
      'Proporsiya',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: to‘g‘ri burchakli uchburchak',
        goal: "Gipotenuza, katet va o'xshashlik tushunchalarini yangilash",
        keyPoints: [
          "To'g'ri burchak qarshisidagi tomon — gipotenuza, qolgan ikkitasi — katetlar",
          'Gipotenuza eng uzun tomon',
          "Ikki burchagi teng uchburchaklar o'xshash, tomonlari proporsional",
        ],
        exampleIdeas: ['ABC, C=90°: gipotenuza AB'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Hayotiy savol: o'lchab bo'lmaydigan uzunlikni hisoblash",
        keyPoints: [
          'Narvon uchi devorning qayeriga yetadi?',
          "Ekran diagonali 'dyuymda' nimani bildiradi?",
        ],
        exampleIdeas: ['5 m narvon, devordan 3 m'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qonuniyatni topamiz',
        goal: "Aniq sonlarda a²+b²=c² ekanini o'quvchining o'zi payqashi",
        keyPoints: [
          '3, 4, 5 uchburchak',
          '5, 12, 13 uchburchak',
          'Kvadratlar yuzalarini solishtirish',
        ],
        exampleIdeas: ['9+16=25', '25+144=169'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Teorema va uning isboti',
        goal: "Teoremani aniq ifodalash va o'xshash uchburchaklar orqali isbotlash",
        keyPoints: [
          'Teorema: c² = a² + b²',
          'Gipotenuzaga balandlik CH tushiramiz',
          '△ACH ~ △ABC va △CBH ~ △ABC',
          "b² = c·AH, a² = c·HB, qo'shamiz",
        ],
        exampleIdeas: [],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Uchinchi tomonni topish va teskari teorema',
        goal: 'Gipotenuza va katetni topish formulalari, teskari teorema',
        keyPoints: ['c = √(a²+b²)', 'a = √(c²−b²)', 'Teskari teorema: c²=a²+b² ⇒ C=90°'],
        exampleIdeas: ['6, 8 → 10', '13 va 5 → 12', '7, 24, 25 — to‘g‘ri burchakli'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: oddiy → standart → hayotiy → imtihon',
        keyPoints: [
          'Katetlar 9 va 12',
          'Narvon masalasi',
          'Romb diagonallari',
          'Teng yonli uchburchak balandligi',
        ],
        exampleIdeas: [
          '9,12→15',
          '5 m narvon, 3 m → 4 m',
          'diagonallar 12 va 16 → tomon 10',
          'yon tomoni 13, asosi 10 → h=12',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Katetni topishda kvadratlarni qo'shib yuborish",
          '√(a²+b²) ni a+b deb hisoblash',
          "To'g'ri burchakli bo'lmagan uchburchakka qo'llash",
        ],
        exampleIdeas: ['c=13, a=5 → b=√194 (xato)', '√(9+16)≠3+4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "To'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig'indisiga teng: c² = a² + b².",
          "Teorema o'xshash uchburchaklar yordamida isbotlanadi; teskari teorema to'g'ri burchakni tekshiradi.",
          'Keyingi mavzular: koordinatalar orasidagi masofa, trigonometriya, sinuslar va kosinuslar teoremasi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Uchburchakning burchaklaridan biri $90^\circ$ bo'lsa, u \textbf{to'g'ri burchakli uchburchak} deyiladi.
\begin{definition}
To'g'ri burchak qarshisida yotgan tomon \textbf{gipotenuza}, to'g'ri burchakni hosil qiluvchi ikki tomon \textbf{katetlar} deyiladi.
\end{definition}
$\triangle ABC$ da $\angle C = 90^\circ$ bo'lsa, $AB$ — gipotenuza, $AC$ va $BC$ — katetlar. Odatda $BC=a$, $AC=b$, $AB=c$ deb belgilanadi.
\begin{remark}
Gipotenuza har doim eng uzun tomon, chunki u eng katta burchak ($90^\circ$) qarshisida yotadi.
\end{remark}
Eslatma: ikki burchagi mos ravishda teng bo'lgan uchburchaklar \emph{o'xshash}; o'xshash uchburchaklarning mos tomonlari proporsional.`,
      steps: [
        {
          say: r`Salom! Bugungi dars geometriyaning eng mashhur teoremalaridan biriga bag'ishlangan. Avval doskaga to'g'ri burchakli uchburchak chizaman: C uchida burchak to'g'ri.`,
          board: [
            { type: 'write', text: "To'g'ri burchakli uchburchak", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-5, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-5, -3], a: [3, -3], b: [-5, 3] },
          ],
        },
        {
          say: r`To'g'ri burchak qarshisidagi tomon — gipotenuza, biz uni $c$ deymiz. Qolgan ikki tomon katetlar: $a$ va $b$. Qarang, gipotenuza eng uzun tomon.`,
          board: [
            { type: 'write', text: '$AB = c$ — gipotenuza', color: RED },
            { type: 'write', text: '$BC = a$, $AC = b$ — katetlar' },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uchburchakda $\angle C = 90^\circ$. Qaysi tomon gipotenuza?`,
          board: [],
          check: {
            question: r`$\triangle MNK$ da $\angle N = 90^\circ$. Gipotenuza qaysi tomon?`,
            choices: ['$MK$', '$MN$', '$NK$'],
            answerIndex: 0,
            explanation: r`Gipotenuza to'g'ri burchak uchi $N$ qarshisida yotadi — bu $MK$ tomon.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Uzunligi $5$ m bo'lgan narvon devorga suyab qo'yilgan. Narvonning pastki uchi devordan $3$ m uzoqlikda. Narvonning yuqori uchi qanday balandlikka yetadi?
\end{example}
Balandlikni o'lchash qiyin, lekin narvon, devor va yer to'g'ri burchakli uchburchak hosil qiladi. Uning ikki tomoni ma'lum — uchinchisini qanday topamiz? Bu savolga bugungi teorema javob beradi.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Uzunligi 5 metr narvon devorga suyalgan, pastki uchi devordan 3 metr uzoqda. Narvon devorning qancha balandligiga yetadi? Lenta bilan o'lchab bo'lmaydi — juda baland.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Narvon masalasi', color: BLUE },
            { type: 'line', from: [-4, -4], to: [-4, 5] },
            { type: 'line', from: [-4, -4], to: [5, -4] },
            { type: 'line', from: [1, -4], to: [-4, 3], color: RED },
            { type: 'write', text: 'narvon $= 5$ m, devordan $3$ m, $h = ?$' },
          ],
        },
        {
          say: r`Qarang: devor, yer va narvon to'g'ri burchakli uchburchak hosil qilyapti. Narvon — gipotenuza. Ikki tomonni bilamiz, uchinchisini topish kerak. Buni qanday qilishni bugun o'rganamiz.`,
          board: [
            { type: 'write', text: "Ikki tomon ma'lum → uchinchisi?", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Bir nechta to'g'ri burchakli uchburchakni chizib, tomonlarini o'lchaymiz va kvadratlarga ko'taramiz:
\begin{center}
\begin{tabular}{ccc}
$a, b$ & $a^2 + b^2$ & $c^2$ \\
$3, 4$ & $9 + 16 = 25$ & $5^2 = 25$ \\
$5, 12$ & $25 + 144 = 169$ & $13^2 = 169$ \\
$6, 8$ & $36 + 64 = 100$ & $10^2 = 100$
\end{tabular}
\end{center}
Har safar katetlar kvadratlarining yig'indisi gipotenuza kvadratiga teng chiqdi. Geometrik ma'nosi: katetlar ustiga qurilgan kvadratlar yuzalarining yig'indisi gipotenuza ustidagi kvadrat yuzasiga teng.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Katetlari 3 va 4 bo'lgan uchburchakni chizsak, gipotenuzasi aniq 5 chiqadi. Endi har bir tomonni kvadratga ko'taraman.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$a=3,\\ b=4,\\ c=5$', color: BLUE },
            { type: 'write', text: '$3^2 + 4^2 = 9 + 16 = 25$' },
            { type: 'write', text: '$5^2 = 25$', color: GREEN },
          ],
        },
        {
          say: r`Ajoyib, teng chiqdi! Tasodifmi? Yana bir uchburchak: katetlari 5 va 12, gipotenuzasi 13. Hisoblaymiz: 25 qo'shuv 144 — 169. 13 ning kvadrati ham 169!`,
          board: [
            { type: 'write', text: '$5^2 + 12^2 = 25 + 144 = 169$' },
            { type: 'write', text: '$13^2 = 169$', color: GREEN },
          ],
        },
        {
          say: r`Sizningcha qanday qonuniyat bor? O'ylab ko'ring va javobni tanlang.`,
          board: [{ type: 'write', text: '$a^2 + b^2 \\ ?\\ c^2$', color: RED }],
          check: {
            question:
              'Katetlari 6 va 8 bo‘lgan uchburchakda $a^2+b^2$ nimaga teng va gipotenuza nechaga?',
            choices: ['$100$, $c=10$', '$14$, $c=14$', '$48$, $c=7$'],
            answerIndex: 0,
            explanation: r`$36 + 64 = 100 = 10^2$, demak $c = 10$. Qonuniyat yana bajarildi: $a^2 + b^2 = c^2$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Pifagor teoremasi]
To'g'ri burchakli uchburchakda gipotenuzaning kvadrati katetlar kvadratlarining yig'indisiga teng:
\[ c^2 = a^2 + b^2. \]
\end{theorem}
\begin{proof}
$\triangle ABC$ da $\angle C = 90^\circ$ bo'lsin. Gipotenuzaga $CH$ balandlikni tushiramiz; u $AB$ ni $AH$ va $HB$ bo'laklarga ajratadi.

$\triangle ACH$ va $\triangle ABC$ da $\angle A$ umumiy, $\angle AHC = \angle ACB = 90^\circ$, demak ular o'xshash. Bundan
\[ \frac{AC}{AB} = \frac{AH}{AC} \;\Rightarrow\; b^2 = c \cdot AH. \]
Xuddi shunday $\triangle CBH \sim \triangle ABC$ ($\angle B$ umumiy), shuning uchun
\[ \frac{BC}{AB} = \frac{HB}{BC} \;\Rightarrow\; a^2 = c \cdot HB. \]
Tengliklarni qo'shamiz: $a^2 + b^2 = c\,(AH + HB) = c \cdot c = c^2$.
\end{proof}`,
      steps: [
        {
          say: r`Endi qonuniyatni teorema sifatida yozamiz. To'g'ri burchakli uchburchakda gipotenuzaning kvadrati katetlar kvadratlarining yig'indisiga teng. Buni ramkaga olamiz — bu darsning eng muhim formulasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Pifagor teoremasi', color: BLUE },
            { type: 'formula', latex: 'c^2 = a^2 + b^2' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ammo uchta misol — bu isbot emas. Isbotlaymiz! To'g'ri burchak uchidan gipotenuzaga balandlik tushiraman. U gipotenuzani ikki bo'lakka bo'ladi: AH va HB.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [-2, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-2, 3], to: [-2, -3], color: RED },
            { type: 'point', at: [-2, -3], label: 'H' },
          ],
        },
        {
          say: r`Uchburchak A C H va katta uchburchak A B C ni solishtiring: A burchak umumiy, ikkalasida ham to'g'ri burchak bor. Demak ular o'xshash, tomonlar proporsional. Bundan $b^2 = c \cdot AH$ chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$\\triangle ACH \\sim \\triangle ABC$ ($\\angle A$ umumiy)' },
            {
              type: 'formula',
              latex: '\\frac{AC}{AB} = \\frac{AH}{AC} \\Rightarrow b^2 = c\\cdot AH',
            },
          ],
        },
        {
          say: r`Xuddi shunday, B burchak umumiy bo'lgani uchun ikkinchi kichik uchburchak ham katta uchburchakka o'xshash: $a^2 = c \cdot HB$. Ikki tenglikni qo'shamiz. AH va HB yig'indisi butun gipotenuza, ya'ni c. Natijada $a^2 + b^2 = c^2$ — teorema isbotlandi!`,
          board: [
            { type: 'formula', latex: 'a^2 = c\\cdot HB' },
            { type: 'formula', latex: 'a^2 + b^2 = c\\,(AH + HB) = c^2' },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'Isbotda qaysi tushuncha asosiy rol o‘ynadi?',
            choices: ["O'xshash uchburchaklar", 'Aylana uzunligi', 'Parallel chiziqlar'],
            answerIndex: 0,
            explanation:
              "Balandlik katta uchburchakni unga o'xshash ikki uchburchakka ajratadi; proporsiyalardan $a^2$ va $b^2$ chiqadi.",
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Teoremadan bevosita ikki formula kelib chiqadi:
\[ c = \sqrt{a^2 + b^2}, \qquad a = \sqrt{c^2 - b^2}. \]
\begin{rule}
\begin{enumerate}
\item Chizmada to'g'ri burchakni va gipotenuzani belgilang.
\item Gipotenuza noma'lum bo'lsa — kvadratlarni \textbf{qo'shing}; katet noma'lum bo'lsa — gipotenuza kvadratidan \textbf{ayiring}.
\item Ildiz chiqaring va javob gipotenuza eng uzun tomon ekaniga mosligini tekshiring.
\end{enumerate}
\end{rule}
\begin{theorem}[teskari teorema]
Agar uchburchak tomonlari uchun $c^2 = a^2 + b^2$ bajarilsa, u holda $c$ qarshisidagi burchak to'g'ri.
\end{theorem}
Masalan, $7, 24, 25$: $49 + 576 = 625 = 25^2$, demak uchburchak to'g'ri burchakli.`,
      steps: [
        {
          say: r`Teoremadan ikki ish formulasi kelib chiqadi. Gipotenuza noma'lum bo'lsa — katetlar kvadratlarini qo'shib, ildiz chiqaramiz. Katet noma'lum bo'lsa — gipotenuza kvadratidan ma'lum katet kvadratini ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: 'c = \\sqrt{a^2 + b^2}' },
            { type: 'formula', latex: 'a = \\sqrt{c^2 - b^2}' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: katetlari 6 va 8 — gipotenuza ildiz ostida 36 qo'shuv 64, ya'ni 10. Gipotenuza 13, katet 5 bo'lsa — ikkinchi katet ildiz ostida 169 ayiruv 25, ya'ni 12.`,
          board: [
            { type: 'write', text: '$c = \\sqrt{36 + 64} = \\sqrt{100} = 10$', color: GREEN },
            { type: 'write', text: '$b = \\sqrt{169 - 25} = \\sqrt{144} = 12$', color: GREEN },
          ],
        },
        {
          say: r`Teorema teskari tomonga ham ishlaydi: agar uchta tomon uchun $c^2 = a^2 + b^2$ bajarilsa, uchburchak albatta to'g'ri burchakli. Quruvchilar qadimdan 3, 4, 5 nisbatli arqon bilan to'g'ri burchak yasashgan.`,
          board: [
            { type: 'write', text: 'Teskari teorema:', color: BLUE },
            { type: 'write', text: '$c^2 = a^2 + b^2 \\Rightarrow \\angle C = 90^\\circ$' },
          ],
          check: {
            question: 'Qaysi uchlik to‘g‘ri burchakli uchburchak tomonlari?',
            choices: ['$7, 24, 25$', '$4, 5, 6$', '$5, 6, 8$'],
            answerIndex: 0,
            explanation: r`$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. Boshqalarida tenglik bajarilmaydi: $16+25 \ne 36$, $25+36 \ne 64$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Katetlari $9$ va $12$ bo'lgan to'g'ri burchakli uchburchak gipotenuzasini toping.
\end{example}
\begin{solution}
$c = \sqrt{81 + 144} = \sqrt{225} = 15$.
\end{solution}
\begin{example}[narvon]
$5$ m narvonning pastki uchi devordan $3$ m uzoqda. U qanday balandlikka yetadi?
\end{example}
\begin{solution}
Narvon — gipotenuza: $h = \sqrt{5^2 - 3^2} = \sqrt{16} = 4$ m.
\end{solution}
\begin{example}
Rombning diagonallari $12$ va $16$. Uning tomonini toping.
\end{example}
\begin{solution}
Romb diagonallari kesishish nuqtasida teng ikkiga bo'linadi va perpendikulyar. Hosil bo'lgan to'g'ri burchakli uchburchak katetlari $6$ va $8$: tomon $= \sqrt{36 + 64} = 10$.
\end{solution}
\begin{example}[imtihon darajasi]
Teng yonli uchburchakning yon tomoni $13$, asosi $10$. Asosga tushirilgan balandlikni va uchburchak yuzasini toping.
\end{example}
\begin{solution}
Balandlik asosni teng ikkiga bo'ladi: $5$ va $5$. $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$, $S = \frac{1}{2}\cdot 10 \cdot 12 = 60$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi — osondan qiyinga. Birinchisi: katetlar 9 va 12. Kvadratlar 81 va 144, yig'indisi 225, ildizi 15. Gipotenuza 15.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $a = 9,\\ b = 12$', color: BLUE },
            { type: 'write', text: '$c = \\sqrt{81 + 144} = \\sqrt{225}$' },
            { type: 'write', text: '$c = 15$', color: GREEN },
          ],
        },
        {
          say: r`Endi narvon masalasiga qaytamiz. Narvon — gipotenuza, 5 metr; devordan masofa — katet, 3 metr. Balandlik — ikkinchi katet: ildiz ostida 25 ayiruv 9, ya'ni 16 ning ildizi — 4 metr. Darsning boshidagi savolga javob topdik!`,
          board: [
            { type: 'write', text: '2) Narvon: $c = 5$, $a = 3$', color: BLUE },
            { type: 'write', text: '$h = \\sqrt{25 - 9} = \\sqrt{16} = 4$ m', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — romb. Diagonallar 12 va 16. Ular kesishib, bir-birini teng ikkiga bo'ladi va to'g'ri burchak hosil qiladi. Demak romb tomoni katetlari 6 va 8 bo'lgan uchburchakning gipotenuzasi. Siz hisoblang!`,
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
            { type: 'write', text: '3) $d_1 = 12$, $d_2 = 16$ → katetlar $6$ va $8$' },
          ],
          check: {
            question: 'Diagonallari 12 va 16 bo‘lgan romb tomoni nechaga teng?',
            choices: ['$10$', '$14$', '$20$', '$28$'],
            answerIndex: 0,
            explanation: r`Katetlar diagonallarning yarmi: $6$ va $8$. Tomon $= \sqrt{36 + 64} = 10$.`,
          },
        },
        {
          say: r`Va imtihon darajasidagi masala. Teng yonli uchburchak: yon tomoni 13, asosi 10. Balandlik asosni teng ikkiga bo'ladi — 5 va 5. Demak balandlik ildiz ostida 169 ayiruv 25, ya'ni 12.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [0, 5], to: [0, -3], color: RED },
            { type: 'write', text: '4) $h = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$' },
          ],
        },
        {
          say: r`Balandlik topilgach yuza oson: asos ko'paytirish balandlikning yarmi — besh ko'paytirish o'n ikki, oltmish. Ko'rdingizmi, murakkab masala ham Pifagor teoremasiga keltirildi.`,
          board: [
            { type: 'write', text: '$S = \\frac{1}{2}\\cdot 10 \\cdot 12 = 60$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question:
              'Yon tomoni 10, asosi 12 bo‘lgan teng yonli uchburchakning asosga tushirilgan balandligi?',
            choices: ['$8$', '$6$', '$\\sqrt{136}$', '$4$'],
            answerIndex: 0,
            explanation: r`Asosning yarmi $6$: $h = \sqrt{100 - 36} = \sqrt{64} = 8$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Katetni topishda kvadratlarni qo'shib yuborish: $c = 13$, $a = 5$ bo'lsa, $b = \sqrt{169 + 25}$ \emph{noto'g'ri}. Katet gipotenuzadan qisqa, shuning uchun \textbf{ayiramiz}: $b = \sqrt{169 - 25} = 12$.
\end{remark}
\begin{remark}[2-xato]
$\sqrt{a^2 + b^2} = a + b$ deb hisoblash. Masalan, $\sqrt{9 + 16} = \sqrt{25} = 5$, lekin $3 + 4 = 7$. Ildiz yig'indiga "bo'linmaydi".
\end{remark}
\begin{remark}[3-xato]
Teoremani istalgan uchburchakka qo'llash. $c^2 = a^2 + b^2$ faqat \textbf{to'g'ri burchakli} uchburchakda o'rinli; avval to'g'ri burchak qayerdaligini aniqlang.
\end{remark}`,
      steps: [
        {
          say: r`Endi o'quvchilar ko'p qiladigan xatolar. Birinchisi: katetni topishda ham kvadratlarni qo'shish. Gipotenuza 13, katet 5 — ildiz ostida 169 qo'shuv 25 deb yozishadi. Bu xato! Katet gipotenuzadan qisqa bo'lishi kerak, shuning uchun ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$b = \\sqrt{169 + 25}$ ✗', color: RED },
            { type: 'write', text: '$b = \\sqrt{169 - 25} = 12$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: ildizni yig'indiga bo'lib yuborish. Ildiz ostida 9 qo'shuv 16 — bu 5, lekin 3 qo'shuv 4 esa 7. Ildizni har bir qo'shiluvchidan alohida chiqarib bo'lmaydi.`,
          board: [
            { type: 'write', text: '$\\sqrt{9 + 16} = 5 \\ne 3 + 4$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: teoremani to'g'ri burchagi yo'q uchburchakka qo'llash. Teorema faqat to'g'ri burchakli uchburchak uchun. Tekshiramiz: qaysi yozuv xatosiz?`,
          board: [{ type: 'write', text: "Faqat $\\angle C = 90^\\circ$ bo'lsa!", color: RED }],
          check: {
            question: 'Gipotenuza 25, bir katet 7. Ikkinchi katet qanday topiladi?',
            choices: ['$\\sqrt{625 - 49} = 24$', '$\\sqrt{625 + 49}$', '$25 - 7 = 18$'],
            answerIndex: 0,
            explanation: r`Katet uchun gipotenuza kvadratidan ayiramiz: $\sqrt{625 - 49} = \sqrt{576} = 24$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item To'g'ri burchakli uchburchakda $c^2 = a^2 + b^2$ ($c$ — gipotenuza).
\item Gipotenuza: $c = \sqrt{a^2 + b^2}$; katet: $a = \sqrt{c^2 - b^2}$.
\item Teskari teorema: $c^2 = a^2 + b^2$ bo'lsa, uchburchak to'g'ri burchakli.
\item Teorema o'xshash uchburchaklar orqali isbotlanadi.
\end{itemize}
\textbf{Keyingi mavzular:} koordinata tekisligidagi ikki nuqta orasidagi masofa $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, trigonometriya va kosinuslar teoremasi — bularning barchasi Pifagor teoremasiga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. To'g'ri burchakli uchburchakda gipotenuzaning kvadrati katetlar kvadratlarining yig'indisiga teng. Gipotenuzani topishda qo'shamiz, katetni topishda ayiramiz. Teskari teorema esa to'g'ri burchakni tekshirishga yordam beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: 'c^2 = a^2 + b^2' },
            { type: 'write', text: "$c$: qo'shamiz · katet: ayiramiz" },
            { type: 'write', text: 'Teskari: $c^2 = a^2 + b^2 \\Rightarrow 90^\\circ$' },
          ],
        },
        {
          say: r`Bu teorema keyingi mavzularning poydevori: koordinatalar orasidagi masofa, trigonometriya, kosinuslar teoremasi. Endi uy vazifasini bajaring — osondan qiyinga 6 ta masala sizni kutmoqda. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: masofa formulasi, trigonometriya' },
            { type: 'formula', latex: 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}' },
          ],
        },
      ],
    },
  ],
};
