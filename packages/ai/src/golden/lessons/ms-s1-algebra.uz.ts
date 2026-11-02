import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Milliy sertifikat, 1-bosqich. Tenglamalar va geometriya asoslari: chiziqli tenglama, burchaklar, yuz va hajm, aylana, koordinatalar, masshtab — oltin dars (imtihonga tayyorlov). */
export const lesson: GoldenLesson = {
  topicId: 'ms-s1-algebra',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Tenglamalar va geometriya asoslari (Milliy sertifikat)',
    objectives: [
      'Qavsli va kasrli chiziqli tenglamalarni yechib, ildizni o‘rniga qo‘yib tekshira oladi',
      "Qo'shni va vertikal burchaklar, soat strelkalari orasidagi burchak masalalarini yecha oladi",
      "To'g'ri to'rtburchak, parallelepiped va doira uchun perimetr, yuz, hajm formulalarini qo'llay oladi",
      'Koordinata tekisligi va masshtab masalalarida birliklarni to‘g‘ri o‘tkaza oladi',
      'Imtihonning 1–12-topshiriqlaridagi ishora, birlik va radius/diametr tuzoqlaridan qochadi',
    ],
    prerequisites: [
      'Kasrlar ustida amallar',
      'Musbat va manfiy sonlar',
      "Uzunlik, yuz va hajm o'lchov birliklari",
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Bu blok imtihonda',
        goal: 'Tenglama va boshlang‘ich geometriya topshiriqlarining imtihondagi o‘rnini ko‘rsatish',
        keyPoints: [
          '1–12-topshiriqlar: 5–7-sinf, har biri 1 ball',
          'Tenglama, burchak, yuz/hajm, aylana, koordinata, masshtab',
          'Geometriyada doim chizma va birliklar',
        ],
        exampleIdeas: ['2x + 5 = 17 → x = 6'],
      },
      {
        id: 'equations',
        kind: 'method',
        title: 'Chiziqli tenglamalar',
        goal: 'Qavsli, kasrli va matnli chiziqli tenglamalarni yechish algoritmi',
        keyPoints: [
          'Qavslarni ochish → hadlarni ishorasini almashtirib o‘tkazish → koeffitsientga bo‘lish',
          'Kasrli tenglamada maxrajlarning EKUKiga ko‘paytirish',
          'Matnli masala: noma’lumni belgilash, tenglama tuzish, tekshirish',
        ],
        exampleIdeas: [
          '3(x − 2) + 5 = 2x + 7 → x = 8',
          'x/3 + x/4 = 7 → x = 12',
          'Aka-uka yoshi: 3x + 5 = 2(x + 5)',
        ],
      },
      {
        id: 'angles',
        kind: 'method',
        title: 'Burchaklar',
        goal: "Qo'shni, vertikal burchaklar va soat burchaklarini hisoblash",
        keyPoints: [
          "Qo'shni burchaklar yig'indisi 180°, vertikal burchaklar teng",
          'Burchakni noma’lum qilib tenglama tuzish',
          'Soat: bir bo‘linma 30°, minut strelkasi 6°/min, soat strelkasi 0,5°/min',
        ],
        exampleIdeas: ['x + (x + 40°) = 180° → 70°, 110°', 'Soat 4:00 → 120°'],
      },
      {
        id: 'area-volume',
        kind: 'method',
        title: 'Perimetr, yuz va hajm',
        goal: "To'g'ri to'rtburchak va parallelepiped formulalarini qo'llash",
        keyPoints: [
          'P = 2(a + b), S = ab',
          'V = abc, to‘la sirt S = 2(ab + bc + ac)',
          'Qirra k marta ortsa: yuz k² marta, hajm k³ marta ortadi',
        ],
        exampleIdeas: ['8 × 5: P = 26, S = 40', '3 × 4 × 5: V = 60, S = 94'],
      },
      {
        id: 'circle',
        kind: 'method',
        title: 'Aylana va doira',
        goal: 'Aylana uzunligi va doira yuzini hisoblash',
        keyPoints: ['d = 2r, C = 2πr = πd', 'S = πr²', 'Radius k marta ortsa, yuz k² marta ortadi'],
        exampleIdeas: ['r = 5: C = 10π, S = 25π', 'C = 12π → S = 36π'],
      },
      {
        id: 'coords',
        kind: 'method',
        title: 'Koordinata tekisligi va masshtab',
        goal: 'Nuqtalar, choraklar, simmetriya va masshtab masalalari',
        keyPoints: [
          'Choraklar ishorasi: I (+; +), II (−; +), III (−; −), IV (+; −)',
          'Simmetriya: Ox ga (x; −y), Oy ga (−x; y), O ga (−x; −y)',
          'Masshtab 1 : n — 1 sm xaritada n sm joyda',
        ],
        exampleIdeas: ['A(−3; 2), B(4; 2): AB = 7', '1 : 50 000, 6 sm → 3 km'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihon misollari: oddiydan eng qiyingacha',
        goal: 'Blokning asosiy topshiriq turlarini to‘liq yechish',
        keyPoints: [
          'Proporsiya ko‘rinishidagi tenglama',
          'Koordinata tekisligidagi to‘g‘ri to‘rtburchak',
          'Akvarium hajmi va litrlar',
          'Kvadrat ichidagi doira — bo‘yalgan yuz',
          'Soat 3:30 dagi burchak',
        ],
        exampleIdeas: [
          '(x − 1)/4 = (x + 2)/6 → x = 7',
          'A(−3; −2), C(3; 2): P = 20, S = 24',
          '50 × 30 × 40 sm = 60 l',
          '64 − 16π ≈ 13,76',
          '3:30 → 75°',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik tuzoqlar',
        goal: "Ishora, birlik va radius/diametr xatolarini ko'rib chiqish",
        keyPoints: [
          'Hadni o‘tkazganda ishorani almashtirmaslik',
          '1 m² = 100 sm² deb olish',
          'Diametrni radius o‘rniga qo‘yish',
        ],
        exampleIdeas: ['5x − 3 = 2x + 9 → x = 4', '2,5 m² = 25 000 sm²', 'd = 10 → S = 25π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi qadamlar',
        goal: 'Asosiy formulalar va mashq rejasini jamlash',
        keyPoints: [
          "Chiziqli tenglamada qavslarni ochamiz, hadlarni ishorasini almashtirib o'tkazamiz, koeffitsientga bo'lamiz va ildizni albatta o'rniga qo'yib tekshiramiz.",
          "Burchak masalalarida qo'shni burchaklar yig'indisi 180° va vertikal burchaklar tengligidan tenglama tuzamiz, soatda bir bo'linma 30° ga teng.",
          'Yuz va hajmda formulani birliklar bilan birga yozamiz: S = ab, V = abc, C = 2πr, S = πr², 1 m² = 10 000 sm², 1 l = 1000 sm³.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Milliy sertifikatning 1–12-topshiriqlari 5–7-sinf materialidan tuziladi. Ular orasida har doim bir nechta "tenglama va geometriya asoslari" topshiriqlari bo'ladi:
\begin{itemize}
\item chiziqli tenglama yoki tenglama tuzib yechiladigan matnli masala;
\item burchaklar (qo'shni, vertikal, soat strelkalari);
\item perimetr, yuz va hajm, aylana uzunligi va doira yuzi;
\item koordinata tekisligi va masshtab.
\end{itemize}
Har biri 1 ball. Geometrik masalada \textbf{doim chizma chizing} va javobni \textbf{birliklari} bilan yozing.`,
      steps: [
        {
          say: r`Assalomu alaykum! Bugun Milliy sertifikatning birinchi o'n ikkita topshirig'idagi ikkinchi katta guruhni — tenglamalar va boshlang'ich geometriyani takrorlaymiz. Bu topshiriqlar har biri bir ball, lekin ular tez va ishonchli yechilishi kerak.`,
          board: [
            { type: 'write', text: '1–12-topshiriqlar: 5–7-sinf, har biri 1 ball', color: BLUE },
            { type: 'write', text: 'Tenglama, burchak, yuz va hajm' },
            { type: 'write', text: 'Aylana, koordinatalar, masshtab' },
          ],
        },
        {
          say: r`Ikki oltin qoida. Birinchisi: geometrik masalada doim, hatto oddiy bo'lsa ham, qoralamaga chizma chizing. Ikkinchisi: birliklarga qarang — santimetr, metr, litr. Imtihonda ko'p ball aynan birliklarda yo'qotiladi.`,
          board: [
            { type: 'write', text: '1) Doim chizma chizing', color: RED },
            { type: 'write', text: '2) Birliklarni tekshiring: sm, m, l', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Qizib olamiz. Ikki iks qo'shuv besh o'n yettiga teng. Iks nechaga teng? Beshni o'ng tomonga o'tkazing va ikkiga bo'ling.`,
          board: [{ type: 'write', text: r`$2x + 5 = 17$, $\ x = \ ?$`, color: BLUE }],
          check: {
            question: r`$2x + 5 = 17$ tenglamaning ildizi qaysi?`,
            choices: ['$6$', '$11$', '$7$', '$12$'],
            answerIndex: 0,
            explanation: r`$2x = 17 - 5 = 12$, $x = 6$.`,
          },
        },
      ],
    },
    /* 2. equations */
    {
      materialLatex: r`\begin{rule}[chiziqli tenglamani yechish]
\begin{enumerate}
\item Kasrlar bo'lsa, ikkala tomonni maxrajlarning EKUKiga ko'paytiramiz.
\item Qavslarni ochamiz.
\item Noma'lumli hadlarni bir tomonga, sonlarni ikkinchi tomonga \textbf{ishorasini almashtirib} o'tkazamiz.
\item O'xshash hadlarni ixchamlaymiz va noma'lum oldidagi koeffitsientga bo'lamiz.
\item Ildizni dastlabki tenglamaga qo'yib tekshiramiz.
\end{enumerate}
\end{rule}
\begin{example}
$3(x - 2) + 5 = 2x + 7$: $3x - 6 + 5 = 2x + 7$, $3x - 2x = 7 + 1$, $x = 8$. Tekshirish: $3 \cdot 6 + 5 = 23 = 2 \cdot 8 + 7$.
\end{example}
\begin{example}
$\frac{x}{3} + \frac{x}{4} = 7$: $12$ ga ko'paytiramiz, $4x + 3x = 84$, $x = 12$.
\end{example}
\begin{example}
Akasi ukasidan $3$ marta katta. $5$ yildan keyin u ukasidan $2$ marta katta bo'ladi. Ukasi necha yoshda?
\end{example}
\begin{solution}
Ukasi $x$ yosh, akasi $3x$ yosh. $5$ yildan keyin: $3x + 5 = 2(x + 5)$, $3x + 5 = 2x + 10$, $x = 5$. Tekshirish: $15$ va $5$; $5$ yildan keyin $20 = 2 \cdot 10$.
\end{solution}`,
      steps: [
        {
          say: r`Chiziqli tenglama algoritmi oddiy: qavslarni ochamiz, iksli hadlarni bir tomonga, sonlarni ikkinchi tomonga o'tkazamiz — o'tkazganda ishora almashadi. Keyin koeffitsientga bo'lamiz. Qarang, har bir qadam alohida qatorda.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3(x - 2) + 5 = 2x + 7$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 + 5 = 2x + 7$` },
            { type: 'write', text: r`$3x - 2x = 7 + 1$` },
            { type: 'write', text: r`$x = 8$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $3 \cdot 6 + 5 = 23 = 2 \cdot 8 + 7$ ✓` },
          ],
        },
        {
          say: r`Tenglamada kasrlar bo'lsa, ular bilan qiynalmang: ikkala tomonni maxrajlarning EKUKiga ko'paytiring. Uch va to'rt uchun bu o'n ikki. Kasrlar yo'qoladi va oddiy tenglama qoladi. Endi o'zingiz sinab ko'ring.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{x}{3} + \frac{x}{4} = 7 \quad | \cdot 12$`,
              color: BLUE,
            },
            { type: 'write', text: r`$4x + 3x = 84$` },
            { type: 'write', text: r`$7x = 84$, $\ x = 12$`, color: GREEN },
          ],
          check: {
            question: r`$\frac{2x - 1}{5} = 3$ tenglamaning ildizi qaysi?`,
            choices: ['$8$', '$7$', '$3$', '$9$'],
            answerIndex: 0,
            explanation: r`$2x - 1 = 15$, $2x = 16$, $x = 8$.`,
          },
        },
        {
          say: r`Matnli masalada eng muhimi — noma'lumni to'g'ri tanlash. Ukasining yoshini iks deb olamiz, akasi uch iks. Besh yildan keyin ikkalasiga ham besh qo'shiladi — buni ko'pincha unutishadi. Tenglamani tuzing va ukaning yoshini toping.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Uka: $x$, aka: $3x$`, color: BLUE },
            { type: 'write', text: r`5 yildan keyin: $x + 5$ va $3x + 5$` },
            { type: 'write', text: r`$3x + 5 = 2(x + 5)$` },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Ukasi hozir necha yoshda?',
            choices: ['5', '10', '15', '3'],
            answerIndex: 0,
            explanation: r`$3x + 5 = 2x + 10$, $x = 5$. Tekshirish: aka $15$; $5$ yildan keyin $20 = 2 \cdot 10$.`,
          },
        },
      ],
    },
    /* 3. angles */
    {
      materialLatex: r`\begin{property}
\begin{itemize}
\item \textbf{Qo'shni burchaklar} (bitta tomoni umumiy, qolgan tomonlari bitta to'g'ri chiziq hosil qiladi) yig'indisi $180^\circ$.
\item \textbf{Vertikal burchaklar} (ikki to'g'ri chiziq kesishganda qarama-qarshi yotgan burchaklar) teng.
\end{itemize}
\end{property}
\begin{example}
Qo'shni burchaklardan biri ikkinchisidan $40^\circ$ katta. Ularni toping.
\end{example}
\begin{solution}
$x + (x + 40^\circ) = 180^\circ$, $2x = 140^\circ$, $x = 70^\circ$; burchaklar $70^\circ$ va $110^\circ$.
\end{solution}
\begin{rule}[soat strelkalari]
Siferblat $12$ bo'linmaga bo'lingan: bir bo'linma $360^\circ : 12 = 30^\circ$. Minut strelkasi bir minutda $6^\circ$, soat strelkasi esa $30^\circ : 60 = 0{,}5^\circ$ buriladi.
\end{rule}
\begin{example}
Soat $4{:}00$ da strelkalar orasidagi burchak $4 \cdot 30^\circ = 120^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Burchaklardan ikkita asosiy fakt. Ikki to'g'ri chiziq kesishganda to'rtta burchak hosil bo'ladi. Yonma-yon turganlari qo'shni burchaklar, ularning yig'indisi 180 gradus. Qarama-qarshi turganlari vertikal burchaklar — ular teng.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -2], to: [6, 2] },
            { type: 'line', from: [-3, 4], to: [3, -4] },
            { type: 'angle', vertex: [0, 0], a: [6, 2], b: [-3, 4] },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`Qo'shni: $\alpha + \beta = 180^\circ$`, color: BLUE },
            { type: 'write', text: 'Vertikal burchaklar teng', color: BLUE },
          ],
        },
        {
          say: r`Imtihonda burchaklar odatda nisbat yoki ayirma bilan beriladi. Qo'shni burchaklardan biri ikkinchisidan 40 gradus katta. Kichigini iks deb olamiz, kattasi iks qo'shuv qirq. Yig'indi 180 — tenglama tayyor.`,
          board: [
            { type: 'line', from: [-6, -5], to: [6, -5] },
            { type: 'line', from: [0, -5], to: [-1.7, -0.3] },
            { type: 'angle', vertex: [0, -5], a: [6, -5], b: [-1.7, -0.3] },
            { type: 'write', text: r`$x + (x + 40^\circ) = 180^\circ$` },
            { type: 'write', text: r`$2x = 140^\circ$, $\ x = 70^\circ$` },
            { type: 'write', text: r`Javob: $70^\circ$ va $110^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Soat masalalari ham bu blokda tez-tez uchraydi. Siferblat o'n ikki bo'linma, demak bir bo'linma o'ttiz gradus. Soat to'rtda strelkalar orasida to'rtta bo'linma — 120 gradus. Soat beshda-chi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1 bo'linma $= 360^\circ : 12 = 30^\circ$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'circle', center: [0, -3], r: 4 },
            { type: 'line', from: [0, -3], to: [0, 0.5] },
            { type: 'line', from: [0, -3], to: [2.2, -4.3] },
            { type: 'write', text: r`$4{:}00$: $\ 4 \cdot 30^\circ = 120^\circ$`, color: GREEN },
          ],
          check: {
            question: 'Soat 5:00 da strelkalar orasidagi (kichik) burchak necha gradus?',
            choices: [r`$150^\circ$`, r`$120^\circ$`, r`$135^\circ$`, r`$165^\circ$`],
            answerIndex: 0,
            explanation: r`$5$ bo'linma: $5 \cdot 30^\circ = 150^\circ$.`,
          },
        },
      ],
    },
    /* 4. area-volume */
    {
      materialLatex: r`\begin{rule}
To'g'ri to'rtburchak ($a$, $b$ — tomonlar): $P = 2(a + b)$, $S = ab$. Kvadrat: $P = 4a$, $S = a^2$.
To'g'ri burchakli parallelepiped ($a$, $b$, $c$ — o'lchamlar):
\[ V = abc, \qquad S_{\text{to'la}} = 2(ab + bc + ac). \]
Kub: $V = a^3$, $S_{\text{to'la}} = 6a^2$.
\end{rule}
\begin{example}
$3 \times 4 \times 5$ parallelepiped: $V = 60$, $S_{\text{to'la}} = 2(12 + 20 + 15) = 94$.
\end{example}
\begin{remark}
Barcha chiziqli o'lchamlar $k$ marta oshsa, yuz $k^2$ marta, hajm $k^3$ marta oshadi. Masalan, kub qirrasi $2$ marta oshsa, hajmi $8$ marta oshadi.
\end{remark}`,
      steps: [
        {
          say: r`To'g'ri to'rtburchakdan boshlaymiz. Perimetr — barcha tomonlar yig'indisi, yuz — tomonlar ko'paytmasi. Tomonlari 8 va 5 bo'lsa, perimetr 26, yuz 40. Birliklarga qarang: perimetr santimetrda, yuz kvadrat santimetrda.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -1],
                [4, -1],
                [4, 4],
                [-4, 4],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$P = 2(a + b)$, $\quad S = ab$`, color: BLUE },
            { type: 'write', text: r`$8 \times 5$: $P = 26$ sm, $S = 40$ sm$^2$`, color: GREEN },
          ],
        },
        {
          say: r`Endi fazoviy shakl — to'g'ri burchakli parallelepiped, ya'ni quti. Hajm uchta o'lchamning ko'paytmasi. To'la sirt — oltita yoqning yuzlari yig'indisi, ular juft-juft teng. Uch, to'rt, besh uchun hajm 60, to'la sirt 94.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [1, -4],
                [1, 0],
                [-5, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-5, 0],
                [1, 0],
                [3, 2],
                [-3, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -4],
                [3, -2],
                [3, 2],
                [1, 0],
              ],
            },
            { type: 'write', text: r`$V = abc = 3 \cdot 4 \cdot 5 = 60$`, color: GREEN },
            { type: 'write', text: r`$S = 2(12 + 20 + 15) = 94$`, color: GREEN },
          ],
        },
        {
          say: r`Imtihonning sevimli savoli: o'lcham bir necha marta oshsa, yuz va hajm qanday o'zgaradi? Kub qirrasi ikki marta oshsa, yuz ikki karra ikki — to'rt marta, hajm esa ikki karra ikki karra ikki — sakkiz marta oshadi. Qirra uch marta oshsa-chi?`,
          board: [
            { type: 'write', text: r`$a \to ka$: $\ S \to k^2 S$, $\ V \to k^3 V$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$k = 2$: yuz $\times 4$, hajm $\times 8$` },
          ],
          check: {
            question: 'Kub qirrasi 3 marta oshsa, hajmi necha marta oshadi?',
            choices: ['27', '9', '3', '6'],
            answerIndex: 0,
            explanation: r`$V = a^3$, $(3a)^3 = 27a^3$.`,
          },
        },
      ],
    },
    /* 5. circle */
    {
      materialLatex: r`\begin{rule}
$r$ — radius, $d = 2r$ — diametr. Aylana uzunligi va doira yuzi:
\[ C = 2\pi r = \pi d, \qquad S = \pi r^2, \qquad \pi \approx 3{,}14. \]
\end{rule}
\begin{example}
$r = 5$: $C = 10\pi \approx 31{,}4$, $S = 25\pi \approx 78{,}5$.
\end{example}
\begin{remark}
Agar javob variantlarida $\pi$ qatnashsa, uni taqribiy son bilan almashtirmang. Radius $k$ marta oshsa, aylana uzunligi $k$ marta, doira yuzi $k^2$ marta oshadi.
\end{remark}`,
      steps: [
        {
          say: r`Aylana va doira. Aylana uzunligi ikki pi er, doira yuzi pi er kvadrat. Radius besh bo'lsa, aylana uzunligi o'n pi, yuz yigirma besh pi. Variantlarda pi bo'lsa, uni 3,14 ga almashtirmang — javobni pi bilan qoldiring.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'formula', latex: r`C = 2\pi r, \qquad S = \pi r^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$r = 5$: $C = 10\pi$, $\ S = 25\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Ko'pincha teskari savol beriladi: aylana uzunligi berilgan, yuzni toping. Avval radiusni topamiz, keyin yuzni. Aylana uzunligi 12 pi bo'lsa, doira yuzi qancha?`,
          board: [
            {
              type: 'write',
              text: r`$C = 12\pi \Rightarrow 2\pi r = 12\pi \Rightarrow r = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Aylana uzunligi $12\pi$. Doira yuzi qancha?`,
            choices: [r`$36\pi$`, r`$12\pi$`, r`$144\pi$`, r`$6\pi$`],
            answerIndex: 0,
            explanation: r`$2\pi r = 12\pi$, $r = 6$, $S = \pi \cdot 6^2 = 36\pi$.`,
          },
        },
      ],
    },
    /* 6. coords */
    {
      materialLatex: r`\begin{property}
Koordinata tekisligi to'rtta chorakka bo'linadi: I $(+; +)$, II $(-; +)$, III $(-; -)$, IV $(+; -)$.
$M(x; y)$ nuqtaga simmetrik nuqtalar: $Ox$ o'qiga nisbatan $(x; -y)$, $Oy$ o'qiga nisbatan $(-x; y)$, koordinata boshiga nisbatan $(-x; -y)$.
Bir gorizontal chiziqda yotgan $A(x_1; y)$ va $B(x_2; y)$ nuqtalar orasidagi masofa $|x_2 - x_1|$.
\end{property}
\begin{rule}[masshtab]
Masshtab $1 : n$ — xaritadagi $1$ sm joyda $n$ sm ga teng. $1 : 50\,000$ da $1$ sm $= 500$ m, demak xaritadagi $6$ sm $= 3$ km.
\end{rule}`,
      steps: [
        {
          say: r`Koordinata tekisligi. Nuqta ikki son bilan beriladi: avval abssissa, keyin ordinata. Ishoralarga qarab chorakni darhol aytamiz: birinchi chorakda ikkalasi musbat, uchinchida ikkalasi manfiy. Qarang, to'rtta nuqtani belgilaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [3, 2], label: 'A(3;2)' },
            { type: 'point', at: [-4, 1], label: 'B(-4;1)' },
            { type: 'point', at: [-2, -3], label: 'C(-2;-3)' },
            { type: 'point', at: [2, -2], label: 'D(2;-2)' },
            { type: 'write', text: 'I (+;+), II (−;+), III (−;−), IV (+;−)', color: BLUE },
          ],
        },
        {
          say: r`Simmetriya qoidasi: $Ox$ o'qiga nisbatan simmetriyada faqat igrek ishorasini, $Oy$ ga nisbatan faqat iks ishorasini almashtiramiz. Koordinata boshiga nisbatan esa ikkalasini. Bir gorizontal chiziqdagi nuqtalar orasidagi masofa — ikslar ayirmasining moduli.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$Ox$: $(x; y) \to (x; -y)$`, color: BLUE },
            { type: 'write', text: r`$Oy$: $(x; y) \to (-x; y)$`, color: BLUE },
            { type: 'write', text: r`$O$: $(x; y) \to (-x; -y)$`, color: BLUE },
            { type: 'write', text: r`$A(-3; 2)$, $B(4; 2)$: $AB = |4 - (-3)| = 7$` },
          ],
          check: {
            question: r`$M(-5; 3)$ nuqtaga $Ox$ o'qiga nisbatan simmetrik nuqta qaysi?`,
            choices: [r`$(-5; -3)$`, r`$(5; 3)$`, r`$(5; -3)$`, r`$(3; -5)$`],
            answerIndex: 0,
            explanation: r`$Ox$ ga nisbatan simmetriyada faqat ordinata ishorasi almashadi: $(-5; -3)$.`,
          },
        },
        {
          say: r`Masshtab — bu ham proporsiya. Bir ga ellik ming masshtabda xaritadagi bir santimetr joyda ellik ming santimetrga, ya'ni besh yuz metrga teng. Olti santimetr — uch kilometr. Santimetrdan kilometrga o'tishda nollarni sanashda ehtiyot bo'ling.`,
          board: [
            {
              type: 'write',
              text: r`$1 : 50\,000$: $\ 1$ sm $\to 50\,000$ sm $= 500$ m`,
              color: BLUE,
            },
            { type: 'write', text: r`$6$ sm $\to 6 \cdot 500 = 3000$ m $= 3$ km`, color: GREEN },
            { type: 'write', text: r`$1$ km $= 100\,000$ sm`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Masshtab $1 : 200\,000$. Joyda $7$ km bo'lgan masofa xaritada necha sm?`,
            choices: [r`$3{,}5$ sm`, '$35$ sm', '$14$ sm', r`$0{,}35$ sm`],
            answerIndex: 0,
            explanation: r`$1$ sm $= 200\,000$ sm $= 2$ km, demak $7 : 2 = 3{,}5$ sm.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[oddiy]
Tenglamani yeching: $\frac{x - 1}{4} = \frac{x + 2}{6}$.
\end{example}
\begin{solution}
Proporsiyaning asosiy xossasi: $6(x - 1) = 4(x + 2)$, $6x - 6 = 4x + 8$, $2x = 14$, $x = 7$. Tekshirish: $\frac{6}{4} = \frac{9}{6} = 1{,}5$.
\end{solution}
\begin{example}[tipik]
$A(-3; -2)$, $B(3; -2)$, $C(3; 2)$, $D(-3; 2)$ to'g'ri to'rtburchakning perimetri va yuzini toping.
\end{example}
\begin{solution}
$AB = 3 - (-3) = 6$, $BC = 2 - (-2) = 4$. $P = 2(6 + 4) = 20$, $S = 6 \cdot 4 = 24$.
\end{solution}
\begin{example}[tipik]
Akvarium o'lchamlari $50 \times 30 \times 40$ sm. Unga necha litr suv sig'adi? Suv $30$ sm balandlikkacha quyilsa-chi?
\end{example}
\begin{solution}
$V = 50 \cdot 30 \cdot 40 = 60\,000$ sm$^3$. $1$ l $= 1$ dm$^3 = 1000$ sm$^3$, demak $60$ l. $30$ sm gacha: $50 \cdot 30 \cdot 30 = 45\,000$ sm$^3 = 45$ l.
\end{solution}
\begin{example}[qiyin]
Tomoni $8$ sm bo'lgan kvadratga doira ichki chizilgan. Kvadratning doiradan tashqaridagi qismi yuzini toping.
\end{example}
\begin{solution}
Doira diametri kvadrat tomoniga teng: $r = 4$. $S = 8^2 - \pi \cdot 4^2 = 64 - 16\pi \approx 64 - 50{,}24 = 13{,}76$ sm$^2$.
\end{solution}
\begin{example}[imtihondagi eng qiyin tur]
Soat $3{:}30$ da strelkalar orasidagi burchakni toping.
\end{example}
\begin{solution}
Minut strelkasi $6$ da: $30 \cdot 6^\circ = 180^\circ$. Soat strelkasi $3$ dan yarim bo'linma o'tgan: $3 \cdot 30^\circ + 30 \cdot 0{,}5^\circ = 105^\circ$. Burchak $180^\circ - 105^\circ = 75^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihon misollari. Birinchisi — proporsiya ko'rinishidagi tenglama. Chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng, ya'ni "xoch" bo'yicha ko'paytiramiz. Keyin oddiy chiziqli tenglama qoladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{x - 1}{4} = \frac{x + 2}{6}$`, color: BLUE },
            { type: 'write', text: r`$6(x - 1) = 4(x + 2)$` },
            { type: 'write', text: r`$6x - 6 = 4x + 8$` },
            { type: 'write', text: r`$2x = 14$, $\ x = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — koordinata tekisligidagi to'g'ri to'rtburchak. Chizib olamiz. Gorizontal tomon uzunligi — ikslar ayirmasi, olti. Vertikal tomon — igreklar ayirmasi, to'rt. Perimetr yigirma, yuz yigirma to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [-3, -2],
                [3, -2],
                [3, 2],
                [-3, 2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$AB = 6$, $BC = 4$`, color: BLUE },
            { type: 'write', text: r`$P = 20$, $\ S = 24$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — akvarium. Hajm ellik karra o'ttiz karra qirq — oltmish ming kub santimetr. Bir litr — bir kub detsimetr, ya'ni ming kub santimetr. Demak oltmish litr. Suv faqat o'ttiz santimetrgacha quyilsa-chi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $50 \times 30 \times 40$ sm`, color: BLUE },
            { type: 'write', text: r`$V = 60\,000$ sm$^3$` },
            { type: 'write', text: r`$1$ l $= 1000$ sm$^3 \Rightarrow 60$ l`, color: GREEN },
          ],
          check: {
            question: 'Akvariumga suv 30 sm balandlikkacha quyilsa, necha litr bo‘ladi?',
            choices: ['45 l', '60 l', '450 l', '4,5 l'],
            answerIndex: 0,
            explanation: r`$50 \cdot 30 \cdot 30 = 45\,000$ sm$^3 = 45$ l.`,
          },
        },
        {
          say: r`To'rtinchisi — qiyinroq. Tomoni sakkiz bo'lgan kvadratga doira ichki chizilgan. Chizmaga qarang: doira diametri kvadrat tomoniga teng, demak radius to'rt. Bo'yalgan yuz — kvadrat yuzidan doira yuzini ayiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'write', text: r`$d = 8 \Rightarrow r = 4$`, color: BLUE },
            { type: 'write', text: r`$S = 64 - 16\pi \approx 13{,}76$ sm$^2$`, color: GREEN },
          ],
        },
        {
          say: r`Va eng qiyin tur — soat 3:30. Diqqat, bu yerda tuzoq bor: soat strelkasi uchda turmaydi! Yarim soatda u yarim bo'linma, ya'ni o'n besh gradus siljiydi. Minut strelkasi oltida, ya'ni 180 gradusda. Ayirmani hisoblang.`,
          board: [
            { type: 'write', text: r`5) Minut: $30 \cdot 6^\circ = 180^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`Soat: $90^\circ + 30 \cdot 0{,}5^\circ = 105^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$180^\circ - 105^\circ = \ ?$`, color: RED },
          ],
          check: {
            question: 'Soat 3:30 da strelkalar orasidagi burchak necha gradus?',
            choices: [r`$75^\circ$`, r`$90^\circ$`, r`$60^\circ$`, r`$105^\circ$`],
            answerIndex: 0,
            explanation: r`$180^\circ - 105^\circ = 75^\circ$. $90^\circ$ — soat strelkasining siljishini unutganlar javobi.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Hadni tenglikning boshqa tomoniga o'tkazganda ishorani almashtirmaslik. $5x - 3 = 2x + 9$ da "$5x + 2x = 9 - 3$" — noto'g'ri. To'g'risi: $5x - 2x = 9 + 3$, $3x = 12$, $x = 4$.
\end{remark}
\begin{remark}[2-xato]
Yuz birliklarini chiziqli birliklardek o'tkazish. $1$ m $= 100$ sm, lekin $1$ m$^2 = 100^2 = 10\,000$ sm$^2$, $1$ m$^3 = 1\,000\,000$ sm$^3$. Masalan, $2{,}5$ m$^2 = 25\,000$ sm$^2$.
\end{remark}
\begin{remark}[3-xato]
Diametrni radius o'rniga qo'yish. Diametri $10$ bo'lgan doira yuzi $\pi \cdot 5^2 = 25\pi$, $100\pi$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik tuzoqlar. Birinchisi — ishora. Bu yechimga qarang: minus uchni o'ngga o'tkazishda ishora almashmagan, ikki iks esa chapga plyus bilan o'tgan. To'g'risi: besh iks ayiruv ikki iks, to'qqiz qo'shuv uch. Javob — to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x - 3 = 2x + 9$`, color: BLUE },
            { type: 'write', text: r`$5x + 2x = 9 - 3$ — XATO`, color: RED },
            { type: 'write', text: r`$5x - 2x = 9 + 3$, $\ 3x = 12$, $\ x = 4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tuzoq — birliklar. Bir metr yuz santimetr, lekin bir kvadrat metr — yuz karra yuz, ya'ni o'n ming kvadrat santimetr! Kub metrda esa million kub santimetr. Shuning uchun 2,5 kvadrat metr — 25 ming kvadrat santimetr.`,
          board: [
            { type: 'write', text: r`$1$ m$^2 = 100$ sm$^2$ — XATO`, color: RED },
            {
              type: 'write',
              text: r`$1$ m$^2 = 10\,000$ sm$^2$, $\ 1$ m$^3 = 10^6$ sm$^3$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`$2{,}5$ m$^2 = 25\,000$ sm$^2$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uchinchi tuzoq — radius va diametr. Masala shartida ko'pincha diametr beriladi, formulada esa radius kerak. Variantlar orasida albatta "diametrni kvadratga oshirgan" xato javob ham turadi. Qani, tekshirib ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$d = 10$: $S = \pi \cdot 10^2$ — XATO`, color: RED },
            { type: 'write', text: r`$r = 5$: $S = 25\pi$ ✓`, color: GREEN },
          ],
          check: {
            question: 'Diametri 6 sm bo‘lgan doira yuzi qancha?',
            choices: [r`$9\pi$ sm$^2$`, r`$36\pi$ sm$^2$`, r`$6\pi$ sm$^2$`, r`$12\pi$ sm$^2$`],
            answerIndex: 0,
            explanation: r`$r = 3$, $S = \pi \cdot 3^2 = 9\pi$ sm$^2$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Chiziqli tenglama: qavslarni ochish $\to$ ishorani almashtirib o'tkazish $\to$ koeffitsientga bo'lish $\to$ tekshirish.
\item Qo'shni burchaklar yig'indisi $180^\circ$, vertikal burchaklar teng; soatda bir bo'linma $30^\circ$, soat strelkasi $0{,}5^\circ$/min.
\item $S = ab$, $V = abc$, $C = 2\pi r$, $S = \pi r^2$; o'lcham $k$ marta ortsa, yuz $k^2$, hajm $k^3$ marta ortadi.
\item $1$ m$^2 = 10\,000$ sm$^2$, $1$ l $= 1000$ sm$^3$; masshtab $1 : n$ — $1$ sm $\to n$ sm.
\end{itemize}
\textbf{Keyingi mashq:} 15 ta chiziqli tenglama (ildizni tekshirish bilan), 10 ta yuz va hajm masalasi birliklarni o'tkazish bilan, 5 ta soat va masshtab masalasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Chiziqli tenglamada qavslarni ochamiz, ishorani almashtirib o'tkazamiz va ildizni albatta tekshiramiz. Burchaklarda qo'shni burchaklar yig'indisi 180 gradus, vertikallar teng. Yuz va hajmda formulani birliklari bilan yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Ochish → o‘tkazish → bo‘lish → tekshirish' },
            { type: 'write', text: r`Qo'shni: $180^\circ$, vertikal — teng; soat: $30^\circ$` },
            { type: 'write', text: r`$S = ab$, $V = abc$, $C = 2\pi r$, $S = \pi r^2$` },
          ],
        },
        {
          say: r`Imtihonda bu blokning eng katta dushmani — e'tiborsizlik: ishora, birlik, radius va diametr. Keyingi mashq: o'n beshta tenglama tekshirish bilan, o'nta yuz va hajm masalasi birliklarni o'tkazish bilan. Omad!`,
          board: [
            { type: 'write', text: 'Tuzoqlar: ishora, birlik, radius/diametr', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Mashq: 15 tenglama + 10 yuz/hajm masalasi' },
          ],
        },
      ],
    },
  ],
};
