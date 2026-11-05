import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: Pifagor teoremasi va unga teskari teorema — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s4',
  conceptId: 'g8-pythagoras',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Pifagor teoremasi',
    objectives: [
      "To'g'ri burchakli uchburchakda gipotenuza va katetlarni ajrata oladi",
      'Pifagor teoremasini yuzalar yordamida isbotlay oladi',
      "Ikki tomon bo'yicha uchinchi tomonni topa oladi (gipotenuza yoki katet)",
      'Teskari teorema yordamida uchburchak to‘g‘ri burchakli ekanini aniqlay oladi',
      "Teoremani to'g'ri to'rtburchak diagonali, teng yonli uchburchak balandligi, romb va nuqtalar orasidagi masofaga qo'llay oladi",
    ],
    prerequisites: [
      'Kvadrat ildiz',
      "Kvadrat va to'g'ri burchakli uchburchak yuzi",
      "Qisqa ko'paytirish formulalari: (a + b)²",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: to'g'ri burchakli uchburchak va ildiz",
        goal: 'Katet, gipotenuza tushunchalari va kvadrat ildizni yangilash',
        keyPoints: ["To'g'ri burchak qarshisida — gipotenuza", '√49 = 7, √144 = 12'],
        exampleIdeas: ['√169 = 13'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Diagonal bo‘ylab qancha yo‘l?',
        goal: "O'lchab bo'lmaydigan masofani topish zaruratini ko'rsatish",
        keyPoints: ["Park 40 m × 30 m: burchakdan burchakka to'g'ri yo'l qancha?"],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tomonlar kvadratlarini solishtiramiz',
        goal: 'Katakli qog‘ozdagi uchburchaklarda a² + b² = c² ni payqash',
        keyPoints: ['3, 4, 5: 9 + 16 = 25', '6, 8, 10: 36 + 64 = 100', '5, 12, 13: 25 + 144 = 169'],
        exampleIdeas: ['8 va 15 → 17'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Teorema va uning isboti',
        goal: 'Teoremani yuzalar usulida isbotlash; teskari teorema',
        keyPoints: [
          'c² = a² + b²',
          'Tomoni a + b kvadrat: 4 uchburchak + c² kvadrat',
          '(a + b)² = 2ab + c²',
          'Teskari teorema',
        ],
        exampleIdeas: ['7, 24, 25 — to‘g‘ri burchakli', '6, 7, 9 — yo‘q'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Uchinchi tomonni topish',
        goal: 'Gipotenuza va katetni topish formulalari, Pifagor uchliklari',
        keyPoints: [
          'c = √(a² + b²)',
          'a = √(c² − b²)',
          'Avval gipotenuzani aniqlaymiz',
          '3-4-5, 5-12-13, 8-15-17 va ularning karralilari',
        ],
        exampleIdeas: ['c = 13, a = 5 → b = 12'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Diagonal → balandlik → masofa → romb → gipotenuzaga tushirilgan balandlik',
        keyPoints: [
          '40 × 30 park diagonali',
          'Teng yonli uchburchak 10, 10, 12: balandlik va yuz',
          'A(−3; −2), B(3; 6) masofa',
          'Romb diagonallari 10 va 24',
          'Katetlar nisbati 3 : 4, gipotenuza 20',
        ],
        exampleIdeas: ['50 m, 20 m tejaladi', 'h = 8, S = 48', 'AB = 10', 'P = 52', 'h = 9,6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ildizni yig‘indiga bo‘lish, gipotenuzani adashtirish, teoremani istalgan uchburchakka qo‘llash',
        keyPoints: [
          '√(a² + b²) = a + b deb yozish',
          'Katetni topishda kvadratlarni qo‘shib yuborish',
          "To'g'ri burchak bo'lmagan uchburchakda qo'llash",
        ],
        exampleIdeas: ['√(9 + 16) ≠ 3 + 4', 'katet 9, gipotenuza 15'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Teoremani jamlash',
        keyPoints: [
          "To'g'ri burchakli uchburchakda c² = a² + b².",
          "Teskari teorema: a² + b² = c² bo'lsa, burchak to'g'ri.",
          "Gipotenuza — eng uzun tomon, to'g'ri burchak qarshisida.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bir burchagi to'g'ri ($90^\circ$) bo'lgan uchburchak \textbf{to'g'ri burchakli uchburchak} deyiladi. To'g'ri burchak qarshisidagi tomon \textbf{gipotenuza} ($c$), to'g'ri burchakni hosil qiluvchi tomonlar \textbf{katetlar} ($a$ va $b$) deyiladi. Gipotenuza — uchburchakning eng uzun tomoni.

Manfiy bo'lmagan $a$ sonning \textbf{arifmetik kvadrat ildizi} — kvadrati $a$ ga teng bo'lgan manfiy bo'lmagan son: $\sqrt{49} = 7$, chunki $7^2 = 49$; $\ \sqrt{144} = 12$.`,
      steps: [
        {
          say: r`Salom! Bugun geometriyaning eng mashhur teoremasini — Pifagor teoremasini o'rganamiz. Avval to'g'ri burchakli uchburchakni eslaylik. To'g'ri burchak qarshisidagi tomon gipotenuza deyiladi, qolgan ikki tomon — katetlar. Chizmaga qarang: gipotenuza eng uzun tomon.`,
          board: [
            { type: 'write', text: "To'g'ri burchakli uchburchak", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [-4, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
            { type: 'write', text: r`$AC = b$, $\ BC = a$ — katetlar` },
            { type: 'write', text: r`$AB = c$ — gipotenuza`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bugun bizga kvadrat ildiz ham kerak bo'ladi. Qirq to'qqizning ildizi yetti, chunki yetti kvadrat qirq to'qqiz. Bir yuz qirq to'rtning ildizi o'n ikki. Ildiz — kvadrati berilgan songa teng bo'lgan musbat son.`,
          board: [
            { type: 'write', text: r`$\sqrt{49} = 7$, chunki $7^2 = 49$` },
            { type: 'write', text: r`$\sqrt{144} = 12$, chunki $12^2 = 144$` },
            { type: 'write', text: r`$\sqrt{25} = 5$, $\ \sqrt{100} = 10$` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Bir yuz oltmish to'qqizning kvadrat ildizi nechaga teng? O'n ikki kvadrat bir yuz qirq to'rt edi — keyingi sonni sinab ko'ring.`,
          board: [{ type: 'write', text: r`$\sqrt{169} = \ ?$`, color: RED }],
          check: {
            question: r`$\sqrt{169}$ nechaga teng?`,
            choices: ['$12$', '$13$', '$14$', r`$84{,}5$`],
            answerIndex: 1,
            explanation: r`$13^2 = 169$, demak $\sqrt{169} = 13$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
To'g'ri to'rtburchak shaklidagi parkning tomonlari $40$ m va $30$ m. Sardor parkning bir burchagidan qarama-qarshi burchagiga chetdan aylanib emas, diagonal bo'ylab to'g'ri yurdi. U necha metr yo'l bosdi va qancha yo'lni tejadi?
\end{example}
Chetdan yurilsa, yo'l $40 + 30 = 70$ m. Diagonalni esa o'lchab bo'lmaydi — u yo'l emas, maysazor. Diagonal to'g'ri burchakli uchburchakning gipotenuzasi; uni katetlar orqali hisoblash uchun tomonlar orasidagi bog'lanish kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Park to'g'ri to'rtburchak shaklida: tomonlari qirq va o'ttiz metr. Sardor bir burchakdan qarama-qarshi burchakka aylanib emas, diagonal bo'ylab to'g'ri yurdi. Chetdan yursa, yetmish metr bo'lardi. Diagonal qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Park: $40$ m $\times$ $30$ m`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, 3],
                [-6, 3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, -3], to: [6, 3], color: RED },
            { type: 'write', text: r`Chetdan: $40 + 30 = 70$ m` },
            { type: 'write', text: r`Diagonal: $AC = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Diagonalni lenta bilan o'lchab bo'lmaydi — o'rtada maysazor. Lekin qarang: diagonal to'g'ri burchakli A B C uchburchakning gipotenuzasi, katetlari esa ma'lum. Demak, bizga katetlar va gipotenuza orasidagi bog'lanish kerak. Uni bugun topamiz.`,
          board: [
            { type: 'write', text: r`$\triangle ABC$: $\ \angle B = 90^\circ$` },
            { type: 'write', text: 'Katetlar ma’lum → gipotenuza = ?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Katakli qog'ozda katetlari butun son bo'lgan to'g'ri burchakli uchburchaklar chizib, gipotenuzani chizg'ich bilan o'lchaymiz va tomonlar kvadratlarini solishtiramiz:
\begin{center}
\begin{tabular}{ccc}
katetlar & gipotenuza & kvadratlar \\
$3;\ 4$ & $5$ & $9 + 16 = 25$ \\
$6;\ 8$ & $10$ & $36 + 64 = 100$ \\
$5;\ 12$ & $13$ & $25 + 144 = 169$
\end{tabular}
\end{center}
Har safar katetlar kvadratlarining yig'indisi gipotenuza kvadratiga teng chiqdi.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Katakli qog'ozda katetlari uch va to'rt katak bo'lgan uchburchak chizamiz. Gipotenuzani chizg'ich bilan o'lchasak, roppa-rosa besh katak chiqadi. Tomonlarning o'zini qo'shsak, uch qo'shuv to'rt — yetti, beshga teng emas. Kvadratlarini-chi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -2],
                [1, -2],
                [-3, 1],
              ],
            },
            { type: 'angle', vertex: [-3, -2], a: [1, -2], b: [-3, 1] },
            { type: 'point', at: [-1.2, -2.9], label: '4' },
            { type: 'point', at: [-3.9, -0.6], label: '3' },
            { type: 'point', at: [-0.6, 0], label: '5' },
            { type: 'write', text: r`$3,\ 4,\ 5$: $\ 3 + 4 \ne 5$` },
            { type: 'write', text: r`$3^2 + 4^2 = 9 + 16 = 25 = 5^2$`, color: GREEN },
          ],
        },
        {
          say: r`Yana ikkita uchburchakni tekshiramiz. Olti va sakkiz katetli uchburchakda gipotenuza o'n: o'ttiz olti qo'shuv oltmish to'rt — yuz. Besh va o'n ikki katetlida gipotenuza o'n uch: yigirma besh qo'shuv bir yuz qirq to'rt — bir yuz oltmish to'qqiz. Har safar katetlar kvadratlari yig'indisi gipotenuza kvadratiga teng!`,
          board: [
            { type: 'write', text: r`$6,\ 8,\ 10$: $\ 36 + 64 = 100 = 10^2$` },
            { type: 'write', text: r`$5,\ 12,\ 13$: $\ 25 + 144 = 169 = 13^2$` },
            { type: 'write', text: r`$a^2 + b^2 = c^2$ ?`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi qonuniyatni o'zingiz qo'llang. Katetlar sakkiz va o'n besh. Ularning kvadratlarini qo'shing va qaysi sonning kvadrati chiqqanini toping.`,
          board: [{ type: 'write', text: r`Katetlar $8$ va $15$: $\ c = \ ?$`, color: RED }],
          check: {
            question: r`Katetlari $8$ va $15$ bo'lgan to'g'ri burchakli uchburchakning gipotenuzasi:`,
            choices: ['$23$', '$17$', '$16$', '$289$'],
            answerIndex: 1,
            explanation: r`$8^2 + 15^2 = 64 + 225 = 289 = 17^2$, demak $c = 17$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Pifagor teoremasi]
To'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlarining yig'indisiga teng:
\[ c^2 = a^2 + b^2. \]
\end{theorem}
\begin{proof}
Tomoni $a + b$ bo'lgan kvadrat chizamiz va har bir tomonini $a$ va $b$ bo'laklarga ajratamiz. Bo'linish nuqtalarini tutashtirsak, kvadrat ichida katetlari $a$, $b$ bo'lgan to'rtta teng uchburchak va tomoni $c$ bo'lgan to'rtburchak hosil bo'ladi. U kvadrat: tomonlari teng, har bir burchagi esa $180^\circ - (\alpha + \beta) = 180^\circ - 90^\circ = 90^\circ$ (bu yerda $\alpha$, $\beta$ — uchburchakning o'tkir burchaklari). Katta kvadrat yuzini ikki usulda yozamiz:
\[ (a + b)^2 = 4 \cdot \frac{ab}{2} + c^2, \qquad a^2 + 2ab + b^2 = 2ab + c^2, \qquad a^2 + b^2 = c^2. \]
\end{proof}
\begin{theorem}[teskari teorema]
Agar uchburchak tomonlari uchun $a^2 + b^2 = c^2$ bo'lsa, u to'g'ri burchakli va $c$ tomon qarshisidagi burchak to'g'ri.
\end{theorem}
Masalan, $7^2 + 24^2 = 49 + 576 = 625 = 25^2$ — tomonlari $7$, $24$, $25$ bo'lgan uchburchak to'g'ri burchakli.`,
      steps: [
        {
          say: r`Topganimizni teorema qilib yozamiz. To'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlarining yig'indisiga teng. Lekin uchta misol hali isbot emas — teorema hamma to'g'ri burchakli uchburchaklar uchun to'g'ri ekanini ko'rsatishimiz kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Pifagor teoremasi', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$c$ — gipotenuza, $\ a, b$ — katetlar` },
          ],
        },
        {
          say: r`Isbot uchun tomoni a qo'shuv b bo'lgan kvadrat chizamiz. Har bir tomonni a va b bo'laklarga bo'lamiz va nuqtalarni tutashtiramiz. Burchaklarda katetlari a va b bo'lgan to'rtta bir xil uchburchak hosil bo'ldi, o'rtada esa tomoni c bo'lgan kvadrat. U haqiqatan kvadrat: har bir burchagi bir yuz sakson ayiruv to'qson, ya'ni to'qson gradus.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [5, 5],
                [-5, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1, -5],
                [5, -1],
                [1, 5],
                [-5, 1],
              ],
            },
            { type: 'point', at: [-3.5, -6], label: 'a' },
            { type: 'point', at: [1.8, -6], label: 'b' },
            { type: 'point', at: [1.4, -2.2], label: 'c' },
            { type: 'write', text: r`Katta kvadrat tomoni: $a + b$` },
          ],
        },
        {
          say: r`Endi katta kvadrat yuzini ikki usulda yozamiz. Bir tomondan, u a qo'shuv b ning kvadrati. Ikkinchi tomondan, to'rtta uchburchak va ichki kvadrat: to'rt karra a b ning yarmi qo'shuv c kvadrat. Qavsni ochsak, ikki a b ikkala tomonda ham bor — ular qisqaradi. a kvadrat qo'shuv b kvadrat teng c kvadrat qoladi. Teorema isbotlandi!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`(a + b)^2 = 4 \cdot \frac{ab}{2} + c^2` },
            { type: 'formula', latex: r`a^2 + 2ab + b^2 = 2ab + c^2` },
            { type: 'formula', latex: r`a^2 + b^2 = c^2` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Teskari teorema:', color: BLUE },
            { type: 'write', text: r`$a^2 + b^2 = c^2 \Rightarrow$ $c$ qarshisida $90^\circ$` },
          ],
        },
        {
          say: r`Teskari teorema ham to'g'ri: agar ikki tomon kvadratlarining yig'indisi uchinchi tomon kvadratiga teng bo'lsa, uchburchak to'g'ri burchakli. Qadimgi Misrda quruvchilar to'g'ri burchakni aynan shunday — uch, to'rt, besh bo'lakli arqon bilan yasashgan. Qaysi uchburchak to'g'ri burchakli?`,
          board: [{ type: 'write', text: r`Qaysi biri to'g'ri burchakli?`, color: RED }],
          check: {
            question: r`Tomonlari quyidagicha bo'lgan qaysi uchburchak to'g'ri burchakli?`,
            choices: [r`$6,\ 7,\ 9$`, r`$7,\ 24,\ 25$`, r`$4,\ 5,\ 6$`, r`$5,\ 6,\ 11$`],
            answerIndex: 1,
            explanation: r`$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. Boshqalarida: $36 + 49 = 85 \ne 81$, $16 + 25 = 41 \ne 36$; $5 + 6 = 11$ — bunday uchburchak umuman yo'q.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[uchinchi tomonni topish]
\begin{enumerate}
\item Gipotenuzani aniqlang: u to'g'ri burchak qarshisida yotadi va eng uzun tomon.
\item Gipotenuza noma'lum bo'lsa: $c = \sqrt{a^2 + b^2}$.
\item Katet noma'lum bo'lsa: $a = \sqrt{c^2 - b^2}$ (kvadratlar \emph{ayiriladi}).
\end{enumerate}
\end{rule}
\textbf{Pifagor uchliklari} — $a^2 + b^2 = c^2$ ni qanoatlantiruvchi natural sonlar: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$; $\ 7, 24, 25$ va ularning karralilari ($6, 8, 10$; $\ 9, 12, 15$; $\ 30, 40, 50$ …). Ularni bilish hisobni tezlashtiradi.`,
      steps: [
        {
          say: r`Endi usul. Birinchi qadam — har doim gipotenuzani aniqlash: u to'g'ri burchak qarshisida. Gipotenuza noma'lum bo'lsa, katetlar kvadratlarini qo'shib, ildiz chiqaramiz. Katet noma'lum bo'lsa, gipotenuza kvadratidan ma'lum katet kvadratini ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uchinchi tomonni topish', color: BLUE },
            { type: 'formula', latex: r`c = \sqrt{a^2 + b^2}` },
            { type: 'formula', latex: r`a = \sqrt{c^2 - b^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Hisobni tezlashtiradigan sir — Pifagor uchliklari. Uch, to'rt, besh; besh, o'n ikki, o'n uch; sakkiz, o'n besh, o'n yetti. Ularning karralilari ham uchlik: olti, sakkiz, o'n yoki o'ttiz, qirq, ellik. Ko'pincha masalada aynan shular yashiringan bo'ladi.`,
          board: [
            { type: 'write', text: 'Pifagor uchliklari:', color: BLUE },
            { type: 'write', text: r`$3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$; $\ 7, 24, 25$` },
            { type: 'write', text: r`Karralilari: $6, 8, 10$; $\ 9, 12, 15$; $\ 30, 40, 50$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: to'g'ri burchakli uchburchakning gipotenuzasi o'n uch, bir kateti besh. Ikkinchi katetni toping. Bu safar kvadratlarni qo'shmaysiz, ayirasiz!`,
          board: [{ type: 'write', text: r`$c = 13$, $\ a = 5$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`Gipotenuzasi $13$, bir kateti $5$ bo'lgan to'g'ri burchakli uchburchakning ikkinchi kateti:`,
            choices: ['$12$', r`$\sqrt{194}$`, '$8$', '$144$'],
            answerIndex: 0,
            explanation: r`$b = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Darsning boshidagi park: tomonlari $40$ m va $30$ m. Diagonal qancha va necha metr yo'l tejaladi?
\end{example}
\begin{solution}
$AC = \sqrt{40^2 + 30^2} = \sqrt{1600 + 900} = \sqrt{2500} = 50$ m. Tejaldi: $70 - 50 = 20$ m.
\end{solution}
\begin{example}
Teng yonli uchburchakning yon tomonlari $10$, asosi $12$. Asosga tushirilgan balandlikni va yuzni toping.
\end{example}
\begin{solution}
Balandlik asosni teng ikkiga bo'ladi: $AH = 6$. $\triangle ABH$ to'g'ri burchakli: $BH = \sqrt{10^2 - 6^2} = \sqrt{64} = 8$. $\ S = \frac{1}{2} \cdot 12 \cdot 8 = 48$.
\end{solution}
\begin{example}
$A(-3; -2)$ va $B(3; 6)$ nuqtalar orasidagi masofani toping.
\end{example}
\begin{solution}
Katetlar: $3 - (-3) = 6$ va $6 - (-2) = 8$. $\ AB = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$.
\end{solution}
\begin{example}
Rombning diagonallari $10$ va $24$. Perimetrini toping.
\end{example}
\begin{solution}
Romb diagonallari perpendikulyar va kesishish nuqtasida teng ikkiga bo'linadi: katetlar $5$ va $12$. Tomon $\sqrt{25 + 144} = 13$, $\ P = 4 \cdot 13 = 52$.
\end{solution}
\begin{example}[imtihon darajasi]
To'g'ri burchakli uchburchak katetlarining nisbati $3 : 4$, gipotenuzasi $20$. Gipotenuzaga tushirilgan balandlikni toping.
\end{example}
\begin{solution}
Katetlar $3k$ va $4k$: $9k^2 + 16k^2 = 400$, $k^2 = 16$, $k = 4$. Katetlar $12$ va $16$. Yuzni ikki usulda yozamiz: $\frac{1}{2} \cdot 12 \cdot 16 = \frac{1}{2} \cdot 20 \cdot h$, bundan $h = \frac{12 \cdot 16}{20} = 9{,}6$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — darsning boshidagi park. Diagonal — gipotenuza: qirq kvadrat qo'shuv o'ttiz kvadrat — bir ming olti yuz qo'shuv to'qqiz yuz, ikki ming besh yuz. Ildizi ellik metr. Sardor yetmish emas, ellik metr yurdi — yigirma metr tejadi. Aslida bu uch, to'rt, besh uchligining o'n karralisi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $AC = \sqrt{40^2 + 30^2}$`, color: BLUE },
            { type: 'write', text: r`$= \sqrt{1600 + 900} = \sqrt{2500} = 50$ m` },
            { type: 'write', text: r`Tejaldi: $70 - 50 = 20$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: teng yonli uchburchak, yon tomonlari o'n, asosi o'n ikki. Asosga tushirilgan balandlik asosni teng ikkiga bo'ladi — oltidan. Chap yarmida to'g'ri burchakli uchburchak hosil bo'ldi: gipotenuza o'n, katet olti. Balandlik — yuz ayiruv o'ttiz oltining ildizi, ya'ni sakkiz. Yuz esa o'n ikki karra sakkizning yarmi — qirq sakkiz.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [0, 5], to: [0, -3], color: RED },
            { type: 'point', at: [0, -3], label: 'H' },
            { type: 'angle', vertex: [0, -3], a: [6, -3], b: [0, 5] },
            { type: 'write', text: r`2) $AB = BC = 10$, $\ AC = 12$, $\ AH = 6$`, color: BLUE },
            { type: 'write', text: r`$BH = \sqrt{100 - 36} = \sqrt{64} = 8$` },
            { type: 'write', text: r`$S = \frac{1}{2} \cdot 12 \cdot 8 = 48$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: koordinata tekisligida ikki nuqta orasidagi masofa. A minus uch, minus ikki; B uch, olti. Nuqtalarni to'g'ri burchakli uchburchakka joylaymiz: gorizontal katet — iks koordinatalar ayirmasi, vertikal katet — igrek koordinatalar ayirmasi. Masofani o'zingiz hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [-3, -2],
                [3, -2],
                [3, 6],
              ],
            },
            { type: 'point', at: [-3, -2], label: 'A' },
            { type: 'point', at: [3, 6], label: 'B' },
            { type: 'write', text: r`3) $A(-3; -2)$, $\ B(3; 6)$`, color: BLUE },
            { type: 'write', text: r`Katetlar: $3 - (-3) = 6$, $\ 6 - (-2) = 8$` },
          ],
          check: {
            question: r`$A(-3; -2)$ va $B(3; 6)$ nuqtalar orasidagi masofa:`,
            choices: ['$14$', '$10$', r`$\sqrt{20}$`, '$8$'],
            answerIndex: 1,
            explanation: r`$AB = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
          },
        },
        {
          say: r`To'rtinchisi — romb, diagonallari o'n va yigirma to'rt. Romb diagonallari to'g'ri burchak ostida kesishadi va bir-birini teng ikkiga bo'ladi. Shuning uchun romb to'rtta to'g'ri burchakli uchburchakka bo'linadi: katetlar besh va o'n ikki, gipotenuza — romb tomoni, o'n uch. Perimetr — ellik ikki.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 6],
                [2.5, 0],
                [0, -6],
                [-2.5, 0],
              ],
            },
            { type: 'line', from: [0, 6], to: [0, -6] },
            { type: 'line', from: [-2.5, 0], to: [2.5, 0] },
            { type: 'angle', vertex: [0, 0], a: [2.5, 0], b: [0, 6] },
            {
              type: 'write',
              text: r`4) $d_1 = 10$, $\ d_2 = 24$ → katetlar $5$ va $12$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$a = \sqrt{25 + 144} = 13$, $\ P = 4 \cdot 13 = 52$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Katetlar nisbati uchga to'rt, gipotenuza yigirma. Katetlarni uch k va to'rt k deb belgilaymiz. Pifagor bo'yicha yigirma besh k kvadrat teng to'rt yuz, k — to'rt. Katetlar o'n ikki va o'n olti. Endi gipotenuzaga tushirilgan balandlik: yuzni ikki usulda yozing — katetlar orqali va gipotenuza bilan balandlik orqali.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [-4, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'line', from: [-4, -3], to: [-1.12, 0.84], color: RED },
            { type: 'point', at: [-1.12, 0.84], label: 'H' },
            { type: 'write', text: r`5) $a : b = 3 : 4$, $\ c = 20$`, color: BLUE },
            { type: 'write', text: r`$9k^2 + 16k^2 = 400$, $\ k = 4$: $\ 12$ va $16$` },
            {
              type: 'formula',
              latex: r`\frac{1}{2} \cdot 12 \cdot 16 = \frac{1}{2} \cdot 20 \cdot h`,
            },
          ],
          check: {
            question: r`Gipotenuzaga tushirilgan balandlik $h$ nechaga teng?`,
            choices: ['$10$', r`$9{,}6$`, '$12$', r`$4{,}8$`],
            answerIndex: 1,
            explanation: r`$h = \frac{ab}{c} = \frac{12 \cdot 16}{20} = \frac{192}{20} = 9{,}6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ildizni hadlab chiqarish: «$\sqrt{a^2 + b^2} = a + b$» \emph{noto'g'ri}. Tekshiruv: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$, lekin $3 + 4 = 7$. Gipotenuza katetlar yig'indisidan doim kichik (uchburchak tengsizligi).
\end{remark}
\begin{remark}[2-xato]
Katetni topishda kvadratlarni qo'shib yuborish. Kateti $9$, gipotenuzasi $15$: «$\sqrt{81 + 225} = \sqrt{306}$» \emph{noto'g'ri} — katet gipotenuzadan uzun chiqib qoldi! To'g'risi: $\sqrt{225 - 81} = \sqrt{144} = 12$.
\end{remark}
\begin{remark}[3-xato]
Teoremani istalgan uchburchakka qo'llash. Tomonlari $5$ va $7$, ular orasidagi burchak $60^\circ$ bo'lgan uchburchakda uchinchi tomon $\sqrt{25 + 49}$ \emph{emas}: Pifagor teoremasi faqat to'g'ri burchakli uchburchak uchun.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ildizni yig'indining har bir hadidan alohida chiqarish. Uch kvadrat qo'shuv to'rt kvadratning ildizi — besh, yetti emas! Gipotenuza katetlar yig'indisidan doim kichik: aks holda uchburchak yasab bo'lmasdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{a^2 + b^2} = a + b$ ✗`, color: RED },
            { type: 'write', text: r`$\sqrt{9 + 16} = 5$, $\ 3 + 4 = 7$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Katet: $\sqrt{c^2 - b^2}$ — ayiramiz!`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — katetni topishda ham kvadratlarni qo'shish. Shunda katet gipotenuzadan uzun chiqib qoladi — bu darhol xatoni ko'rsatadi. Uchinchi xato — teoremani to'g'ri burchagi yo'q uchburchakka qo'llash. Teorema faqat to'g'ri burchakli uchburchak uchun! Shuning uchun avval to'g'ri burchak qayerda ekanini aniqlang.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-4, -2],
                [3, -2],
                [-1.5, 2.33],
              ],
            },
            { type: 'angle', vertex: [-4, -2], a: [3, -2], b: [-1.5, 2.33] },
            {
              type: 'write',
              text: r`$60^\circ$ li uchburchak: $\ \sqrt{5^2 + 7^2}$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`Pifagor — faqat $90^\circ$ bo'lsa!`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'g'ri burchakli uchburchakning bir kateti to'qqiz, gipotenuzasi o'n besh. Ikkinchi katet nechaga teng? Ehtiyot bo'ling — javoblar orasida tuzoq bor.`,
          board: [{ type: 'write', text: r`$a = 9$, $\ c = 15$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`Kateti $9$, gipotenuzasi $15$ bo'lsa, ikkinchi katet:`,
            choices: [r`$\sqrt{306}$`, '$6$', '$12$', '$24$'],
            answerIndex: 2,
            explanation: r`$b = \sqrt{15^2 - 9^2} = \sqrt{225 - 81} = \sqrt{144} = 12$ (uchlik $9, 12, 15$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item To'g'ri burchakli uchburchakda: $c^2 = a^2 + b^2$ ($c$ — gipotenuza).
\item Gipotenuza: $c = \sqrt{a^2 + b^2}$; katet: $a = \sqrt{c^2 - b^2}$.
\item Teskari teorema: $a^2 + b^2 = c^2$ bo'lsa, uchburchak to'g'ri burchakli.
\item Qo'llanishlar: to'g'ri to'rtburchak diagonali, teng yonli uchburchak balandligi, romb tomoni, nuqtalar orasidagi masofa.
\item Pifagor uchliklari: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$; $\ 7, 24, 25$.
\end{itemize}
\textbf{Keyingi mavzular:} o'xshash uchburchaklar, o'tkir burchakning sinusi, kosinusi va tangensi, koordinatalar usuli.`,
      steps: [
        {
          say: r`Xulosa qilamiz. To'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlarining yig'indisiga teng. Gipotenuzani topishda kvadratlarni qo'shamiz, katetni topishda ayiramiz. Teskari teorema esa uchburchak to'g'ri burchakli ekanini tekshirishga yordam beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'formula', latex: r`c = \sqrt{a^2 + b^2},\qquad a = \sqrt{c^2 - b^2}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Uchliklar: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$` },
          ],
        },
        {
          say: r`Pifagor teoremasi geometriyaning deyarli har bir masalasida ishlaydi: diagonal, balandlik, masofa, keyinchalik esa trigonometriya va stereometriyada ham. Milliy sertifikatda u eng ko'p qo'llanadigan teorema. Mashqlarda avval to'g'ri burchakni va gipotenuzani toping. Omad!`,
          board: [
            { type: 'write', text: "Keyin: o'xshash uchburchaklar, sin, cos, tg" },
            { type: 'write', text: 'Avval: gipotenuza qayerda?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
