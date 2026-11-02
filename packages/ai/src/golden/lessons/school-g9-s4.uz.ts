import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Vektor: kesma va uchidagi ikki chiziqcha (strelka). */
const arrow = (from: P, to: P, color?: string) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const h = 0.6;
  const side = (s: number): P => [
    round(to[0] - h * (ux * Math.cos(0.45) - s * uy * Math.sin(0.45))),
    round(to[1] - h * (uy * Math.cos(0.45) + s * ux * Math.sin(0.45))),
  ];
  return [
    { type: 'line' as const, from, to, color },
    { type: 'line' as const, from: side(1), to, color },
    { type: 'line' as const, from: side(-1), to, color },
  ];
};
/** Radiusi 4 bo'lgan aylanaga ichki chizilgan muntazam n-burchak uchlari. */
const ngon = (n: number, R = 4): P[] =>
  Array.from({ length: n }, (_, i) => [
    round(R * Math.cos((2 * Math.PI * i) / n)),
    round(R * Math.sin((2 * Math.PI * i) / n)),
  ]);

/** 9-sinf. Vektorlar, sinuslar va kosinuslar teoremalari, muntazam ko'pburchaklar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Vektorlar va uchburchaklarni yechish',
    objectives: [
      "Vektor koordinatalari va uzunligini topa oladi, vektorlarni qo'sha oladi va songa ko'paytira oladi",
      "Skalyar ko'paytma yordamida vektorlar orasidagi burchakni topa oladi",
      'Kosinuslar teoremasini vektorlar orqali isbotlab, uni uchburchakni yechishda qo‘llay oladi',
      'Sinuslar teoremasi va S = ½ab·sin C formulasidan foydalana oladi',
      "Muntazam ko'pburchakning burchaklari, tomoni va yuzini hisoblay oladi",
    ],
    prerequisites: [
      "To'g'ri burchakli uchburchakda sinus va kosinus",
      'Pifagor teoremasi',
      'Koordinatalar tekisligida ikki nuqta orasidagi masofa',
      "Ko'pburchak ichki burchaklari yig'indisi",
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: sinus, kosinus va masofa',
        goal: "Darsga kerak bo'ladigan trigonometrik qiymatlar va masofa formulasini yangilash",
        keyPoints: [
          "To'g'ri burchakli uchburchakda sin = qarshi katet / gipotenuza, cos = yopishgan katet / gipotenuza",
          'sin 30° = 1/2, sin 60° = √3/2, cos 60° = 1/2, cos 120° = −1/2',
          'Ikki nuqta orasidagi masofa formulasi',
        ],
        exampleIdeas: ['A(1;2), B(4;6) → AB = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Pifagor ishlamaganda',
        goal: "To'g'ri burchakli bo'lmagan uchburchakda tomonni topish ehtiyojini ko'rsatish",
        keyPoints: [
          'Ikki yo‘l: 3 km va 5 km, orasidagi burchak 120°',
          'Uchburchak to‘g‘ri burchakli emas — Pifagor teoremasi yaramaydi',
          'Yangi vosita kerak: vektorlar va kosinuslar teoremasi',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = ?'],
      },
      {
        id: 'vectors',
        kind: 'define',
        title: 'Vektor va u bilan amallar',
        goal: "Vektor, uning koordinatalari, uzunligi, yig'indisi va skalyar ko'paytmasini kiritish",
        keyPoints: [
          "Vektor — yo'nalishga ega kesma; AB = (x₂ − x₁; y₂ − y₁): oxiri minus boshi",
          '|a| = √(a₁² + a₂²)',
          "Yig'indi (uchburchak qoidasi) va songa ko'paytirish koordinatalar bo'yicha",
          "Skalyar ko'paytma: a·b = |a||b|cos φ = a₁b₁ + a₂b₂; a ⊥ b ⇔ a·b = 0",
        ],
        exampleIdeas: ['AB = (3;4), |AB| = 5', 'a = (3;1), b = (1;3), a + b = (4;4)', 'a·b = 6'],
      },
      {
        id: 'laws',
        kind: 'theorem',
        title: 'Kosinuslar va sinuslar teoremalari',
        goal: 'Kosinuslar teoremasini vektorlar orqali isbotlash, sinuslar teoremasi va yuza formulasini berish',
        keyPoints: [
          'AB = CB − CA; kvadratga oshirib c² = a² + b² − 2ab cos C',
          'C = 90° da Pifagor teoremasi chiqadi',
          'a/sin A = b/sin B = c/sin C = 2R',
          'S = ½ ab sin C',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = 7'],
      },
      {
        id: 'polygons',
        kind: 'discover',
        title: "Muntazam ko'pburchaklar",
        goal: "Muntazam ko'pburchak burchaklari, tomoni va radiuslar orasidagi bog'lanishni topish",
        keyPoints: [
          'Ichki burchak 180°(n − 2)/n, tashqi burchak 360°/n',
          'Markaziy uchburchakdan: a = 2R sin(180°/n)',
          'Oltiburchakda a = R, yuza S = (3√3/2)a²',
          'Diagonallar soni n(n − 3)/2',
        ],
        exampleIdeas: ['Ichki burchak 150° → n = 12', 'oltiburchak, a = 6 → S = 54√3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Uchburchakni yechish algoritmi',
        goal: "Berilgan ma'lumotga qarab qaysi teoremani qo'llashni tanlash",
        keyPoints: [
          'Ikki tomon va orasidagi burchak → kosinuslar teoremasi',
          'Uch tomon → kosinuslar teoremasidan burchak',
          'Tomon va ikki burchak → sinuslar teoremasi',
          'cos C < 0 bo‘lsa, C o‘tmas',
        ],
        exampleIdeas: ['5, 7, 8 → 7 qarshisidagi burchak 60°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: vektor uzunligi → vektorlar burchagi → uch tomon → sinuslar teoremasi → |a + b|',
        keyPoints: [
          'Vektorlar orasidagi burchak skalyar ko‘paytma orqali',
          'Uch tomon bo‘yicha burchak va yuza',
          'Sinuslar teoremasi bilan tomon topish',
          "Imtihon: |a + b| ni kosinuslar teoremasi ko'rinishidagi formula bilan topish",
        ],
        exampleIdeas: [
          'a = (1;2), b = (3;1) → φ = 45°',
          '5, 7, 8 → 60°, S = 10√3',
          'A = 45°, B = 60°, a = 6√2 → b = 6√3',
          '|a| = 3, |b| = 5, φ = 120° → |a + b| = √19',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'ri yo'lni mustahkamlash",
        keyPoints: [
          'cos 120° ning minus ishorasini unutish',
          '|a + b| = |a| + |b| deb yozish',
          'Vektor koordinatasini «boshi minus oxiri» deb olish',
          'Diagonallar sonini 2 ga bo‘lmaslik',
        ],
        exampleIdeas: ['3, 5, 120°: c² = 19 emas, 49', 'oltiburchakda 9 ta diagonal, 18 emas'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy formulalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Vektor koordinatalari «oxiri minus boshi» bilan topiladi, amallar koordinatalar bo'yicha bajariladi, skalyar ko'paytma esa a₁b₁ + a₂b₂ = |a||b|cos φ ga teng.",
          'Kosinuslar teoremasi c² = a² + b² − 2ab cos C va sinuslar teoremasi a/sin A = 2R istalgan uchburchakni yechishga imkon beradi.',
          'Muntazam n-burchakning ichki burchagi 180°(n − 2)/n, tomoni esa markaziy uchburchakdan a = 2R sin(180°/n) formula bilan topiladi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To'g'ri burchakli uchburchakda o'tkir burchakning \textbf{sinusi} — qarshisidagi katetning gipotenuzaga nisbati, \textbf{kosinusi} — yopishgan katetning gipotenuzaga nisbati.
\begin{property}
\[ \sin 30^\circ = \frac{1}{2}, \quad \sin 45^\circ = \frac{\sqrt{2}}{2}, \quad \sin 60^\circ = \frac{\sqrt{3}}{2}, \quad \cos 60^\circ = \frac{1}{2}. \]
O'tmas burchaklar uchun: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$; masalan, $\cos 120^\circ = -\frac{1}{2}$, $\sin 120^\circ = \frac{\sqrt{3}}{2}$.
\end{property}
$A(x_1; y_1)$ va $B(x_2; y_2)$ nuqtalar orasidagi masofa:
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\begin{example}
$A(1; 2)$, $B(4; 6)$: $AB = \sqrt{3^2 + 4^2} = 5$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun geometriyaning ikki kuchli vositasi — vektorlar va uchburchakni yechish teoremalari bilan ishlaymiz. Avval sinus va kosinusni eslaymiz: to'g'ri burchakli uchburchakda sinus — qarshi katetning gipotenuzaga nisbati, kosinus — yopishgan katetning gipotenuzaga nisbati.`,
          board: [
            { type: 'write', text: 'Eslaymiz', color: BLUE },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \sin 60^\circ = \frac{\sqrt{3}}{2}$`,
            },
            {
              type: 'write',
              text: r`$\cos 60^\circ = \frac{1}{2}$, $\ \cos 120^\circ = -\frac{1}{2}$`,
            },
            { type: 'write', text: r`$\sin(180^\circ - \alpha) = \sin\alpha$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qarang, $120^\circ$ ning kosinusi manfiy — bu bugun juda muhim bo'ladi. Endi masofa formulasini eslaymiz. $A(1; 2)$ va $B(4; 6)$ nuqtalar orasidagi masofa qancha? Koordinatalar ayirmasini kvadratga oshirib qo'shamiz.`,
          board: [
            { type: 'write', text: r`$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$` },
            { type: 'write', text: r`$A(1; 2)$, $\ B(4; 6)$, $\ AB = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`$A(1; 2)$ va $B(4; 6)$ nuqtalar orasidagi masofa nechaga teng?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$25$'],
            answerIndex: 0,
            explanation: r`$AB = \sqrt{(4-1)^2 + (6-2)^2} = \sqrt{9 + 16} = 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Chorrahadan ikki to'g'ri yo'l $120^\circ$ burchak ostida chiqadi. Birinchi yo'ldan $3$ km, ikkinchisidan $5$ km yurilgan nuqtalar orasidagi to'g'ri masofa qancha?
\end{example}
Uchburchakning ikki tomoni $a = 3$, $b = 5$ va ular orasidagi burchak $C = 120^\circ$ ma'lum. Uchburchak to'g'ri burchakli emas, shuning uchun Pifagor teoremasi to'g'ridan-to'g'ri yaramaydi. Bizga istalgan uchburchakda ishlaydigan formula kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Chorrahadan ikki yo'l $120^\circ$ burchak ostida ajraladi. Bir yo'ldan 3 kilometr, ikkinchisidan 5 kilometr yurdik. Bu ikki nuqta orasidagi to'g'ri masofa qancha? Qarang, doskada uchburchak hosil bo'ldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Chorraha masalasi', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [2, -3],
                [-3.5, 1.33],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-1, -3], a: [2, -3], b: [-3.5, 1.33] },
            { type: 'write', text: r`$CB = a = 3$, $\ CA = b = 5$, $\ \angle C = 120^\circ$` },
          ],
        },
        {
          say: r`Siz qanday o'ylaysiz, Pifagor teoremasi yordam beradimi? Yo'q, chunki uchburchakda to'g'ri burchak yo'q. Bizga istalgan uchburchakda ishlaydigan formula kerak. Uni topish uchun avval yangi vosita — vektorlarni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$AB = c = \ ?$`, color: RED },
            { type: 'write', text: r`$\angle C \ne 90^\circ$ — Pifagor yaramaydi`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. vectors (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Vektor} — yo'nalishga ega kesma. $A$ — boshi, $B$ — oxiri bo'lgan vektor $\vec{AB}$ kabi belgilanadi. $A(x_1; y_1)$, $B(x_2; y_2)$ bo'lsa,
\[ \vec{AB} = (x_2 - x_1;\ y_2 - y_1), \qquad |\vec{AB}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\end{definition}
\begin{rule}
$\vec a = (a_1; a_2)$, $\vec b = (b_1; b_2)$ bo'lsa, amallar koordinatalar bo'yicha bajariladi:
\[ \vec a + \vec b = (a_1 + b_1;\ a_2 + b_2), \qquad k\vec a = (ka_1;\ ka_2). \]
Geometrik ma'nosi — \emph{uchburchak qoidasi}: $\vec b$ ning boshi $\vec a$ ning oxiriga qo'yiladi, yig'indi $\vec a$ ning boshidan $\vec b$ ning oxiriga boradi.
\end{rule}
\begin{definition}
$\vec a$ va $\vec b$ ning \textbf{skalyar ko'paytmasi}: $\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\varphi$, bunda $\varphi$ — vektorlar orasidagi burchak. Koordinatalarda: $\vec a \cdot \vec b = a_1 b_1 + a_2 b_2$.
\end{definition}
\begin{property}
$\vec a \cdot \vec a = |\vec a|^2$; $\ \vec a \perp \vec b \iff \vec a \cdot \vec b = 0$; $\ \cos\varphi = \frac{\vec a \cdot \vec b}{|\vec a|\,|\vec b|}$.
\end{property}`,
      steps: [
        {
          say: r`Vektor — bu yo'nalishga ega kesma: uning boshi va oxiri bor. Fizikada kuch yoki tezlik aynan shunday: faqat kattaligi emas, yo'nalishi ham muhim. Qarang, $A(1; 2)$ dan $B(4; 6)$ ga strelka chizdim — bu $\vec{AB}$ vektor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Vektor — yo'nalishga ega kesma", color: BLUE },
            { type: 'axes' },
            ...arrow([1, 2], [4, 6], RED),
            { type: 'point', at: [1, 2], label: 'A' },
            { type: 'point', at: [4, 6], label: 'B' },
          ],
        },
        {
          say: r`Vektor koordinatalari: oxirining koordinatalaridan boshining koordinatalari ayiriladi. $\vec{AB} = (4 - 1;\ 6 - 2) = (3; 4)$. Uzunligi — xuddi masofa kabi: $\sqrt{9 + 16} = 5$. Qoidani eslab qoling: oxiri minus boshi!`,
          board: [
            { type: 'formula', latex: r`\vec{AB} = (x_2 - x_1;\ y_2 - y_1)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\vec{AB} = (4 - 1;\ 6 - 2) = (3; 4)$` },
            { type: 'write', text: r`$|\vec{AB}| = \sqrt{3^2 + 4^2} = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Vektorlarni qo'shish — uchburchak qoidasi: ikkinchi vektorning boshini birinchisining oxiriga qo'yamiz. $\vec a = (3; 1)$, $\vec b = (1; 3)$ bo'lsa, yig'indi koordinatalar bo'yicha: $(4; 4)$. Doskada yashil strelka — aynan shu yig'indi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            ...arrow([0, 0], [3, 1], BLUE),
            ...arrow([3, 1], [4, 4], RED),
            ...arrow([0, 0], [4, 4], GREEN),
            { type: 'write', text: r`$\vec a + \vec b = (a_1 + b_1;\ a_2 + b_2)$` },
            { type: 'write', text: r`$(3; 1) + (1; 3) = (4; 4)$`, color: GREEN },
            { type: 'write', text: r`$k\vec a = (ka_1;\ ka_2)$` },
          ],
        },
        {
          say: r`Eng muhim amal — skalyar ko'paytma. U son bo'ladi: uzunliklar ko'paytmasi marta orasidagi burchak kosinusi. Koordinatalarda esa oddiy: mos koordinatalar ko'paytmalarining yig'indisi. Agar skalyar ko'paytma nolga teng bo'lsa, vektorlar perpendikulyar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Skalyar ko'paytma", color: BLUE },
            {
              type: 'formula',
              latex: r`\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\varphi = a_1 b_1 + a_2 b_2`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\vec a \perp \vec b \iff \vec a \cdot \vec b = 0$` },
            { type: 'write', text: r`$\vec a \cdot \vec a = |\vec a|^2$` },
          ],
          check: {
            question: r`$\vec a = (2; -3)$ va $\vec b = (6; 4)$ vektorlar uchun qaysi gap to'g'ri?`,
            choices: [
              r`$\vec a \cdot \vec b = 0$, vektorlar perpendikulyar`,
              r`$\vec a \cdot \vec b = 24$`,
              r`$\vec a \cdot \vec b = (12; -12)$`,
            ],
            answerIndex: 0,
            explanation: r`$2 \cdot 6 + (-3) \cdot 4 = 12 - 12 = 0$, demak $\vec a \perp \vec b$. Skalyar ko'paytma — vektor emas, son.`,
          },
        },
      ],
    },
    /* 4. laws (theorem) */
    {
      materialLatex: r`\begin{theorem}[kosinuslar teoremasi]
$ABC$ uchburchakda $BC = a$, $CA = b$, $AB = c$ bo'lsa,
\[ c^2 = a^2 + b^2 - 2ab\cos C. \]
\end{theorem}
\begin{proof}
$\vec{CA} = \vec b$, $\vec{CB} = \vec a$ belgilaymiz. U holda $\vec{AB} = \vec{CB} - \vec{CA} = \vec a - \vec b$. Kvadratga oshiramiz (skalyar kvadrat):
\[ c^2 = |\vec a - \vec b|^2 = \vec a \cdot \vec a - 2\,\vec a \cdot \vec b + \vec b \cdot \vec b = a^2 - 2ab\cos C + b^2. \]
\end{proof}
\begin{remark}
$C = 90^\circ$ da $\cos C = 0$ va teorema Pifagor teoremasiga aylanadi. Teoremadan burchakni ham topish mumkin: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$. $\cos C < 0$ bo'lsa, $C$ — o'tmas burchak.
\end{remark}
\begin{theorem}[sinuslar teoremasi]
Uchburchak tomonlari qarshisidagi burchaklar sinuslariga proporsional:
\[ \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R, \]
bunda $R$ — tashqi chizilgan aylana radiusi.
\end{theorem}
\begin{property}
Uchburchak yuzi: $S = \frac{1}{2} ab \sin C$.
\end{property}
\begin{example}
Chorraha masalasi: $c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 49$, $c = 7$ km.
\end{example}`,
      steps: [
        {
          say: r`Endi vektorlar yordamida asosiy teoremani isbotlaymiz. $C$ uchdan ikki vektor chiqaramiz: $\vec{CB} = \vec a$ va $\vec{CA} = \vec b$. Qarang, $\vec{AB}$ vektor — bu ularning ayirmasi: $\vec a - \vec b$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Isbot', color: BLUE },
            ...arrow([-1, -3], [2, -3], BLUE),
            ...arrow([-1, -3], [-3.5, 1.33], BLUE),
            ...arrow([-3.5, 1.33], [2, -3], RED),
            { type: 'point', at: [-1, -3], label: 'C' },
            { type: 'point', at: [2, -3], label: 'B' },
            { type: 'point', at: [-3.5, 1.33], label: 'A' },
            { type: 'write', text: r`$\vec{AB} = \vec{CB} - \vec{CA} = \vec a - \vec b$` },
          ],
        },
        {
          say: r`Endi tenglikni skalyar kvadratga oshiramiz — qavsni xuddi algebradagidek ochamiz. Vektorning skalyar kvadrati uning uzunligi kvadratiga teng, $\vec a \cdot \vec b$ esa $ab\cos C$. Natijada kosinuslar teoremasi hosil bo'ladi!`,
          board: [
            { type: 'write', text: r`$c^2 = |\vec a - \vec b|^2$` },
            {
              type: 'write',
              text: r`$= \vec a \cdot \vec a - 2\,\vec a \cdot \vec b + \vec b \cdot \vec b$`,
            },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qarang, burchak to'g'ri bo'lsa, kosinus nol va bu Pifagor teoremasi! Demak kosinuslar teoremasi — Pifagorning umumlashmasi. Endi chorraha masalasini yechamiz: $120^\circ$ ning kosinusi minus yarim, shuning uchun minus ishora plyusga aylanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$C = 90^\circ$: $\ c^2 = a^2 + b^2$ — Pifagor!` },
            {
              type: 'write',
              text: r`$c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$c^2 = 34 + 15 = 49$` },
            { type: 'write', text: r`$c = 7$ km`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Uchburchakda $a = 5$, $b = 8$, $C = 60^\circ$. $c$ nimaga teng?`,
            choices: ['$7$', r`$\sqrt{129}$`, r`$\sqrt{89}$`, '$13$'],
            answerIndex: 0,
            explanation: r`$c^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 89 - 40 = 49$, $c = 7$.`,
          },
        },
        {
          say: r`Ikkinchi teorema — sinuslar teoremasi: har bir tomonni o'zining qarshisidagi burchak sinusiga bo'lsak, bir xil son chiqadi, u tashqi aylana diametriga teng. Yana bir foydali formula — yuza: ikki tomon ko'paytmasining yarmi marta ular orasidagi burchak sinusi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sinuslar teoremasi', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Yuza:', color: BLUE },
            { type: 'formula', latex: r`S = \frac{1}{2} ab \sin C` },
          ],
        },
      ],
    },
    /* 5. polygons (discover) */
    {
      materialLatex: r`\begin{definition}
Barcha tomonlari va barcha burchaklari teng bo'lgan qavariq ko'pburchak \textbf{muntazam ko'pburchak} deyiladi.
\end{definition}
\begin{property}
Muntazam $n$-burchakda:
\begin{itemize}
\item ichki burchak $\frac{180^\circ(n - 2)}{n}$, tashqi burchak $\frac{360^\circ}{n}$ (tashqi burchaklar yig'indisi doim $360^\circ$);
\item diagonallar soni $\frac{n(n - 3)}{2}$;
\item unga tashqi va ichki aylana chizish mumkin, markazlari ustma-ust tushadi.
\end{itemize}
\end{property}
\begin{theorem}
Muntazam $n$-burchakning tomoni $a$ va tashqi aylana radiusi $R$ uchun $a = 2R\sin\frac{180^\circ}{n}$.
\end{theorem}
\begin{proof}
Markaz $O$ ni ikki qo'shni uch bilan tutashtiramiz: yon tomonlari $R$, uchidagi burchagi $\frac{360^\circ}{n}$ bo'lgan teng yonli uchburchak hosil bo'ladi. $O$ dan tomonga tushirilgan balandlik uni teng ikkiga bo'ladi: $\frac{a}{2} = R\sin\frac{180^\circ}{n}$.
\end{proof}
Xususiy hollar: teng tomonli uchburchakda $a = R\sqrt{3}$, kvadratda $a = R\sqrt{2}$, muntazam oltiburchakda $a = R$ ($\sin 30^\circ = \frac{1}{2}$). Oltiburchak oltita teng tomonli uchburchakdan iborat, shuning uchun $S = 6 \cdot \frac{\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{2} a^2$.`,
      steps: [
        {
          say: r`Endi teoremalarimiz muntazam ko'pburchaklarda qanday ishlashini kashf qilamiz. Muntazam ko'pburchakda hamma tomonlar va hamma burchaklar teng. Ichki burchaklar yig'indisi $180^\circ(n - 2)$, demak bitta burchak shu sonning $n$ dan biri. Tashqi burchaklar yig'indisi esa har doim $360^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Muntazam $n$-burchak', color: BLUE },
            {
              type: 'formula',
              latex: r`\alpha_{\text{ichki}} = \frac{180^\circ(n - 2)}{n}, \qquad \alpha_{\text{tashqi}} = \frac{360^\circ}{n}`,
            },
            { type: 'write', text: r`Diagonallar: $\frac{n(n - 3)}{2}$` },
          ],
          check: {
            question: r`Muntazam ko'pburchakning ichki burchagi $150^\circ$. Uning nechta tomoni bor?`,
            choices: ['$12$', '$10$', '$15$', '$6$'],
            answerIndex: 0,
            explanation: r`Tashqi burchak $180^\circ - 150^\circ = 30^\circ$, $n = \frac{360^\circ}{30^\circ} = 12$.`,
          },
        },
        {
          say: r`Muntazam oltiburchakni aylanaga ichki chizamiz. Markazni ikki qo'shni uch bilan tutashtirsak, teng yonli uchburchak hosil bo'ladi: yon tomonlari $R$, uchidagi burchak $\frac{360^\circ}{n}$. Uning yarmidan $\frac{a}{2} = R\sin\frac{180^\circ}{n}$ kelib chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'polygon', points: ngon(6), labels: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
            { type: 'line', from: [0, 0], to: ngon(6)[1]!, color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`$a = 2R\sin\frac{180^\circ}{n}$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Oltiburchak uchun $n = 6$: $\sin 30^\circ = \frac{1}{2}$, demak $a = R$! Ya'ni oltiburchak oltita teng tomonli uchburchakdan tuzilgan. Shundan yuza formulasi chiqadi: oltita $\frac{\sqrt{3}}{4}a^2$ — bu $\frac{3\sqrt{3}}{2}a^2$.`,
          board: [
            { type: 'write', text: r`$n = 6$: $\ a = 2R \cdot \frac{1}{2} = R$`, color: GREEN },
            {
              type: 'formula',
              latex: r`S_6 = 6 \cdot \frac{\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{2} a^2`,
            },
            { type: 'write', text: r`$n = 3$: $a = R\sqrt{3}$; $\ n = 4$: $a = R\sqrt{2}$` },
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[uchburchakni yechish]
\begin{enumerate}
\item Ikki tomon va ular orasidagi burchak berilgan bo'lsa — uchinchi tomonni \textbf{kosinuslar teoremasi} bilan topamiz.
\item Uch tomon berilgan bo'lsa — burchakni $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$ formuladan topamiz.
\item Bir tomon va ikki burchak berilgan bo'lsa — uchinchi burchak $180^\circ$ dan ayirib topiladi, tomonlar \textbf{sinuslar teoremasi} bilan.
\item Tomon har doim o'zining \emph{qarshisidagi} burchak bilan juftlanadi.
\end{enumerate}
\end{rule}
\begin{remark}
Uchburchakning eng katta burchagi eng katta tomon qarshisida yotadi. Agar $a^2 + b^2 < c^2$ bo'lsa, $C$ o'tmas burchak, $a^2 + b^2 = c^2$ bo'lsa to'g'ri, $a^2 + b^2 > c^2$ bo'lsa o'tkir.
\end{remark}`,
      steps: [
        {
          say: r`Endi qaysi teoremani qachon ishlatishni tartibga solamiz. Ikki tomon va orasidagi burchak — kosinuslar teoremasi. Uch tomon berilsa — yana kosinuslar teoremasi, faqat undan kosinusni ifodalaymiz. Tomon va ikki burchak berilsa — sinuslar teoremasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uchburchakni yechish', color: BLUE },
            { type: 'write', text: '1) 2 tomon + orasidagi burchak → kosinuslar' },
            { type: 'write', text: '2) 3 tomon → kosinuslar (burchak uchun)' },
            { type: 'formula', latex: r`\cos C = \frac{a^2 + b^2 - c^2}{2ab}` },
            { type: 'write', text: '3) tomon + 2 burchak → sinuslar' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bitta foydali xulosa: kosinusning ishorasi burchak turini aytadi. Agar $a^2 + b^2 < c^2$ bo'lsa, kosinus manfiy va burchak o'tmas. Tekshirib ko'ring: tomonlari 4, 5 va 7 bo'lgan uchburchak qanday?`,
          board: [
            { type: 'write', text: r`$a^2 + b^2 < c^2 \Rightarrow C$ — o'tmas`, color: RED },
            { type: 'write', text: r`$a^2 + b^2 = c^2 \Rightarrow C = 90^\circ$` },
            { type: 'write', text: r`$a^2 + b^2 > c^2 \Rightarrow C$ — o'tkir` },
          ],
          check: {
            question: 'Tomonlari $4$, $5$ va $7$ bo‘lgan uchburchak qanday?',
            choices: ["O'tmas burchakli", "To'g'ri burchakli", "O'tkir burchakli"],
            answerIndex: 0,
            explanation: r`$4^2 + 5^2 = 41 < 49 = 7^2$, demak eng katta burchakning kosinusi manfiy — u o'tmas.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$\vec a = (1; 2)$ va $\vec b = (3; 1)$ vektorlar orasidagi burchakni toping.
\end{example}
\begin{solution}
$\vec a \cdot \vec b = 1 \cdot 3 + 2 \cdot 1 = 5$, $|\vec a| = \sqrt{5}$, $|\vec b| = \sqrt{10}$.
\[ \cos\varphi = \frac{5}{\sqrt{5}\cdot\sqrt{10}} = \frac{5}{\sqrt{50}} = \frac{5}{5\sqrt{2}} = \frac{\sqrt{2}}{2}, \qquad \varphi = 45^\circ. \]
\end{solution}
\begin{example}
Uchburchak tomonlari $5$, $7$, $8$. Uzunligi $7$ bo'lgan tomon qarshisidagi burchakni va uchburchak yuzini toping.
\end{example}
\begin{solution}
$\cos\beta = \frac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$, $\beta = 60^\circ$. $S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \sin 60^\circ = 20 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$.
\end{solution}
\begin{example}
$ABC$ uchburchakda $\angle A = 45^\circ$, $\angle B = 60^\circ$, $BC = a = 6\sqrt{2}$. $AC = b$ tomonni va $R$ ni toping.
\end{example}
\begin{solution}
\[ b = \frac{a\sin B}{\sin A} = \frac{6\sqrt{2} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 6\sqrt{3}, \qquad 2R = \frac{a}{\sin A} = \frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 12, \ R = 6. \]
\end{solution}
\begin{example}[imtihon darajasi]
$|\vec a| = 3$, $|\vec b| = 5$, ular orasidagi burchak $120^\circ$. $|\vec a + \vec b|$ ni toping.
\end{example}
\begin{solution}
\[ |\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2 = 9 + 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) + 25 = 19, \qquad |\vec a + \vec b| = \sqrt{19}. \]
\end{solution}
\begin{example}[imtihon darajasi]
Muntazam oltiburchakning tomoni $6$. Uning yuzini va eng katta diagonalini toping.
\end{example}
\begin{solution}
$S = \frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$. Eng katta diagonal markazdan o'tadi va $2R = 2a = 12$ ga teng.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: $\vec a = (1; 2)$ va $\vec b = (3; 1)$ orasidagi burchak. Skalyar ko'paytmani koordinatalar bo'yicha hisoblaymiz — besh. Uzunliklar ildiz besh va ildiz o'n. Kosinus ularning nisbati.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\vec a = (1; 2)$, $\vec b = (3; 1)$, $\ \varphi = \ ?$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\vec a \cdot \vec b = 1 \cdot 3 + 2 \cdot 1 = 5$` },
            { type: 'write', text: r`$|\vec a| = \sqrt{5}$, $\ |\vec b| = \sqrt{10}$` },
            { type: 'write', text: r`$\cos\varphi = \frac{5}{\sqrt{50}} = \frac{\sqrt{2}}{2}$` },
            { type: 'write', text: r`$\varphi = 45^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi misol: tomonlari 5, 7 va 8. Yettining qarshisidagi burchakni topamiz — kosinusni ifodalaymiz. Suratda $25 + 64 - 49 = 40$, maxrajda 80. Kosinus yarimga teng, demak burchak $60^\circ$. Yuzani esa ikki tomon va sinus bilan topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $a = 5$, $c = 8$, $b = 7$, $\ \beta = \ ?$`, color: BLUE },
            {
              type: 'write',
              text: r`$\cos\beta = \frac{25 + 64 - 49}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$`,
            },
            { type: 'write', text: r`$\beta = 60^\circ$`, color: GREEN },
            {
              type: 'write',
              text: r`$S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — sinuslar teoremasi. $\angle A = 45^\circ$, $\angle B = 60^\circ$, $a = 6\sqrt{2}$. $b$ tomon $B$ burchak qarshisida, $a$ esa $A$ qarshisida — juftlarni to'g'ri tanlaymiz. Proporsiyadan $b = 6\sqrt{3}$ chiqadi.`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{b}{\sin 60^\circ} = \frac{6\sqrt{2}}{\sin 45^\circ}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$b = \frac{6\sqrt{2} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 6\sqrt{3}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Shu uchburchakda tashqi chizilgan aylana radiusi $R$ nechaga teng?`,
            choices: ['$6$', '$12$', r`$6\sqrt{2}$`, '$3$'],
            answerIndex: 0,
            explanation: r`$2R = \frac{a}{\sin A} = \frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 12$, demak $R = 6$.`,
          },
        },
        {
          say: r`Endi imtihon darajasi: $|\vec a| = 3$, $|\vec b| = 5$, orasidagi burchak $120^\circ$. Yig'indi uzunligini topish uchun uni kvadratga oshiramiz. Skalyar ko'paytma $3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$, ya'ni minus 7,5. Natija ildiz o'n to'qqiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $|\vec a| = 3$, $|\vec b| = 5$, $\varphi = 120^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2$`,
            },
            {
              type: 'write',
              text: r`$= 9 + 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) + 25 = 19$`,
            },
            { type: 'write', text: r`$|\vec a + \vec b| = \sqrt{19}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Oxirgi misol: tomoni 6 bo'lgan muntazam oltiburchak. Yuza formulasiga qo'yamiz: $\frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$. Eng katta diagonal markazdan o'tadi, u ikki radiusga, ya'ni ikki tomonga teng — 12.`,
          board: [
            { type: 'write', text: r`5) Oltiburchak, $a = 6$`, color: BLUE },
            {
              type: 'write',
              text: r`$S = \frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$d_{\max} = 2R = 2a = 12$`, color: GREEN },
          ],
          check: {
            question: r`$|\vec a| = 2$, $|\vec b| = 3$, orasidagi burchak $60^\circ$. $|\vec a - \vec b|$ nimaga teng?`,
            choices: [r`$\sqrt{7}$`, r`$\sqrt{19}$`, '$1$', r`$\sqrt{13}$`],
            answerIndex: 0,
            explanation: r`$|\vec a - \vec b|^2 = 4 - 2 \cdot 2 \cdot 3 \cdot \frac{1}{2} + 9 = 7$, demak $\sqrt{7}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\cos 120^\circ$ ning ishorasini unutish. $a = 3$, $b = 5$, $C = 120^\circ$ da $c^2 = 9 + 25 - 15 = 19$ deb yozish noto'g'ri: $-2ab\cos C = -30 \cdot \left(-\frac{1}{2}\right) = +15$, demak $c^2 = 49$.
\end{remark}
\begin{remark}[2-xato]
$|\vec a + \vec b| = |\vec a| + |\vec b|$ deb yozish. Bu faqat bir xil yo'nalishdagi vektorlar uchun to'g'ri; umumiy holda $|\vec a + \vec b| \le |\vec a| + |\vec b|$ (uchburchak tengsizligi).
\end{remark}
\begin{remark}[3-xato]
Vektor koordinatalarini «boshi minus oxiri» deb olish: $A(1; 2)$, $B(4; 6)$ da $\vec{AB} = (3; 4)$, $(-3; -4)$ esa $\vec{BA}$.
\end{remark}
\begin{remark}[4-xato]
Diagonallar sonini $n(n - 3)$ deb olish: har bir diagonal ikki marta sanaladi, shuning uchun $2$ ga bo'lish kerak. Oltiburchakda $\frac{6 \cdot 3}{2} = 9$ ta diagonal.
\end{remark}`,
      steps: [
        {
          say: r`Endi eng ko'p uchraydigan xatolar. Birinchisi — ishora. $120^\circ$ ning kosinusi manfiy, shuning uchun formuladagi minus plyusga aylanadi. Kimdir $c^2 = 9 + 25 - 15 = 19$ deb yozadi — bu noto'g'ri, to'g'risi 49. Mantiqan ham tekshiring: o'tmas burchak qarshisidagi tomon eng uzun bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$c^2 = 9 + 25 - 15 = 19$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$-2ab\cos 120^\circ = -30 \cdot \left(-\frac{1}{2}\right) = +15$`,
            },
            { type: 'write', text: r`$c^2 = 9 + 25 + 15 = 49$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: yig'indi uzunligini uzunliklar yig'indisi deb olish. Agar shunday bo'lganda, oldingi misolda 8 chiqardi, aslida ildiz o'n to'qqiz, taxminan 4,4. Uchinchisi — koordinatalarni teskari ayirish: oxiri minus boshi, aksincha emas.`,
          board: [
            { type: 'write', text: r`$|\vec a + \vec b| = |\vec a| + |\vec b|$ ✗`, color: RED },
            { type: 'write', text: r`$|\vec a + \vec b| \le |\vec a| + |\vec b|$ ✓`, color: GREEN },
            { type: 'write', text: r`$\vec{AB}$: oxiri $-$ boshi, $\ \vec{BA} = -\vec{AB}$` },
          ],
        },
        {
          say: r`To'rtinchi xato ko'pburchaklarda: diagonallar sonini ikkiga bo'lishni unutish. Har bir uchdan $n - 3$ ta diagonal chiqadi, lekin har bir diagonal ikki uchda sanaladi. Qani, tekshiring: oltiburchakda nechta diagonal bor?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n(n - 3)$ ✗ $\quad \frac{n(n - 3)}{2}$ ✓`, color: RED },
            { type: 'polygon', points: ngon(6), labels: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[2]!, color: BLUE },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[3]!, color: BLUE },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[4]!, color: BLUE },
          ],
          check: {
            question: 'Muntazam oltiburchakda nechta diagonal bor?',
            choices: ['$9$', '$18$', '$6$', '$12$'],
            answerIndex: 0,
            explanation: r`$\frac{6 \cdot (6 - 3)}{2} = \frac{18}{2} = 9$: har bir uchdan $3$ ta, lekin har biri ikki marta sanaladi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\vec{AB} = (x_2 - x_1;\ y_2 - y_1)$; amallar koordinatalar bo'yicha; $\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 = |\vec a|\,|\vec b|\cos\varphi$.
\item Kosinuslar teoremasi: $c^2 = a^2 + b^2 - 2ab\cos C$; sinuslar teoremasi: $\frac{a}{\sin A} = 2R$; yuza $S = \frac{1}{2} ab\sin C$.
\item Muntazam $n$-burchak: ichki burchak $\frac{180^\circ(n - 2)}{n}$, $a = 2R\sin\frac{180^\circ}{n}$, oltiburchakda $a = R$.
\end{itemize}
\textbf{Keyingi mavzular:} trigonometrik funksiyalar (istalgan burchak sinusi va kosinusi), fazodagi vektorlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Vektor koordinatalari «oxiri minus boshi», amallar koordinatalar bo'yicha. Skalyar ko'paytma burchakni topishga yordam beradi va undan kosinuslar teoremasi chiqadi. Sinuslar teoremasi esa tomonlarni qarshisidagi burchaklar bilan bog'laydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`$\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 = |\vec a|\,|\vec b|\cos\varphi$`,
            },
            { type: 'write', text: r`$c^2 = a^2 + b^2 - 2ab\cos C$` },
            { type: 'write', text: r`$\frac{a}{\sin A} = 2R$, $\ S = \frac{1}{2}ab\sin C$` },
            { type: 'write', text: r`$a_n = 2R\sin\frac{180^\circ}{n}$`, color: GRAY },
          ],
        },
        {
          say: r`Endi istalgan uchburchakni «yecha olasiz»: qaysi ma'lumot berilganiga qarab teoremani tanlang va ishoralarga e'tibor bering. Keyingi sinfda burchaklar $180^\circ$ dan ham katta bo'ladi — trigonometrik funksiyalarni o'rganamiz. Uy vazifasida omad!`,
          board: [
            { type: 'write', text: "Ma'lumot → teorema → ishora!", color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: trigonometrik funksiyalar' },
          ],
        },
      ],
    },
  ],
};
