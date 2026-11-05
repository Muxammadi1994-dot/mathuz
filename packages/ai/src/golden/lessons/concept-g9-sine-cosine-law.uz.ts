import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 9-sinf. Tushuncha darsi: kosinuslar va sinuslar teoremalari, uchburchakni yechish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  conceptId: 'g9-sine-cosine-law',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Sinuslar va kosinuslar teoremasi',
    objectives: [
      'Kosinuslar teoremasini koordinatalar yordamida isbotlaydi',
      'Sinuslar teoremasini yuza formulasi orqali isbotlaydi va 2R bilan bog‘laydi',
      'Berilganlarga qarab qaysi teoremani qo‘llashni tanlaydi',
      'Uch tomon bo‘yicha burchakni topadi va uchburchak turini aniqlaydi',
      'Parallelogramm diagonallari va tashqi chizilgan aylana masalalarini yechadi',
    ],
    prerequisites: [
      "To'g'ri burchakli uchburchakda sin, cos",
      '0° dan 180° gacha burchaklar sinusi va kosinusi',
      'Uchburchak yuzi S = ½ab sin C',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: sinus va kosinus qiymatlari',
        goal: '0° dan 180° gacha burchaklar uchun asosiy qiymatlarni yangilash',
        keyPoints: [
          'sin 30° = cos 60° = ½',
          'cos 120° = −½, sin 120° = √3/2',
          'sin(180° − α) = sin α, cos(180° − α) = −cos α',
        ],
        exampleIdeas: ['cos 120° = −½'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Ko'lning ikki qirg'og'i",
        goal: "To'g'ri burchagi yo'q uchburchakda tomonni topish zaruratini ko'rsatish",
        keyPoints: [
          'CA = 50 m, CB = 80 m, ∠C = 60°',
          'AB ni o‘lchab bo‘lmaydi',
          'Pifagor ishlamaydi',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Burchak o‘zgarsa, tomon qanday o‘zgaradi?',
        goal: "a = 4, b = 3 tomonlar orasidagi burchakni o'zgartirib c² ni kuzatish",
        keyPoints: [
          '90°: c² = 25',
          '60°: koordinatalar bilan c² = 13',
          '25 − 13 = 12 = 2·3·4·cos 60°',
        ],
        exampleIdeas: ['120° da c² = 37 > 25'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Ikki teorema va ularning isboti',
        goal: 'Kosinuslar teoremasi (koordinatalar usuli), sinuslar teoremasi (yuzalar usuli)',
        keyPoints: [
          'c² = a² + b² − 2ab cos C',
          'C(0; 0), B(a; 0), A(b cos C; b sin C)',
          'a/sin A = b/sin B = c/sin C = 2R',
          '½ab sin C = ½bc sin A = ½ac sin B',
        ],
        exampleIdeas: ['a = 10, A = 30° → R = 10'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qaysi teoremani tanlaymiz?',
        goal: 'Berilganlar bo‘yicha teoremani tanlash; uchburchak turini aniqlash',
        keyPoints: [
          'Ikki tomon va orasidagi burchak / uch tomon → kosinuslar',
          'Tomon va qarshisidagi burchak → sinuslar',
          'cos C = (a² + b² − c²)/(2ab)',
          'c² > a² + b² → C o‘tmas',
        ],
        exampleIdeas: ['5, 6, 8 — o‘tmas burchakli'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Ko'l → uch tomon bo'yicha burchak → sinuslar teoremasi → R → parallelogramm diagonallari",
        keyPoints: [
          'CA = 50, CB = 80, C = 60°',
          'Tomonlar 7, 8, 13: eng katta burchak',
          'a = 10, A = 45°, B = 30° → b',
          'AB = 12, C = 120° → R',
          'Parallelogramm 5 va 8, burchak 60°: diagonallar',
        ],
        exampleIdeas: ['70 m', '120°', '5√2', '4√3', '7 va √129'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'O‘tmas burchakda ishora, noto‘g‘ri burchak, sinusdan burchakni topishda ikki javob, R va 2R',
        keyPoints: [
          'cos 120° = −½ → «−2ab cos C» = +ab',
          'Burchak — c qarshisidagi',
          'sin B = ½ → 30° yoki 150°',
          'a/sin A = 2R, R emas',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = 7'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Ikki teoremani jamlash',
        keyPoints: [
          'c² = a² + b² − 2ab cos C — Pifagor teoremasining umumlashmasi.',
          'a/sin A = b/sin B = c/sin C = 2R.',
          'Burchak va qarshisidagi tomon juftligi bo‘lsa — sinuslar, aks holda — kosinuslar.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$0^\circ$ dan $180^\circ$ gacha burchaklar uchun asosiy qiymatlar:
\begin{center}
\begin{tabular}{cccccc}
$\alpha$ & $30^\circ$ & $45^\circ$ & $60^\circ$ & $90^\circ$ & $120^\circ$ \\
$\sin\alpha$ & $\frac{1}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{3}}{2}$ & $1$ & $\frac{\sqrt{3}}{2}$ \\
$\cos\alpha$ & $\frac{\sqrt{3}}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{1}{2}$ & $0$ & $-\frac{1}{2}$
\end{tabular}
\end{center}
Keltirish formulalari: $\sin(180^\circ - \alpha) = \sin\alpha$, $\ \cos(180^\circ - \alpha) = -\cos\alpha$. O'tmas burchak kosinusi manfiy.`,
      steps: [
        {
          say: r`Salom! Bugun istalgan uchburchakni «yechish», ya'ni noma'lum tomon va burchaklarini topish usullarini o'rganamiz. Avval sinus va kosinus qiymatlarini eslaylik. O'ttiz gradus sinusi — yarim, oltmish gradus kosinusi ham yarim. To'qson gradusda sinus bir, kosinus nol.`,
          board: [
            { type: 'write', text: 'Asosiy qiymatlar', color: BLUE },
            { type: 'write', text: r`$\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$` },
            { type: 'write', text: r`$\sin 60^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$` },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            { type: 'write', text: r`$\sin 90^\circ = 1$, $\ \cos 90^\circ = 0$` },
          ],
        },
        {
          say: r`O'tmas burchaklar uchun keltirish formulalari bor: bir yuz sakson ayiruv alfa sinusi — alfa sinusi, kosinusi esa minus alfa kosinusi. Demak, bir yuz yigirma gradus sinusi oltmish gradus sinusiga teng, kosinusi esa manfiy. O'tmas burchak kosinusi doim manfiy — bugun bu juda muhim.`,
          board: [
            {
              type: 'formula',
              latex: r`\sin(180^\circ - \alpha) = \sin\alpha, \qquad \cos(180^\circ - \alpha) = -\cos\alpha`,
            },
            { type: 'write', text: r`$\sin 120^\circ = \frac{\sqrt{3}}{2}$` },
            { type: 'write', text: "O'tmas burchak: cos < 0", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Bir yuz yigirma gradus kosinusi nechaga teng? Keltirish formulasini qo'llang.`,
          board: [{ type: 'write', text: r`$\cos 120^\circ = \ ?$`, color: RED }],
          check: {
            question: r`$\cos 120^\circ$ nimaga teng?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ko'lning ikki qirg'og'idagi $A$ va $B$ nuqtalar orasidagi masofani to'g'ridan-to'g'ri o'lchab bo'lmaydi. Quruqlikdagi $C$ nuqtadan $CA = 50$ m, $CB = 80$ m va $\angle ACB = 60^\circ$ o'lchandi. $AB$ ni toping.
\end{example}
$ABC$ uchburchakda to'g'ri burchak yo'q — Pifagor teoremasi ishlamaydi. Ikki tomon va ular orasidagi burchak berilgan; uchburchak to'liq aniqlangan (tenglikning birinchi alomati), demak $AB$ ni hisoblash mumkin bo'lishi kerak. Buning uchun yangi teorema kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Ko'lning ikki qirg'og'ida A va B nuqtalar bor, ular orasidagi masofani suv ustidan o'lchab bo'lmaydi. Quruqlikda C nuqtani tanlaymiz: C dan A gacha ellik metr, C dan B gacha sakson metr, C dagi burchak oltmish gradus. A B qancha?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-2.5, 1.33],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-5, -3], a: [3, -3], b: [-2.5, 1.33] },
            { type: 'circle', center: [0.4, -0.6], r: 1.2 },
            { type: 'point', at: [-4.6, -0.6], label: '50' },
            { type: 'point', at: [-1, -3.8], label: '80' },
            {
              type: 'write',
              text: r`$CA = 50$ m, $\ CB = 80$ m, $\ \angle C = 60^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$AB = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Uchburchakda to'g'ri burchak yo'q — Pifagor teoremasi ishlamaydi. Lekin ikki tomon va ular orasidagi burchak ma'lum bo'lsa, uchburchak to'liq aniqlanadi — buni tenglik alomatlaridan bilamiz. Demak, uchinchi tomonni hisoblash mumkin. Faqat qanday? Bugun shu savolga javob beradigan teoremani topamiz.`,
          board: [
            { type: 'write', text: r`$\angle C \ne 90^\circ$ → Pifagor ✗`, color: RED },
            { type: 'write', text: 'Ikki tomon + orasidagi burchak → uchburchak aniq' },
            { type: 'write', text: 'Uchinchi tomon formulasi kerak!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Tomonlari $a = CB = 4$, $b = CA = 3$ bo'lgan uchburchakda ular orasidagi $C$ burchakni o'zgartiramiz va $c = AB$ ni kuzatamiz. $C$ ni koordinatalar boshiga, $B$ ni $Ox$ o'qiga joylaymiz: $C(0; 0)$, $B(4; 0)$.
\begin{itemize}
\item $\angle C = 90^\circ$: $A(0; 3)$, $\ c^2 = 16 + 9 = 25$.
\item $\angle C = 60^\circ$: $A(3\cos 60^\circ; 3\sin 60^\circ) = \left(1{,}5; \frac{3\sqrt{3}}{2}\right)$, $\ c^2 = (4 - 1{,}5)^2 + \frac{27}{4} = 6{,}25 + 6{,}75 = 13$.
\item $\angle C = 120^\circ$: $A\left(-1{,}5; \frac{3\sqrt{3}}{2}\right)$, $\ c^2 = 5{,}5^2 + 6{,}75 = 30{,}25 + 6{,}75 = 37$.
\end{itemize}
Farqlar: $25 - 13 = 12 = 2 \cdot 3 \cdot 4 \cdot \cos 60^\circ$, $\ 25 - 37 = -12 = 2 \cdot 3 \cdot 4 \cdot \cos 120^\circ$. Pifagor formulasiga $-2ab\cos C$ tuzatma qo'shilyapti.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Ikki tomonni o'zgarmas qoldiramiz: C B to'rt, C A uch. Ular orasidagi burchakni o'zgartirib, uchinchi tomonni kuzatamiz. Burchak to'qson gradus bo'lsa, Pifagor bo'yicha c kvadrat — yigirma besh. Burchak kichraysa, A nuqta B ga yaqinlashadi — c qisqaradi. Kattalashsa — c uzayadi.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-4, -3], to: [2, -3] },
            { type: 'line', from: [-4, -3], to: [-4, 1.5], color: GRAY },
            { type: 'line', from: [-4, -3], to: [-1.75, 0.9], color: BLUE },
            { type: 'line', from: [-4, -3], to: [-6.25, 0.9], color: RED },
            { type: 'line', from: [-1.75, 0.9], to: [2, -3], color: BLUE },
            { type: 'line', from: [-6.25, 0.9], to: [2, -3], color: RED },
            { type: 'point', at: [-4, -3], label: 'C' },
            { type: 'point', at: [2, -3], label: 'B' },
            { type: 'write', text: r`$90^\circ$: $\ c^2 = 9 + 16 = 25$`, color: GRAY },
            { type: 'write', text: r`$60^\circ$ — ko'k, $\ 120^\circ$ — qizil` },
          ],
        },
        {
          say: r`Oltmish gradus holini aniq hisoblaymiz. C ni koordinatalar boshiga, B ni to'rt, nol nuqtaga qo'yamiz. A nuqta uch karra oltmish gradus kosinusi va uch karra oltmish gradus sinusi — bir butun o'ndan besh va uch ildiz uchning yarmi. Masofa kvadrati: olti butun yuzdan yigirma besh qo'shuv olti butun yuzdan yetmish besh — o'n uch. Pifagor yigirma besh bergan bo'lardi, farq o'n ikki — bu aynan ikki karra uch karra to'rt karra oltmish gradus kosinusi!`,
          board: [
            {
              type: 'write',
              text: r`$C(0; 0)$, $\ B(4; 0)$, $\ A(1{,}5;\ \frac{3\sqrt{3}}{2})$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`c^2 = (4 - 1{,}5)^2 + \frac{27}{4} = 6{,}25 + 6{,}75 = 13`,
            },
            {
              type: 'write',
              text: r`$25 - 13 = 12 = 2 \cdot 3 \cdot 4 \cdot \cos 60^\circ$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi o'ylab ko'ring: burchak to'qsondan bir yuz yigirmaga o'zgarsa, c kvadrat yigirma beshga nisbatan qanday bo'ladi? Chizmadagi qizil uchburchakka va bir yuz yigirma gradus kosinusining ishorasiga qarang.`,
          board: [{ type: 'write', text: r`$\angle C = 120^\circ$: $\ c^2$ va $25$?`, color: RED }],
          check: {
            question: r`$a = 4$, $b = 3$, $\angle C = 120^\circ$ bo'lsa, $c^2$ haqida nima to'g'ri?`,
            choices: [r`$c^2 > 25$`, r`$c^2 = 13$`, r`$13 < c^2 < 25$`, r`$c^2 < 13$`],
            answerIndex: 0,
            explanation: r`O'tmas burchakda $\cos C < 0$, tuzatma $-2ab\cos C = +12$: $\ c^2 = 25 + 12 = 37 > 25$. Chizmada ham qizil $AB$ eng uzun.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[kosinuslar teoremasi]
Uchburchak tomonining kvadrati qolgan ikki tomon kvadratlari yig'indisidan shu tomonlar bilan ular orasidagi burchak kosinusining ikkilangan ko'paytmasini ayirilganiga teng:
\[ c^2 = a^2 + b^2 - 2ab\cos C. \]
\end{theorem}
\begin{proof}
$C(0; 0)$, $B(a; 0)$ deb olamiz; $A$ nuqta $C$ dan $b$ masofada, $CB$ nur bilan $C$ burchak hosil qiladi: $A(b\cos C;\ b\sin C)$. Masofa formulasi bo'yicha
\[ c^2 = (a - b\cos C)^2 + (b\sin C)^2 = a^2 - 2ab\cos C + b^2(\cos^2 C + \sin^2 C) = a^2 + b^2 - 2ab\cos C. \]
\end{proof}
$C = 90^\circ$ da $\cos C = 0$ va Pifagor teoremasi hosil bo'ladi.
\begin{theorem}[sinuslar teoremasi]
Uchburchak tomonlari qarshisidagi burchaklar sinuslariga proporsional:
\[ \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R, \]
bu yerda $R$ — tashqi chizilgan aylana radiusi.
\end{theorem}
\begin{proof}
Yuzni uch usulda yozamiz: $S = \frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A = \frac{1}{2}ac\sin B$. Hammasini $\frac{1}{2}abc$ ga bo'lamiz: $\frac{\sin C}{c} = \frac{\sin A}{a} = \frac{\sin B}{b}$. Nisbat $2R$ ga tengligi: $BD$ diametr o'tkazsak, $\angle D = \angle A$ (bir yoyga tiralgan), $\triangle BCD$ to'g'ri burchakli va $a = BC = 2R\sin A$.
\end{proof}`,
      steps: [
        {
          say: r`Topganimizni teorema qilib yozamiz. Uchburchak tomonining kvadrati qolgan ikki tomon kvadratlari yig'indisidan ikki a b karra ular orasidagi burchak kosinusini ayirilganiga teng. Bu — kosinuslar teoremasi. To'g'ri burchakda kosinus nol — va biz Pifagor teoremasini olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kosinuslar teoremasi', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$C = 90^\circ$: $\ c^2 = a^2 + b^2$ — Pifagor` },
          ],
        },
        {
          say: r`Isbot — xuddi kashfiyotdagidek, faqat umumiy holda. C koordinatalar boshida, B a, nol nuqtada, A — b kosinus C, b sinus C. Masofa formulasi: a ayiruv b kosinus C ning kvadrati qo'shuv b sinus C ning kvadrati. Qavsni ochamiz, b kvadrat karra kosinus kvadrat qo'shuv sinus kvadrat — bu b kvadrat. Teorema isbotlandi!`,
          board: [
            {
              type: 'write',
              text: r`$C(0; 0)$, $\ B(a; 0)$, $\ A(b\cos C;\ b\sin C)$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`c^2 = (a - b\cos C)^2 + (b\sin C)^2` },
            { type: 'formula', latex: r`= a^2 - 2ab\cos C + b^2(\cos^2 C + \sin^2 C)` },
            { type: 'formula', latex: r`= a^2 + b^2 - 2ab\cos C` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi teorema — sinuslar teoremasi: har bir tomonning qarshisidagi burchak sinusiga nisbati bir xil va u tashqi chizilgan aylananing diametriga teng. Isbot yuza orqali: yuzni uch xil yozamiz — yarim a b sinus C, yarim b c sinus A, yarim a c sinus B. Hammasini yarim a b c ga bo'lsak, sinus C ning c ga nisbati sinus A ning a ga nisbatiga teng chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sinuslar teoremasi', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
            { type: 'circle', center: [0, -3], r: 3 },
            {
              type: 'polygon',
              points: [
                [-1.03, -0.18],
                [-2.6, -4.5],
                [2.6, -4.5],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'formula',
              latex: r`\frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A = \frac{1}{2}ac\sin B`,
            },
          ],
        },
        {
          say: r`Endi siz: uchburchakda a tomon o'n, uning qarshisidagi A burchak o'ttiz gradus. Tashqi chizilgan aylana radiusini toping. Diqqat: teorema ikki R ni beradi!`,
          board: [
            { type: 'write', text: r`$a = 10$, $\ \angle A = 30^\circ$: $\ R = \ ?$`, color: RED },
          ],
          check: {
            question: r`$a = 10$, $\angle A = 30^\circ$ bo'lsa, tashqi chizilgan aylana radiusi $R$:`,
            choices: ['$10$', '$20$', '$5$', r`$5\sqrt{3}$`],
            answerIndex: 0,
            explanation: r`$2R = \frac{a}{\sin A} = \frac{10}{\frac{1}{2}} = 20$, demak $R = 10$. $\ 20$ — bu diametr.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[qaysi teorema?]
\begin{itemize}
\item Ikki tomon va ular orasidagi burchak berilgan — uchinchi tomon: \textbf{kosinuslar teoremasi}.
\item Uch tomon berilgan — burchak: kosinuslar teoremasidan $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$.
\item Tomon va uning qarshisidagi burchak (hamda yana bitta element) berilgan: \textbf{sinuslar teoremasi}.
\end{itemize}
\end{rule}
\begin{rule}[uchburchak turi]
$c$ — eng katta tomon. $c^2 < a^2 + b^2$ — o'tkir burchakli; $c^2 = a^2 + b^2$ — to'g'ri burchakli; $c^2 > a^2 + b^2$ — o'tmas burchakli. Sababi: $\cos C$ ning ishorasi $a^2 + b^2 - c^2$ ning ishorasi bilan bir xil.
\end{rule}`,
      steps: [
        {
          say: r`Endi usul: qaysi teoremani qachon tanlaymiz? Ikki tomon va ular orasidagi burchak berilsa, yoki uchala tomon berilsa — kosinuslar teoremasi. Tomon va uning qarshisidagi burchak juftligi bo'lsa — sinuslar teoremasi. Uch tomon bo'yicha burchakni topish uchun kosinuslar teoremasidan kosinusni ifodalaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qaysi teorema?', color: BLUE },
            { type: 'write', text: 'Ikki tomon + orasidagi burchak → kosinuslar' },
            { type: 'write', text: 'Uch tomon → kosinuslar:' },
            { type: 'formula', latex: r`\cos C = \frac{a^2 + b^2 - c^2}{2ab}` },
            { type: 'write', text: 'Tomon + qarshisidagi burchak → sinuslar' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu formuladan foydali xulosa: kosinusning ishorasi a kvadrat qo'shuv b kvadrat ayiruv c kvadratning ishorasi bilan bir xil. Demak, eng katta tomon kvadratini qolgan ikki tomon kvadratlari yig'indisi bilan solishtirsak, uchburchak turini burchakni hisoblamay bilamiz: kichik bo'lsa — o'tkir, teng — to'g'ri, katta — o'tmas.`,
          board: [
            { type: 'write', text: r`$c$ — eng katta tomon:`, color: BLUE },
            { type: 'write', text: r`$c^2 < a^2 + b^2$ — o'tkir burchakli` },
            { type: 'write', text: r`$c^2 = a^2 + b^2$ — to'g'ri burchakli` },
            { type: 'write', text: r`$c^2 > a^2 + b^2$ — o'tmas burchakli`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz: tomonlari besh, olti va sakkiz bo'lgan uchburchak qanday turdagi? Eng katta tomonning kvadratini qolganlarining kvadratlari yig'indisi bilan solishtiring.`,
          board: [{ type: 'write', text: r`$5,\ 6,\ 8$: qanday uchburchak?`, color: RED }],
          check: {
            question: r`Tomonlari $5$, $6$, $8$ bo'lgan uchburchak:`,
            choices: [
              "O'tkir burchakli",
              "To'g'ri burchakli",
              "O'tmas burchakli",
              "Bunday uchburchak yo'q",
            ],
            answerIndex: 2,
            explanation: r`$8^2 = 64 > 25 + 36 = 61$, demak eng katta burchak o'tmas. Uchburchak mavjud: $5 + 6 > 8$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Darsning boshidagi ko'l: $CA = 50$ m, $CB = 80$ m, $\angle C = 60^\circ$. $AB$ ni toping.
\end{example}
\begin{solution}
$AB^2 = 50^2 + 80^2 - 2 \cdot 50 \cdot 80 \cdot \frac{1}{2} = 2500 + 6400 - 4000 = 4900$, $\ AB = 70$ m.
\end{solution}
\begin{example}
Uchburchak tomonlari $7$, $8$, $13$. Uning eng katta burchagini toping.
\end{example}
\begin{solution}
Eng katta burchak eng katta tomon qarshisida: $\cos C = \frac{49 + 64 - 169}{2 \cdot 7 \cdot 8} = \frac{-56}{112} = -\frac{1}{2}$, $\ C = 120^\circ$.
\end{solution}
\begin{example}
$\triangle ABC$ da $a = 10$, $\angle A = 45^\circ$, $\angle B = 30^\circ$. $b$ ni toping.
\end{example}
\begin{solution}
$\frac{b}{\sin 30^\circ} = \frac{10}{\sin 45^\circ}$: $\ b = \frac{10 \cdot \frac{1}{2}}{\frac{\sqrt{2}}{2}} = \frac{10}{\sqrt{2}} = 5\sqrt{2}$.
\end{solution}
\begin{example}
$AB = 12$, $\angle C = 120^\circ$. Tashqi chizilgan aylana radiusini toping.
\end{example}
\begin{solution}
$2R = \frac{12}{\sin 120^\circ} = \frac{12}{\frac{\sqrt{3}}{2}} = \frac{24}{\sqrt{3}} = 8\sqrt{3}$, $\ R = 4\sqrt{3}$.
\end{solution}
\begin{example}[imtihon darajasi]
Parallelogramm tomonlari $5$ va $8$, ular orasidagi burchak $60^\circ$. Diagonallarini toping.
\end{example}
\begin{solution}
Qo'shni burchaklar $60^\circ$ va $120^\circ$. Kichik diagonal $60^\circ$ qarshisida: $d_1^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49$, $\ d_1 = 7$. Katta diagonal $120^\circ$ qarshisida: $d_2^2 = 25 + 64 + 40 = 129$, $\ d_2 = \sqrt{129}$. Tekshiruv: $d_1^2 + d_2^2 = 178 = 2(25 + 64)$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — ko'l. Ikki tomon va orasidagi burchak — kosinuslar teoremasi. Ellik kvadrat — ikki ming besh yuz, sakson kvadrat — olti ming to'rt yuz, ikki karra ellik karra sakson karra yarim — to'rt ming. Ayirma to'rt ming to'qqiz yuz, ildizi yetmish metr. Ko'lni suzib o'tmasdan o'lchadik!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $AB^2 = 50^2 + 80^2 - 2 \cdot 50 \cdot 80 \cdot \frac{1}{2}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 2500 + 6400 - 4000 = 4900$` },
            { type: 'write', text: r`$AB = 70$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: tomonlar yetti, sakkiz va o'n uch. Eng katta burchak — eng katta tomon, o'n uch qarshisida. Uch tomon berilgan — kosinus formulasi. Qirq to'qqiz qo'shuv oltmish to'rt ayiruv bir yuz oltmish to'qqiz — minus ellik olti. Maxraj — bir yuz o'n ikki. Kosinusni toping va burchakni aniqlang.`,
          board: [
            {
              type: 'formula',
              latex: r`2)\ \ \cos C = \frac{49 + 64 - 169}{2 \cdot 7 \cdot 8} = \frac{-56}{112}`,
            },
          ],
          check: {
            question: r`Tomonlari $7$, $8$, $13$ bo'lgan uchburchakning eng katta burchagi:`,
            choices: [r`$120^\circ$`, r`$60^\circ$`, r`$150^\circ$`, r`$135^\circ$`],
            answerIndex: 0,
            explanation: r`$\cos C = -\frac{56}{112} = -\frac{1}{2}$, $\ C = 120^\circ$. $\ 60^\circ$ — kosinus ishorasini yo'qotish.`,
          },
        },
        {
          say: r`Uchinchisi: a o'n, A qirq besh gradus, B o'ttiz gradus, b ni topamiz. Tomon va qarshisidagi burchak juftligi bor — sinuslar teoremasi. b ning sinus o'ttizga nisbati o'nning sinus qirq beshga nisbatiga teng. b — besh ildiz ikki. To'rtinchisi: A B o'n ikki, C bir yuz yigirma gradus. Ikki R — o'n ikkini ildiz uchning yarmiga bo'lish, sakkiz ildiz uch. R — to'rt ildiz uch.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ b = \frac{a\sin B}{\sin A} = \frac{10 \cdot \frac{1}{2}}{\frac{\sqrt{2}}{2}} = \frac{10}{\sqrt{2}} = 5\sqrt{2}`,
            },
            {
              type: 'formula',
              latex: r`4)\ \ 2R = \frac{12}{\sin 120^\circ} = \frac{24}{\sqrt{3}} = 8\sqrt{3}, \quad R = 4\sqrt{3}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Parallelogramm tomonlari besh va sakkiz, burchagi oltmish gradus. Har bir diagonal uni ikki uchburchakka bo'ladi. Kichik diagonal B D oltmish gradusli burchak qarshisida, katta diagonal A C esa bir yuz yigirma gradusli burchak qarshisida yotadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [3, -2],
                [5.5, 2.33],
                [-2.5, 2.33],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [3, -2], to: [-2.5, 2.33], color: RED },
            { type: 'line', from: [-5, -2], to: [5.5, 2.33], color: BLUE },
            { type: 'angle', vertex: [-5, -2], a: [3, -2], b: [-2.5, 2.33] },
            {
              type: 'write',
              text: r`5) $AB = 8$, $\ AD = 5$, $\ \angle A = 60^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$BD^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \cos 60^\circ$` },
          ],
        },
        {
          say: r`Kichik diagonalni hisoblang. Katta diagonal uchun esa bir yuz yigirma gradus kosinusi minus yarim — u yerda ayirish qo'shishga aylanadi va yuz yigirma to'qqizning ildizi chiqadi.`,
          board: [{ type: 'write', text: r`$BD = \ ?$, $\ AC^2 = 89 + 40 = 129$`, color: RED }],
          check: {
            question: r`Parallelogrammning kichik diagonali $BD$:`,
            choices: ['$7$', r`$\sqrt{129}$`, r`$\sqrt{89}$`, '$13$'],
            answerIndex: 0,
            explanation: r`$BD^2 = 25 + 64 - 40 = 49$, $\ BD = 7$. $\ \sqrt{129}$ — katta diagonal; $\ \sqrt{89}$ — Pifagor teoremasini noto'g'ri qo'llash.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
O'tmas burchakda ishorani yo'qotish. $a = 3$, $b = 5$, $C = 120^\circ$: $\cos 120^\circ = -\frac{1}{2}$, shuning uchun $c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 34 + 15 = 49$, $\ c = 7$. «$34 - 15 = 19$» \emph{noto'g'ri}.
\end{remark}
\begin{remark}[2-xato]
Formulaga noto'g'ri burchakni qo'yish: $c^2 = a^2 + b^2 - 2ab\cos C$ da $C$ — $a$ va $b$ orasidagi, ya'ni $c$ \emph{qarshisidagi} burchak.
\end{remark}
\begin{remark}[3-xato]
Sinuslar teoremasidan burchakni topishda bitta javob bilan cheklanish: $\sin B = \frac{1}{2}$ bo'lsa, $B = 30^\circ$ yoki $B = 150^\circ$. Ikkinchisini burchaklar yig'indisi ($< 180^\circ$) va «katta tomon qarshisida katta burchak» qoidasi bilan tekshiring.
\end{remark}
\begin{remark}[4-xato]
$\frac{a}{\sin A} = R$ deb yozish. To'g'risi: $\frac{a}{\sin A} = 2R$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng ko'p uchraydigani — o'tmas burchakda ishorani yo'qotish. Bir yuz yigirma gradus kosinusi minus yarim, shuning uchun «minus ikki a b kosinus C» plyusga aylanadi: tomon uzayadi. Ikkinchi xato — formulaga boshqa burchakni qo'yish. C — doim a va b orasidagi, ya'ni topilayotgan c tomon qarshisidagi burchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$C = 120^\circ$: $\ -2ab\cos C = +ab$`, color: GREEN },
            { type: 'write', text: r`$c^2 = 9 + 25 - 15$ ✗`, color: RED },
            { type: 'write', text: r`$C$ — $c$ qarshisidagi burchak!`, color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Uchinchi xato — sinusdan burchakni topishda bitta javobga shoshilish. Sinus yarimga teng bo'lsa, burchak o'ttiz gradus ham, bir yuz ellik gradus ham bo'lishi mumkin — sinuslar bir xil. Ikkinchi javob mos keladimi, burchaklar yig'indisi bilan tekshiring. To'rtinchi xato — ikki R o'rniga R deb yozish.`,
          board: [
            {
              type: 'write',
              text: r`$\sin B = \frac{1}{2}$ → $B = 30^\circ$ yoki $150^\circ$`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{a}{\sin A} = 2R$, $\ R$ emas!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. a uch, b besh, ular orasidagi C burchak bir yuz yigirma gradus. Uchinchi tomonni toping. Javoblar orasida ishorani yo'qotgan kishining javobi ham bor!`,
          board: [
            {
              type: 'write',
              text: r`$a = 3$, $\ b = 5$, $\ \angle C = 120^\circ$: $\ c = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$a = 3$, $b = 5$, $\angle C = 120^\circ$ bo'lsa, $c$ nimaga teng?`,
            choices: ['$7$', r`$\sqrt{19}$`, '$8$', r`$\sqrt{34}$`],
            answerIndex: 0,
            explanation: r`$c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 34 + 15 = 49$, $\ c = 7$. $\ \sqrt{19}$ — ishorani yo'qotish, $\sqrt{34}$ — Pifagor teoremasini qo'llash.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Kosinuslar teoremasi: $c^2 = a^2 + b^2 - 2ab\cos C$; $\ \cos C = \frac{a^2 + b^2 - c^2}{2ab}$.
\item Sinuslar teoremasi: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
\item Ikki tomon va orasidagi burchak yoki uch tomon — kosinuslar; tomon va qarshisidagi burchak — sinuslar.
\item $c$ — eng katta tomon: $c^2 \vee a^2 + b^2$ uchburchak turini aniqlaydi.
\item O'tmas burchakda $\cos C < 0$: tuzatma qo'shiladi.
\end{itemize}
\textbf{Keyingi mavzular:} uchburchak yuzi formulalari (Geron formulasi), muntazam ko'pburchaklar, vektorlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kosinuslar teoremasi — Pifagor teoremasining hamma uchburchaklar uchun umumlashmasi: ikki tomon va orasidagi burchak bo'yicha uchinchi tomonni, uch tomon bo'yicha burchakni beradi. Sinuslar teoremasi tomonlarni qarshisidagi burchaklar bilan va tashqi chizilgan aylana bilan bog'laydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu ikki teorema bilan istalgan uchburchakni yechish mumkin: geodeziya, navigatsiya, qurilish — hammasi shunga asoslanadi. Milliy sertifikatda ular deyarli har bir geometriya variantida bor. Mashqlarda avval chizma chizing va qaysi burchak qaysi tomon qarshisida ekanini belgilang. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: Geron formulasi, muntazam ko‘pburchaklar' },
            { type: 'write', text: 'Burchak qaysi tomon qarshisida? — belgilang', color: GREEN },
          ],
        },
      ],
    },
  ],
};
