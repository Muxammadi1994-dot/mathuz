import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 5-sinf. Burchakni o'lchash va to'g'ri burchakli parallelepiped hajmi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s5',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "Geometriya: burchakni o'lchash va quti hajmi",
    objectives: [
      "Burchak turlarini (o'tkir, to'g'ri, o'tmas, yoyiq) ajrata oladi",
      "Transportir yordamida burchakni o'lchay oladi va to'g'ri shkalani tanlay oladi",
      "Burchaklarni qo'shish va soat millari orasidagi burchakni topa oladi",
      "To'g'ri burchakli parallelepiped va kub hajmini V = a·b·c formulasi bilan hisoblay oladi",
      "Hajm birliklarini (sm³, dm³, litr, m³) bir-biriga o'tkaza oladi",
    ],
    prerequisites: [
      'Nur va burchak',
      "To'g'ri to'rtburchak yuzi: S = a·b",
      'Uzunlik birliklari: sm, dm, m',
      "Ko'paytirish va bo'lish",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: burchak va yuza',
        goal: "Burchak, uning uchi va tomonlari, to'g'ri to'rtburchak yuzini yangilash",
        keyPoints: [
          'Bir nuqtadan chiqqan ikki nur burchak hosil qiladi',
          "To'g'ri to'rtburchak yuzi: S = a·b, kvadrat birliklarda",
        ],
        exampleIdeas: ['∠AOB', '5 sm × 4 sm = 20 sm²'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Ikki hayotiy savol: burilish qancha va idishga qancha sig'adi",
        keyPoints: [
          'Soat 3 da millar orasidagi burchak qancha?',
          "Akvariumga necha litr suv sig'adi?",
        ],
        exampleIdeas: ['soat 3 → 90°', 'akvarium 50 × 30 × 40 sm'],
      },
      {
        id: 'angles',
        kind: 'define',
        title: 'Burchak gradusda: turlari',
        goal: "Gradus o'lchovi va burchak turlarini aniq ifodalash",
        keyPoints: [
          "To'g'ri burchak 90°, yoyiq burchak 180°",
          "O'tkir: 90° dan kichik; o'tmas: 90° dan katta, 180° dan kichik",
        ],
        exampleIdeas: ['40° — o‘tkir', '120° — o‘tmas'],
      },
      {
        id: 'protractor',
        kind: 'method',
        title: "Transportir bilan o'lchash",
        goal: "O'lchash tartibi, ikki shkala, burchaklarni qo'shish va soat burchagi",
        keyPoints: [
          'Markaz — burchak uchiga, nol chizig‘i — bir tomon bo‘ylab',
          'Nol turgan shkaladan o‘qiymiz',
          'Tomonlar 30° va 115° dan o‘tsa: 115° − 30° = 85°',
          '∠AOB = ∠AOC + ∠COB; soatda har oraliq 30°',
        ],
        exampleIdeas: ['115 − 30 = 85', 'soat 4 → 120°'],
      },
      {
        id: 'discover-volume',
        kind: 'discover',
        title: 'Qutiga nechta kubik sig‘adi?',
        goal: "Birlik kubiklarni qatlamlab sanab, hajm formulasini o'quvchi o'zi topishi",
        keyPoints: [
          'Hajm — ichiga nechta birlik kub sig‘ishi',
          'Bir qatlam: 3 · 2 = 6 kubik',
          '4 qatlam: 6 · 4 = 24 kubik',
        ],
        exampleIdeas: ['3 × 2 × 4 = 24'],
      },
      {
        id: 'volume',
        kind: 'define',
        title: 'Hajm formulasi va birliklar',
        goal: "V = a·b·c, kub hajmi, hajm birliklari va ular orasidagi bog'lanish",
        keyPoints: [
          'V = a · b · c = S_asos · c',
          'Kub: V = a³',
          '1 dm³ = 1000 sm³ = 1 litr; 1 m³ = 1000 dm³',
        ],
        exampleIdeas: ['5 · 4 · 3 = 60 sm³', 'qirrasi 3 sm kub: 27 sm³'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: soat burchagi → burchak qo'shish → quti hajmi → akvarium → hovuz",
        keyPoints: [
          'Soat burchagi',
          'Burchak ichidagi nur',
          'Hajm va litrlar',
          'Noma‘lum o‘lchamni topish',
          'Turli birliklar bilan hovuz masalasi',
        ],
        exampleIdeas: [
          'soat 4 → 120°',
          '∠AOB = 130°, ∠AOC = 45° → ∠COB = 85°',
          '50 · 30 · 40 = 60 000 sm³ = 60 l',
          'V = 120, a = 6, b = 4 → c = 5',
          '2 m × 1,5 m × 80 sm → 2400 l',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'Transportirning boshqa shkalasini o‘qish',
          "Hajmda o'lchamlarni qo'shish",
          '1 dm³ = 100 sm³ deb o‘ylash',
          'Turli birliklarni aralashtirib ko‘paytirish',
        ],
        exampleIdeas: ['30° o‘rniga 150°', '5 + 4 + 3 = 12 ✗', '1 dm³ = 1000 sm³'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Burchak gradusda o'lchanadi: to'g'ri burchak 90°, yoyiq burchak 180°, o'tkir burchak 90° dan kichik, o'tmas burchak esa 90° dan katta.",
          "Transportir markazini burchak uchiga qo'yib, nol turgan shkaladan o'qiymiz, burchak ichidan nur o'tsa, burchaklar qo'shiladi.",
          "To'g'ri burchakli parallelepiped hajmi V = a·b·c, kubniki V = a³ ga teng, hisoblashdan oldin barcha o'lchamlar bir xil birlikka keltiriladi va 1 dm³ = 1 litr.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bir nuqtadan chiqqan ikki nur \textbf{burchak} hosil qiladi. Nuqta — burchakning \textbf{uchi}, nurlar — uning \textbf{tomonlari}. Uchi $O$ va tomonlarida $A$, $B$ nuqtalar bo'lgan burchak $\angle AOB$ deb yoziladi (uchi o'rtada).

Eslatma: tomonlari $a$ va $b$ bo'lgan to'g'ri to'rtburchakning yuzi
\[ S = a\cdot b, \]
masalan, $5$ sm va $4$ sm bo'lsa, $S = 20\ \text{sm}^2$. Yuza \emph{kvadrat} birliklarda o'lchanadi — bu bugun hajmni tushunishga yordam beradi.`,
      steps: [
        {
          say: r`Salom! Bugun geometriyada ikkita muhim narsani o'rganamiz: burchakni o'lchashni va qutiga qancha narsa sig'ishini hisoblashni. Avval eslaylik: bir nuqtadan ikkita nur chiqsa, burchak hosil bo'ladi. Qarang, uchi O nuqtada, tomonlari OA va OB.`,
          board: [
            { type: 'write', text: r`Burchak $\angle AOB$`, color: BLUE },
            { type: 'line', from: [-4, -4], to: [4, -4] },
            { type: 'line', from: [-4, -4], to: [1, 1] },
            { type: 'angle', vertex: [-4, -4], a: [4, -4], b: [1, 1] },
            { type: 'point', at: [-4, -4], label: 'O' },
            { type: 'point', at: [4, -4], label: 'B' },
            { type: 'point', at: [1, 1], label: 'A' },
          ],
        },
        {
          say: r`Yana bir narsani eslaymiz: to'g'ri to'rtburchakning yuzi bo'yini eniga ko'paytirib topiladi. Yuza kvadrat santimetrlarda o'lchanadi. Qani, ayting: bo'yi besh, eni to'rt santimetr bo'lgan to'rtburchakning yuzi qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Yuza: $S = a\cdot b$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [0, -4],
                [0, 0],
                [-5, 0],
              ],
            },
            { type: 'write', text: r`$a = 5$ sm, $b = 4$ sm. $S = \ ?$`, color: RED },
          ],
          check: {
            question: r`Tomonlari $5$ sm va $4$ sm bo'lgan to'g'ri to'rtburchakning yuzi qancha?`,
            choices: [
              r`$20\ \text{sm}^2$`,
              r`$9\ \text{sm}^2$`,
              r`$18\ \text{sm}^2$`,
              r`$20\ \text{sm}$`,
            ],
            answerIndex: 0,
            explanation: r`$S = a\cdot b = 5\cdot 4 = 20\ \text{sm}^2$. Yuza kvadrat birliklarda o'lchanadi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[soat]
Soat aynan $3{:}00$ ni ko'rsatmoqda. Soat millari orasidagi burchak qancha? Soat $4{:}00$ da-chi?
\end{example}
\begin{example}[akvarium]
Akvariumning uzunligi $50$ sm, eni $30$ sm, balandligi $40$ sm. Unga necha litr suv sig'adi?
\end{example}
Birinchi savolga javob berish uchun burchakni \textbf{gradusda o'lchashni}, ikkinchisiga — \textbf{hajmni} hisoblashni bilishimiz kerak.`,
      steps: [
        {
          say: r`Doskaga soat chizdim, u soat uchni ko'rsatmoqda. Millar orasidagi burchak qancha? Bu burchakni ko'z bilan emas, aniq son bilan aytish mumkinmi? Bugun bunga javob beramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Soat 3:00 — burchak qancha?', color: BLUE },
            { type: 'circle', center: [0, -3], r: 4 },
            { type: 'line', from: [0, -3], to: [0, 0.5], color: RED },
            { type: 'line', from: [0, -3], to: [2.5, -3], color: RED },
            { type: 'angle', vertex: [0, -3], a: [2.5, -3], b: [0, 0.5] },
            { type: 'point', at: [0, 0.5], label: '12' },
            { type: 'point', at: [4, -3], label: '3' },
          ],
        },
        {
          say: r`Ikkinchi savol. Akvariumning uzunligi ellik, eni o'ttiz, balandligi qirq santimetr. Unga necha litr suv sig'adi — necha chelak suv olib kelish kerak? Buning uchun hajmni hisoblashni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Akvarium: 50 sm × 30 sm × 40 sm' },
            { type: 'write', text: "Necha litr suv sig'adi?", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. angles (define) */
    {
      materialLatex: r`Burchaklar \textbf{gradus}da o'lchanadi: $1^\circ$ — yoyiq burchakning $\frac{1}{180}$ qismi.
\begin{definition}
\begin{itemize}
\item \textbf{Yoyiq burchak} — tomonlari bitta to'g'ri chiziq hosil qiladigan burchak: $180^\circ$.
\item \textbf{To'g'ri burchak} — yoyiq burchakning yarmi: $90^\circ$.
\item \textbf{O'tkir burchak} — $90^\circ$ dan kichik burchak.
\item \textbf{O'tmas burchak} — $90^\circ$ dan katta, lekin $180^\circ$ dan kichik burchak.
\end{itemize}
\end{definition}
Masalan, $40^\circ$ — o'tkir, $90^\circ$ — to'g'ri, $120^\circ$ — o'tmas, $180^\circ$ — yoyiq burchak.`,
      steps: [
        {
          say: r`Burchaklar gradusda o'lchanadi. Agar ikki nur bir to'g'ri chiziq hosil qilsa, bu yoyiq burchak — yuz sakson gradus. Uning yarmi — to'g'ri burchak, to'qson gradus. Daftaringizning burchagi aynan to'g'ri burchak!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Yoyiq burchak: $180^\circ$`, color: BLUE },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`To'g'ri burchak: $90^\circ$`, color: BLUE },
            { type: 'line', from: [-2, -6], to: [4, -6] },
            { type: 'line', from: [-2, -6], to: [-2, -2] },
            { type: 'angle', vertex: [-2, -6], a: [4, -6], b: [-2, -2] },
          ],
        },
        {
          say: r`To'qson gradusdan kichik burchak — o'tkir, xuddi qalam uchidek. To'qsondan katta, lekin yuz saksondan kichik burchak — o'tmas. Qarang: chapdagi burchak o'tkir, o'ngdagisi o'tmas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Chapda o'tkir: $< 90^\circ$` },
            { type: 'write', text: r`O'ngda o'tmas: $90^\circ$ dan katta, $180^\circ$ dan kichik` },
            { type: 'line', from: [-7, -4], to: [-2, -4] },
            { type: 'line', from: [-7, -4], to: [-3, -1] },
            { type: 'angle', vertex: [-7, -4], a: [-2, -4], b: [-3, -1] },
            { type: 'line', from: [3, -4], to: [7, -4] },
            { type: 'line', from: [3, -4], to: [0, -1] },
            { type: 'angle', vertex: [3, -4], a: [7, -4], b: [0, -1] },
          ],
        },
        {
          say: r`Endi sizga savol. Bir yuz o'n gradusli burchak qaysi turga kiradi? Uni to'qson va yuz sakson bilan solishtiring.`,
          board: [{ type: 'write', text: r`$110^\circ$ — qanday burchak?`, color: RED }],
          check: {
            question: r`$110^\circ$ li burchak qanday burchak?`,
            choices: ["O'tmas", "O'tkir", "To'g'ri", 'Yoyiq'],
            answerIndex: 0,
            explanation: r`$90^\circ < 110^\circ < 180^\circ$, demak burchak o'tmas.`,
          },
        },
      ],
    },
    /* 4. protractor (method) */
    {
      materialLatex: r`\begin{rule}[transportir bilan o'lchash]
\begin{enumerate}
\item Transportir markazini burchak \textbf{uchiga} qo'yamiz.
\item Nol chizig'ini burchakning bir tomoni bo'ylab yo'naltiramiz.
\item Ikkinchi tomon kesib o'tgan belgini \textbf{nol turgan shkaladan} o'qiymiz.
\end{enumerate}
\end{rule}
Transportirda ikki shkala bor (ichki va tashqi). Agar tomon nol chizig'iga to'g'ri kelmasa, ikkala tomon belgilari ayiriladi: tomonlar $30^\circ$ va $115^\circ$ dan o'tsa, burchak $115^\circ - 30^\circ = 85^\circ$.
\begin{property}
$\angle AOB$ ichidan $OC$ nur o'tsa: $\angle AOB = \angle AOC + \angle COB$. Burchakni teng ikkiga bo'luvchi nur \textbf{bissektrisa} deyiladi.
\end{property}
\begin{remark}
Soat siferblati $360^\circ$, unda $12$ ta oraliq: har bir soat oralig'i $360^\circ : 12 = 30^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Endi transportir bilan o'lchash tartibi. Birinchi: transportir markazini burchak uchiga qo'yamiz. Ikkinchi: nol chizig'ini bir tomon bo'ylab yo'naltiramiz. Uchinchi: ikkinchi tomon qaysi belgidan o'tganini, nol turgan shkaladan o'qiymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Transportir bilan o‘lchash', color: BLUE },
            { type: 'write', text: '1) Markaz — burchak uchiga' },
            { type: 'write', text: "2) Nol chizig'i — bir tomon bo'ylab" },
            { type: 'write', text: '3) Nol turgan shkaladan o‘qiymiz' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ba'zan tomon nolga to'g'ri kelmaydi. Qarang: bir tomon o'ttiz gradus belgisidan, ikkinchisi bir yuz o'n besh gradus belgisidan o'tgan. Unda ayiramiz: bir yuz o'n beshdan o'ttiz — sakson besh gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [0, -3], to: [5.2, 0], color: BLUE },
            { type: 'line', from: [0, -3], to: [-2.54, 2.44], color: BLUE },
            { type: 'angle', vertex: [0, -3], a: [5.2, 0], b: [-2.54, 2.44] },
            { type: 'point', at: [5.2, 0], label: '30°' },
            { type: 'point', at: [-2.54, 2.44], label: '115°' },
            { type: 'write', text: r`$115^\circ - 30^\circ = 85^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Yana ikki foydali qoida. Burchak ichidan nur o'tsa, ikki kichik burchak qo'shilib, katta burchakni beradi. Soatda esa o'n ikki oraliq bor, har biri o'ttiz gradus. Qani, soat ikkida millar orasidagi burchakni toping!`,
          board: [
            { type: 'write', text: r`$\angle AOB = \angle AOC + \angle COB$`, color: RED },
            { type: 'write', text: r`Soat: $360^\circ : 12 = 30^\circ$ har oraliq` },
            { type: 'underline', color: BLUE },
          ],
          check: {
            question: r`Soat $2{:}00$ da millar orasidagi burchak necha gradus?`,
            choices: [r`$60^\circ$`, r`$30^\circ$`, r`$120^\circ$`, r`$20^\circ$`],
            answerIndex: 0,
            explanation: r`Millar orasida $2$ ta oraliq: $2\cdot 30^\circ = 60^\circ$.`,
          },
        },
      ],
    },
    /* 5. discover volume */
    {
      materialLatex: r`Figuraning \textbf{hajmi} — uning ichiga nechta \textbf{birlik kub} (qirrasi $1$ sm bo'lgan kubik) sig'ishini ko'rsatadi.

Uzunligi $3$ sm, eni $2$ sm, balandligi $4$ sm bo'lgan qutini kubiklar bilan to'ldiramiz:
\begin{itemize}
\item pastki qatlamga $3\cdot 2 = 6$ ta kubik sig'adi;
\item bunday qatlamlar $4$ ta;
\item jami $6\cdot 4 = 24$ ta kubik: $V = 3\cdot 2\cdot 4 = 24\ \text{sm}^3$.
\end{itemize}`,
      steps: [
        {
          say: r`Endi ikkinchi qismga o'tamiz — hajm. Hajm — qutiga nechta kichik kubik sig'ishi. Doskadagi qutining uzunligi uch, eni ikki, balandligi to'rt kubik. Ichiga nechta kubik sig'adi deb o'ylaysiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qutiga nechta kubik sig‘adi?', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [3, -6],
                [3, 2],
                [-3, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, 2],
                [3, 2],
                [5, 4],
                [-1, 4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -6],
                [5, -4],
                [5, 4],
                [3, 2],
              ],
            },
            { type: 'line', from: [-1, -6], to: [-1, 2] },
            { type: 'line', from: [1, -6], to: [1, 2] },
            { type: 'line', from: [-3, -4], to: [3, -4] },
            { type: 'line', from: [-3, -2], to: [3, -2] },
            { type: 'line', from: [-3, 0], to: [3, 0] },
            { type: 'line', from: [-2, 3], to: [4, 3] },
          ],
        },
        {
          say: r`Keling, qatlamlab sanaymiz. Pastki qatlamda uzunlik bo'ylab uchta, eni bo'ylab ikkita kubik — uch karra ikki, oltita kubik. Bunday qatlamlar to'rtta, demak jami olti karra to'rt — yigirma to'rtta kubik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1 qatlam: $3\cdot 2 = 6$ kubik` },
            { type: 'write', text: r`4 qatlam: $6\cdot 4 = 24$ kubik` },
            { type: 'write', text: r`$V = 3\cdot 2\cdot 4 = 24\ \text{sm}^3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qarang, sanash shart emas ekan: uchta o'lchamni ko'paytirsak bo'ldi! Birinchi ko'paytma — asos yuzi, ya'ni bir qatlamdagi kubiklar soni. Uni balandlikka ko'paytirsak, hajm chiqadi.`,
          board: [
            { type: 'write', text: 'Uzunlik × en × balandlik', color: RED },
            { type: 'write', text: r`$= $ asos yuzi $\times$ balandlik` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 6. volume (define) */
    {
      materialLatex: r`\begin{rule}[hajm formulasi]
Uzunligi $a$, eni $b$, balandligi $c$ bo'lgan to'g'ri burchakli parallelepipedning hajmi
\[ V = a\cdot b\cdot c = S\cdot c, \quad S = a\cdot b \ \text{— asos yuzi}. \]
Kubning barcha qirralari teng: $V = a\cdot a\cdot a = a^3$.
\end{rule}
Hajm \textbf{kub birliklarda} o'lchanadi: $\text{sm}^3$, $\text{dm}^3$, $\text{m}^3$.
\begin{property}
\[ 1\ \text{dm}^3 = 10\cdot 10\cdot 10\ \text{sm}^3 = 1000\ \text{sm}^3 = 1\ \text{litr}, \qquad 1\ \text{m}^3 = 1000\ \text{dm}^3. \]
\end{property}
\begin{example}
$5\times 4\times 3$ sm qutining hajmi $5\cdot 4\cdot 3 = 60\ \text{sm}^3$. Qirrasi $3$ sm bo'lgan kubning hajmi $3^3 = 27\ \text{sm}^3$.
\end{example}`,
      steps: [
        {
          say: r`Endi formulani yozamiz. To'g'ri burchakli parallelepiped — bu quti yoki g'isht shakli. Uning hajmi uzunlik, en va balandlik ko'paytmasiga teng. Kubda esa barcha qirralar teng, shuning uchun a ni uch marta ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Hajm formulasi', color: BLUE },
            { type: 'formula', latex: r`V = a\cdot b\cdot c` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Kub: $V = a^3$` },
            {
              type: 'write',
              text: r`$5\cdot 4\cdot 3 = 60\ \text{sm}^3$; $\ 3^3 = 27\ \text{sm}^3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Hajm kub birliklarda o'lchanadi. Bir detsimetr o'n santimetr, shuning uchun bir kub detsimetrga o'n karra o'n karra o'n, ya'ni ming kub santimetr sig'adi. Eng qizig'i: bir kub detsimetr — aynan bir litr!`,
          board: [
            { type: 'write', text: r`$1\ \text{dm}^3 = 10\cdot 10\cdot 10 = 1000\ \text{sm}^3$` },
            { type: 'write', text: r`$1\ \text{dm}^3 = 1$ litr`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$1\ \text{m}^3 = 1000\ \text{dm}^3$` },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Qirrasi to'rt santimetr bo'lgan kubning hajmi qancha? To'rtni uch marta ko'paytirishni unutmang.`,
          board: [{ type: 'write', text: r`Kub, $a = 4$ sm. $V = \ ?$`, color: RED }],
          check: {
            question: r`Qirrasi $4$ sm bo'lgan kubning hajmini toping.`,
            choices: [
              r`$64\ \text{sm}^3$`,
              r`$12\ \text{sm}^3$`,
              r`$16\ \text{sm}^3$`,
              r`$48\ \text{sm}^3$`,
            ],
            answerIndex: 0,
            explanation: r`$V = 4\cdot 4\cdot 4 = 64\ \text{sm}^3$. $12$ — qirralarni qo'shish, $16$ — bitta yoq yuzi.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[soat]
Soat $4{:}00$ da millar orasidagi burchakni toping.
\end{example}
\begin{solution}
Millar orasida $4$ ta oraliq: $4\cdot 30^\circ = 120^\circ$ — o'tmas burchak.
\end{solution}
\begin{example}
$\angle AOB = 130^\circ$, uning ichidan $OC$ nur o'tgan va $\angle AOC = 45^\circ$. $\angle COB$ ni toping.
\end{example}
\begin{solution}
$\angle AOC + \angle COB = \angle AOB$, demak $\angle COB = 130^\circ - 45^\circ = 85^\circ$.
\end{solution}
\begin{example}[akvarium]
Akvarium o'lchamlari $50$ sm, $30$ sm, $40$ sm. Necha litr suv sig'adi?
\end{example}
\begin{solution}
$V = 50\cdot 30\cdot 40 = 60\,000\ \text{sm}^3$. $1$ litr $= 1000\ \text{sm}^3$, demak $60\,000 : 1000 = 60$ litr.
\end{solution}
\begin{example}
Quti hajmi $120\ \text{sm}^3$, uzunligi $6$ sm, eni $4$ sm. Balandligini toping.
\end{example}
\begin{solution}
Asos yuzi $6\cdot 4 = 24\ \text{sm}^2$; $\ c = V : S = 120 : 24 = 5$ sm.
\end{solution}
\begin{example}[imtihon darajasi]
Hovuzning uzunligi $2$ m, eni $1{,}5$ m, chuqurligi $80$ sm. Unga necha litr suv sig'adi?
\end{example}
\begin{solution}
Hammasini detsimetrga o'tkazamiz: $2$ m $= 20$ dm, $1{,}5$ m $= 15$ dm, $80$ sm $= 8$ dm. $V = 20\cdot 15\cdot 8 = 2400\ \text{dm}^3 = 2400$ litr.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: soat to'rtda millar orasidagi burchak. To'rtta oraliq, har biri o'ttiz gradus — bir yuz yigirma gradus. Bu o'tmas burchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Soat 4:00', color: BLUE },
            { type: 'circle', center: [0, -3], r: 4 },
            { type: 'line', from: [0, -3], to: [0, 0.5], color: RED },
            { type: 'line', from: [0, -3], to: [2.17, -4.25], color: RED },
            { type: 'angle', vertex: [0, -3], a: [2.17, -4.25], b: [0, 0.5] },
            { type: 'write', text: r`$4\cdot 30^\circ = 120^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: AOB burchagi bir yuz o'ttiz gradus, ichidan OC nur o'tgan, AOC esa qirq besh gradus. Katta burchak ikki kichigining yig'indisi, demak COB ni topish uchun ayiramiz: sakson besh gradus.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`2) $\angle AOB = 130^\circ$, $\angle AOC = 45^\circ$`,
              color: BLUE,
            },
            { type: 'line', from: [-1, -5], to: [6, -5] },
            { type: 'line', from: [-1, -5], to: [3.95, -0.05] },
            { type: 'line', from: [-1, -5], to: [-5.5, 0.36] },
            { type: 'point', at: [6, -5], label: 'A' },
            { type: 'point', at: [3.95, -0.05], label: 'C' },
            { type: 'point', at: [-5.5, 0.36], label: 'B' },
            { type: 'point', at: [-1, -5], label: 'O' },
            {
              type: 'write',
              text: r`$\angle COB = 130^\circ - 45^\circ = 85^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — akvarium. Uchta o'lchamni ko'paytiramiz: oltmish ming kub santimetr. Bir litrda ming kub santimetr, demak mingga bo'lamiz — oltmish litr suv sig'adi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Akvarium 50 × 30 × 40 sm', color: BLUE },
            { type: 'write', text: r`$V = 50\cdot 30\cdot 40 = 60\,000\ \text{sm}^3$` },
            { type: 'write', text: r`$60\,000 : 1000 = 60$ litr`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — teskari masala. Hajm bir yuz yigirma, uzunlik olti, en to'rt santimetr. Avval asos yuzini topamiz: yigirma to'rt. Hajmni asos yuziga bo'lsak, balandlik besh santimetr.`,
          board: [
            { type: 'write', text: r`4) $V = 120\ \text{sm}^3$, $a = 6$, $b = 4$`, color: BLUE },
            { type: 'write', text: r`$S = 6\cdot 4 = 24\ \text{sm}^2$` },
            { type: 'write', text: r`$c = 120 : 24 = 5$ sm`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Hovuz o'lchamlari har xil birlikda: metr va santimetr. Avval hammasini detsimetrga o'tkazamiz, chunki kub detsimetr — bu litr. Yigirma karra o'n besh karra sakkiz — ikki ming to'rt yuz litr!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) Hovuz: $2$ m, $1{,}5$ m, $80$ sm`, color: BLUE },
            { type: 'write', text: '20 dm, 15 dm, 8 dm' },
            { type: 'write', text: r`$V = 20\cdot 15\cdot 8 = 2400\ \text{dm}^3$` },
            { type: 'write', text: r`$= 2400$ litr`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`O'lchamlari $2$ dm, $5$ dm va $30$ sm bo'lgan idishga necha litr suv sig'adi?`,
            choices: ['$30$ litr', '$300$ litr', '$3$ litr', '$37$ litr'],
            answerIndex: 0,
            explanation: r`$30$ sm $= 3$ dm; $\ V = 2\cdot 5\cdot 3 = 30\ \text{dm}^3 = 30$ litr.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Transportirning boshqa shkalasini o'qish: o'tkir burchakni $150^\circ$ deb yozish. Avval ko'z bilan baholang: burchak o'tkir bo'lsa, javob $90^\circ$ dan kichik bo'lishi kerak ($30^\circ$).
\end{remark}
\begin{remark}[2-xato]
Hajmni topishda o'lchamlarni qo'shish: $5 + 4 + 3 = 12$ \emph{noto'g'ri}. Hajm — ko'paytma: $5\cdot 4\cdot 3 = 60\ \text{sm}^3$.
\end{remark}
\begin{remark}[3-xato]
$1\ \text{dm}^3 = 100\ \text{sm}^3$ \emph{noto'g'ri}. Uchta o'lchamning har biri $10$ marta: $10\cdot 10\cdot 10 = 1000\ \text{sm}^3$.
\end{remark}
\begin{remark}[4-xato]
Turli birliklarni aralashtirish: $2\ \text{m}\cdot 3\ \text{m}\cdot 50\ \text{sm} = 300$ \emph{noto'g'ri}. Avval bir birlikka: $2\cdot 3\cdot 0{,}5 = 3\ \text{m}^3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: transportirda noto'g'ri shkalani o'qish. Burchak aniq o'tkir, lekin o'quvchi bir yuz ellik gradus deb yozadi. Har doim avval ko'z bilan baholang: o'tkir burchak to'qsondan kichik bo'ladi!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -4], to: [3, -4] },
            { type: 'line', from: [-5, -4], to: [1.06, -0.5] },
            { type: 'angle', vertex: [-5, -4], a: [3, -4], b: [1.06, -0.5] },
            { type: 'write', text: r`$150^\circ$ ✗ $\quad 30^\circ$ ✓`, color: RED },
            { type: 'write', text: "Avval ko'z bilan baholang: o'tkirmi, o'tmasmi?" },
          ],
        },
        {
          say: r`Ikkinchi xato: hajmni topishda o'lchamlarni qo'shish. Beshga to'rtni va uchni qo'shib, o'n ikki deyishadi — bu hajm emas! Uchinchi xato: bir kub detsimetrni yuz kub santimetr deb o'ylash. Uchta o'lcham, har biri o'n marta — ming.`,
          board: [
            { type: 'write', text: r`$V = 5 + 4 + 3 = 12$ ✗`, color: RED },
            { type: 'write', text: r`$V = 5\cdot 4\cdot 3 = 60\ \text{sm}^3$ ✓`, color: GREEN },
            { type: 'write', text: r`$1\ \text{dm}^3 = 100\ \text{sm}^3$ ✗`, color: RED },
            { type: 'write', text: r`$1\ \text{dm}^3 = 1000\ \text{sm}^3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchi xato: metr va santimetrni aralashtirib ko'paytirish. Har doim avval barcha o'lchamlarni bir xil birlikka keltiring. Qani, o'zingiz tekshiring!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2$ m $\cdot 3$ m $\cdot 50$ sm $= 300$ ✗`, color: RED },
            { type: 'write', text: 'Avval bir xil birlikka!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Xonaning o'lchamlari $2$ m, $3$ m va $50$ sm. Uning hajmi qancha?`,
            choices: [
              r`$3\ \text{m}^3$`,
              r`$300\ \text{m}^3$`,
              r`$55\ \text{m}^3$`,
              r`$30\ \text{m}^3$`,
            ],
            answerIndex: 0,
            explanation: r`$50$ sm $= 0{,}5$ m; $\ V = 2\cdot 3\cdot 0{,}5 = 3\ \text{m}^3$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Burchak gradusda o'lchanadi: to'g'ri — $90^\circ$, yoyiq — $180^\circ$; o'tkir $< 90^\circ$, o'tmas — $90^\circ$ dan $180^\circ$ gacha.
\item Transportir markazi — burchak uchida, nol turgan shkaladan o'qiymiz; $\angle AOB = \angle AOC + \angle COB$.
\item Hajm: $V = a\cdot b\cdot c$, kub uchun $V = a^3$.
\item $1\ \text{dm}^3 = 1000\ \text{sm}^3 = 1$ litr; hisoblashdan oldin birliklarni tenglashtiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} uchburchak burchaklari yig'indisi, aylana va doira, prizma va silindr hajmi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Burchaklar gradusda o'lchanadi: to'g'ri burchak to'qson, yoyiq burchak yuz sakson gradus. Transportir markazini burchak uchiga qo'yib, nol turgan shkaladan o'qiymiz. Quti hajmi esa uchta o'lchamning ko'paytmasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`To'g'ri: $90^\circ$, yoyiq: $180^\circ$` },
            { type: 'write', text: r`$\angle AOB = \angle AOC + \angle COB$` },
            { type: 'formula', latex: r`V = a\cdot b\cdot c, \qquad V_{\text{kub}} = a^3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun soat millari orasidagi burchakni va akvariumga necha litr suv sig'ishini hisobladik. Esda tuting: bir kub detsimetr — bir litr. Keyingi darslarda uchburchak burchaklari va boshqa figuralar hajmini o'rganamiz. Barakalla!`,
          board: [
            { type: 'write', text: r`$1\ \text{dm}^3 = 1000\ \text{sm}^3 = 1$ litr`, color: GREEN },
            { type: 'write', text: 'Keyin: uchburchak burchaklari, silindr hajmi' },
          ],
        },
      ],
    },
  ],
};
