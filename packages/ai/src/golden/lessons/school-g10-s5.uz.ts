import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Fazodagi nuqtaning doskadagi tasviri (kabinet proyeksiya): Ox — bizga qarab, chapga-pastga, qisqartirilgan. */
const pr = (x: number, y: number, z: number): P => [-1 + y - 0.5 * x, -2 + z - 0.5 * x];
const ln = (a: P, b: P, color?: string) => ({ type: 'line' as const, from: a, to: b, color });
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

/** Perspektivadagi uch o'lchovli koordinatalar sistemasi. */
const axes3d = (len = 6) => [
  ln(pr(-2, 0, 0), pr(0, 0, 0), GRAY),
  ln(pr(0, -2, 0), pr(0, 0, 0), GRAY),
  ln(pr(0, 0, -2), pr(0, 0, 0), GRAY),
  ln(pr(0, 0, 0), pr(len, 0, 0)),
  ln(pr(0, 0, 0), pr(0, len, 0)),
  ln(pr(0, 0, 0), pr(0, 0, len)),
  pt(pr(len, 0, 0), 'x'),
  pt(pr(0, len, 0), 'y'),
  pt(pr(0, 0, len), 'z'),
  pt(pr(0, 0, 0), 'O'),
];

/** a×b×c parallelepiped (bir uchi O da) — nuqta koordinatalarini ko'rsatish uchun. */
const box = (a: number, b: number, c: number) => {
  const v = (x: number, y: number, z: number) => pr(x * a, y * b, z * c);
  const e: [number, number, number, number, number, number][] = [
    [1, 0, 0, 1, 1, 0],
    [0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1],
    [0, 1, 0, 0, 1, 1],
    [0, 0, 1, 1, 0, 1],
    [0, 0, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1],
  ];
  return e.map(([x1, y1, z1, x2, y2, z2]) => ln(v(x1, y1, z1), v(x2, y2, z2), GRAY));
};

/** Kub ABCDA₁B₁C₁D₁ (qirrasi 1, chizmada 4 birlik): A — koordinata boshi, AB — Ox, AD — Oy, AA₁ — Oz. */
const C: Record<string, [number, number, number]> = {
  A: [0, 0, 0],
  B: [1, 0, 0],
  C: [1, 1, 0],
  D: [0, 1, 0],
  A1: [0, 0, 1],
  B1: [1, 0, 1],
  C1: [1, 1, 1],
  D1: [0, 1, 1],
};
const cv = (k: string): P => {
  const [x, y, z] = C[k]!;
  return pr(4 * x, 4 * y, 4 * z);
};
const ce = (a: string, b: string, color?: string) => ln(cv(a), cv(b), color);
const NAMES: Record<string, string> = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  A1: 'A₁',
  B1: 'B₁',
  C1: 'C₁',
  D1: 'D₁',
};
/** A uchidagi qirralar (o'qlar ustida) orqada — kulrang. */
const cube = () => [
  ln(cv('B'), pr(6, 0, 0), GRAY),
  ln(cv('D'), pr(0, 6, 0), GRAY),
  ln(cv('A1'), pr(0, 0, 6), GRAY),
  pt(pr(6, 0, 0), 'x'),
  pt(pr(0, 6, 0), 'y'),
  pt(pr(0, 0, 6), 'z'),
  ...[
    ['B', 'C'],
    ['C', 'D'],
    ['B', 'B1'],
    ['C', 'C1'],
    ['D', 'D1'],
    ['A1', 'B1'],
    ['B1', 'C1'],
    ['C1', 'D1'],
    ['D1', 'A1'],
  ].map(([a, b]) => ce(a!, b!)),
  ...[
    ['A', 'B'],
    ['A', 'D'],
    ['A', 'A1'],
  ].map(([a, b]) => ce(a!, b!, GRAY)),
  ...Object.keys(C).map((k) => pt(cv(k), NAMES[k]!)),
];

/** 10-sinf. Fazoda koordinatalar va vektorlar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s5',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Fazoda koordinatalar va vektorlar',
    objectives: [
      "Fazoda to'g'ri burchakli koordinatalar sistemasini chiza oladi va nuqta koordinatalarini aniqlay oladi",
      'Vektor koordinatalarini, uning uzunligini, ikki nuqta orasidagi masofani va kesma o‘rtasini topa oladi',
      "Skalyar ko'paytma yordamida vektorlar orasidagi burchakni topa oladi va perpendikulyarlikni tekshira oladi",
      'Tekislik tenglamasidan normal vektorni va nuqtadan tekislikkacha masofani topa oladi',
      'Koordinata usuli bilan kubdagi burchak va masofa masalalarini yecha oladi',
    ],
    prerequisites: [
      'Tekislikda vektorlar va koordinatalar (9-sinf)',
      'Pifagor teoremasi',
      'Fazoda perpendikulyarlik, kub elementlari',
      "Skalyar ko'paytma (tekislikda)",
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Tekislikdan fazoga',
        goal: 'Tekislikdagi koordinata formulalarini eslash',
        keyPoints: [
          'Tekislikda nuqta ikki koordinata bilan beriladi',
          '|AB| = √((x₂−x₁)² + (y₂−y₁)²)',
          'Vektor koordinatalari: oxiri minus boshi',
        ],
        exampleIdeas: ['A(1; 1), B(4; 5) → |AB| = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Hiylasiz yechiladigan masala',
        goal: "Kubdagi ayqash diagonallar orasidagi burchak — koordinatalar zarurligini ko'rsatish",
        keyPoints: [
          'AB₁ va BC₁ — ayqash to‘g‘ri chiziqlar',
          'Sintetik yechim parallel ko‘chirish hiylasini talab qiladi',
          'Koordinata usuli — hisoblash bilan',
        ],
        exampleIdeas: ['Kubda AB₁ va BC₁ orasidagi burchak'],
      },
      {
        id: 'system',
        kind: 'define',
        title: 'Fazoda koordinatalar sistemasi',
        goal: "Uch o'q, koordinata tekisliklari, nuqta koordinatalari",
        keyPoints: [
          'Ox, Oy, Oz — o‘zaro perpendikulyar uchta o‘q',
          'A(x; y; z): nuqtadan koordinata tekisliklarigacha «yo‘l»',
          'Oxy tekislikda z = 0, Oz o‘qda x = y = 0',
        ],
        exampleIdeas: ['A(2; 4; 3) — parallelepiped uchi'],
      },
      {
        id: 'formulas',
        kind: 'theorem',
        title: 'Vektor, masofa, kesma o‘rtasi',
        goal: 'Fazodagi asosiy koordinata formulalarini keltirib chiqarish',
        keyPoints: [
          'AB vektor = (x₂−x₁; y₂−y₁; z₂−z₁)',
          '|OA|² = x² + y² + z² — Pifagor ikki marta',
          'Kesma o‘rtasi — koordinatalar o‘rta arifmetigi',
        ],
        exampleIdeas: ['A(2; 3; 6) → |OA| = 7'],
      },
      {
        id: 'dot',
        kind: 'theorem',
        title: "Skalyar ko'paytma va burchak",
        goal: "Skalyar ko'paytma formulasi, burchak kosinusi, perpendikulyarlik sharti",
        keyPoints: [
          'a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cos φ',
          'cos φ = a·b / (|a||b|)',
          'a ⊥ b ⇔ a·b = 0',
        ],
        exampleIdeas: ['(1; 2; 3) va (4; −5; 2) — perpendikulyar'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Koordinata usuli va tekislik tenglamasi',
        goal: 'Kubni koordinatalar sistemasiga joylashtirish, normal vektor, nuqtadan tekislikkacha masofa',
        keyPoints: [
          'Sistema qulay uchga joylashtiriladi',
          'ax + by + cz + d = 0 — normal vektor (a; b; c)',
          'd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)',
        ],
        exampleIdeas: ['3x − y + 4z − 5 = 0 → n(3; −1; 4)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Masofa → perpendikulyarlik → o‘tmas burchak → kubda burchak → kubda masofa',
        keyPoints: [
          'Masofa va kesma o‘rtasi',
          'Parametrni perpendikulyarlik shartidan topish',
          'Manfiy kosinus — o‘tmas burchak',
          'Kubda ayqash chiziqlar orasidagi burchak',
          'Kubda nuqtadan tekislikkacha masofa',
        ],
        exampleIdeas: [
          'A(1; 2; −1), B(3; −2; 3) → |AB| = 6, M(2; 0; 1)',
          'a(2; m; −1) ⊥ b(3; 1; 4) → m = −2',
          'a(1; 0; 1), b(−1; 1; 0) → 120°',
          'Kubda AB₁ va BC₁ → 60°',
          'Qirrasi 2 kubda d(A; (A₁BD)) = 2√3/3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib chiqish",
        keyPoints: [
          'Vektorni «boshi minus oxiri» deb topish',
          'z koordinatani unutish',
          "To'g'ri chiziqlar orasidagi burchak uchun manfiy kosinusdan o'tmas burchak olish",
        ],
        exampleIdeas: ['cos φ = −1/2: vektorlar orasida 120°, chiziqlar orasida 60°'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy formulalarni jamlash',
        keyPoints: [
          "Fazoda nuqta uchta koordinata bilan beriladi, vektor koordinatalari oxiri koordinatalaridan boshi koordinatalarini ayirib topiladi, uzunligi esa uchta kvadrat yig'indisining ildizi.",
          "Skalyar ko'paytma a₁b₁ + a₂b₂ + a₃b₃ ga teng: u nolga teng bo'lsa vektorlar perpendikulyar, aks holda cos φ = a·b / (|a||b|) burchakni beradi.",
          'Koordinata usulida figura qulay joylashtiriladi va stereometrik masala hisoblashga keltiriladi: ax + by + cz + d = 0 tekislikning normali (a; b; c), nuqtadan tekislikkacha masofa |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`9-sinfda tekislikda koordinatalar va vektorlar bilan ishlagan edik. $A(x_1;y_1)$, $B(x_2;y_2)$ bo'lsa:
\[\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1),\qquad |AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.\]
\begin{remark}
Vektor koordinatalari doim \textbf{oxiri koordinatalaridan boshi koordinatalarini} ayirib topiladi. Masofa formulasi esa Pifagor teoremasining o'zi.
\end{remark}
Bugun xuddi shu g'oyalarni fazoga — uch o'lchovli dunyoga olib chiqamiz.`,
      steps: [
        {
          say: r`Salom! Bugun stereometriyaga yangi, juda kuchli qurol qo'shamiz — koordinatalarni. Avval tekislikni eslaymiz: nuqta ikki son bilan beriladi, vektor koordinatalari esa oxiridan boshini ayirib topiladi. Masofa formulasi — bu Pifagor teoremasi.`,
          board: [
            { type: 'write', text: 'Tekislikda (9-sinf):', color: BLUE },
            { type: 'write', text: r`$A(x_1;y_1)$, $B(x_2;y_2)$` },
            { type: 'write', text: r`$\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1)$` },
            { type: 'formula', latex: r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bitta tez mashq bilan qo'lni qizdiramiz. $A(1;1)$ va $B(4;5)$ nuqtalar orasidagi masofani toping. Ayirmalar 3 va 4 — tanish uchburchak, shunday emasmi?`,
          board: [
            { type: 'write', text: r`$A(1;1)$, $B(4;5)$: $\overrightarrow{AB}=(3;4)$` },
            { type: 'write', text: r`$|AB|=\sqrt{9+16}=\ ?$`, color: RED },
          ],
          check: {
            question: r`$A(1;1)$ va $B(4;5)$ nuqtalar orasidagi masofa nechaga teng?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$25$'],
            answerIndex: 0,
            explanation: r`$\sqrt{3^2+4^2}=\sqrt{25}=5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$ABCDA_1B_1C_1D_1$ kubda $AB_1$ va $BC_1$ yoq diagonallari orasidagi burchakni toping.
\end{example}
\begin{remark}
$AB_1$ va $BC_1$ — ayqash to'g'ri chiziqlar. Sintetik yechimda $BC_1$ ni $AD_1$ ga parallel ko'chirish va $AB_1D_1$ teng tomonli uchburchakni ko'rish kerak. Koordinata usuli esa hech qanday hiylasiz, faqat hisoblash bilan javob beradi — buni darsda ko'ramiz.
\end{remark}`,
      steps: [
        {
          say: r`Endi bir masala. Kubda ikkita yoq diagonali: $AB_1$ va $BC_1$. Ular ayqash — kesishmaydi va bir tekislikda yotmaydi. Ular orasidagi burchak nechaga teng? Rasmga qarab taxmin qilish qiyin, to'g'rimi?`,
          board: [{ type: 'newPage' }, ...cube(), ce('A', 'B1', RED), ce('B', 'C1', BLUE)],
        },
        {
          say: r`Sintetik yo'l bor, lekin u hiyla talab qiladi: $BC_1$ ni parallel ko'chirib $AD_1$ ga keltirish kerak. Har doim ham bunday hiyla topilavermaydi. Bugun shunday usul o'rganamizki, bu masala oddiy hisoblashga aylanadi — koordinata usuli.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AB_1$ va $BC_1$ — ayqash`, color: BLUE },
            { type: 'write', text: 'Sintetik: parallel ko‘chirish hiylasi' },
            { type: 'write', text: 'Koordinatalar: faqat hisoblash!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. system (define) */
    {
      materialLatex: r`\begin{definition}
Fazoda umumiy $O$ nuqtada kesishuvchi, o'zaro perpendikulyar uchta o'q — $Ox$ (abssissalar), $Oy$ (ordinatalar) va $Oz$ (applikatalar) o'qi — \textbf{to'g'ri burchakli koordinatalar sistemasi} deyiladi. $Oxy$, $Oyz$, $Oxz$ — \textbf{koordinata tekisliklari}.
\end{definition}
\begin{definition}
$A$ nuqtadan $Oyz$, $Oxz$, $Oxy$ tekisliklariga parallel tekisliklar o'tkazamiz; ular o'qlarni $x$, $y$, $z$ sonlarga mos nuqtalarda kesadi. $(x;y;z)$ — $A$ nuqtaning \textbf{koordinatalari}: $A(x;y;z)$.
\end{definition}
\begin{property}
\begin{itemize}
\item $Oxy$ tekislikdagi nuqtalarda $z=0$, $Oxz$ da $y=0$, $Oyz$ da $x=0$.
\item $Ox$ o'qidagi nuqtalar $(x;0;0)$, $Oy$ dagi $(0;y;0)$, $Oz$ dagi $(0;0;z)$.
\end{itemize}
\end{property}
\begin{remark}
Chizmada $Oy$ va $Oz$ o'qlari odatdagidek gorizontal va vertikal chiziladi, $Ox$ o'qi esa «bizga qarab» qiya va qisqartirilgan holda chiziladi (perspektiva).
\end{remark}`,
      steps: [
        {
          say: r`Fazoda bitta nuqtani aniqlash uchun uchta son kerak: xonada siz qayerda turganingizni ikkita devorgacha masofa va poldan balandlik aniqlaydi. Shuning uchun uchta o'zaro perpendikulyar o'q olamiz: $Ox$, $Oy$ va $Oz$. Qarang, $Ox$ o'qi bizga qarab qiya chiziladi — bu perspektiva.`,
          board: [{ type: 'newPage' }, ...axes3d(6)],
        },
        {
          say: r`Endi $A(2;4;3)$ nuqtani yasaymiz. $O$ dan $x$ o'qi bo'ylab 2, keyin $y$ ga parallel 4 yuramiz — $Oxy$ tekislikdagi $A'$ nuqtaga keldik. So'ng 3 birlik yuqoriga. Aslida $A$ — qirralari 2, 4, 3 bo'lgan parallelepipedning uchi.`,
          board: [
            { type: 'newPage' },
            ...axes3d(6),
            ...box(2, 4, 3),
            ln(pr(2, 4, 0), pr(2, 4, 3), RED),
            pt(pr(2, 4, 0), "A'"),
            pt(pr(2, 4, 3), 'A(2; 4; 3)'),
            pt(pr(2, 0, 0), '2'),
            pt(pr(0, 4, 0), '4'),
            pt(pr(0, 0, 3), '3'),
          ],
        },
        {
          say: r`Muhim xossalar: $Oxy$ tekislikdagi nuqtalarning applikatasi nol, $Oz$ o'qidagi nuqtalarda esa $x$ ham, $y$ ham nol. Masalan, $A'$ — $A$ ning $Oxy$ ga proyeksiyasi — $(2;4;0)$. Tekshirib ko'ring: qaysi nuqta $Oy$ o'qida yotadi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$Oxy$: $z=0$, $\ Oxz$: $y=0$, $\ Oyz$: $x=0$`, color: BLUE },
            { type: 'write', text: r`$Ox$: $(x;0;0)$, $\ Oy$: $(0;y;0)$, $\ Oz$: $(0;0;z)$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$A(2;4;3) \to A'(2;4;0)$`, color: GREEN },
          ],
          check: {
            question: r`Qaysi nuqta $Oy$ o'qida yotadi?`,
            choices: ['$(0;-3;0)$', '$(-3;0;0)$', '$(0;0;-3)$', '$(3;-3;0)$'],
            answerIndex: 0,
            explanation: r`$Oy$ o'qidagi nuqtada $x=0$ va $z=0$. $(3;-3;0)$ esa $Oxy$ tekislikda, lekin o'qda emas.`,
          },
        },
      ],
    },
    /* 4. formulas (theorem) */
    {
      materialLatex: r`\begin{theorem}
$A(x_1;y_1;z_1)$, $B(x_2;y_2;z_2)$ bo'lsa:
\[\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1;\ z_2-z_1),\qquad |AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2},\]
$AB$ kesma o'rtasi $M\left(\frac{x_1+x_2}{2};\ \frac{y_1+y_2}{2};\ \frac{z_1+z_2}{2}\right)$.
\end{theorem}
\begin{proof}
Avval $|OA|$ ni topamiz, $A(x;y;z)$. $A'(x;y;0)$ — $A$ ning $Oxy$ ga proyeksiyasi. Tekislikdagi formula bo'yicha $OA'^2=x^2+y^2$. $AA' \perp (Oxy)$, demak $AA' \perp OA'$ va $\triangle OA'A$ to'g'ri burchakli:
\[OA^2=OA'^2+A'A^2=x^2+y^2+z^2.\]
$|AB|$ — $\overrightarrow{AB}$ vektorning uzunligi, uning koordinatalari ayirmalardan iborat, shuning uchun formula xuddi shunday.
\end{proof}
\begin{property}
Vektorlar koordinatalari bo'yicha qo'shiladi va songa ko'paytiriladi: $\vec a+\vec b=(a_1+b_1;a_2+b_2;a_3+b_3)$, $k\vec a=(ka_1;ka_2;ka_3)$; $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$.
\end{property}`,
      steps: [
        {
          say: r`Formulalar tekislikdagidek, faqat uchinchi koordinata qo'shiladi. Vektor: oxiridan boshini ayiramiz, endi uchta ayirma. Kesma o'rtasi — har bir koordinataning o'rta arifmetigi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A(x_1;y_1;z_1)$, $B(x_2;y_2;z_2)$`, color: BLUE },
            { type: 'formula', latex: r`\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1;\ z_2-z_1)` },
            {
              type: 'formula',
              latex: r`M\left(\frac{x_1+x_2}{2};\ \frac{y_1+y_2}{2};\ \frac{z_1+z_2}{2}\right)`,
            },
          ],
        },
        {
          say: r`Uzunlik formulasini isbotlaymiz — Pifagor ikki marta. $A'$ — $A$ ning poldagi soyasi. Poldagi $OA'$ uchun tekislik formulasi: $x^2+y^2$. $AA'$ vertikal, demak $OA'$ ga perpendikulyar va $OA'A$ uchburchak to'g'ri burchakli. Yana Pifagor — va $z^2$ qo'shiladi.`,
          board: [
            { type: 'newPage' },
            ...axes3d(6),
            ...box(2, 4, 3),
            ln(pr(0, 0, 0), pr(2, 4, 0), BLUE),
            ln(pr(2, 4, 0), pr(2, 4, 3), GREEN),
            ln(pr(0, 0, 0), pr(2, 4, 3), RED),
            { type: 'angle', vertex: pr(2, 4, 0), a: pr(0, 0, 0), b: pr(2, 4, 3) },
            pt(pr(2, 4, 0), "A'"),
            pt(pr(2, 4, 3), 'A'),
          ],
        },
        {
          say: r`Natija: $OA^2 = x^2+y^2+z^2$. Ikki nuqta orasidagi masofa — $\overrightarrow{AB}$ vektor uzunligi, ya'ni uchta ayirma kvadratlari yig'indisining ildizi. Sinab ko'ring: $A(2;3;6)$ nuqta koordinata boshidan qancha uzoqda?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$OA'^2=x^2+y^2$ (tekislikda)` },
            { type: 'write', text: r`$OA^2=OA'^2+A'A^2=x^2+y^2+z^2$` },
            {
              type: 'formula',
              latex: r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}`,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$A(2;3;6)$ nuqtadan koordinata boshigacha masofa nechaga teng?`,
            choices: ['$7$', '$11$', r`$\sqrt{13}$`, '$49$'],
            answerIndex: 0,
            explanation: r`$|OA|=\sqrt{4+9+36}=\sqrt{49}=7$.`,
          },
        },
      ],
    },
    /* 5. dot product (theorem) */
    {
      materialLatex: r`\begin{definition}
$\vec a$ va $\vec b$ vektorlarning \textbf{skalyar ko'paytmasi} $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi$, bunda $\varphi$ — ular orasidagi burchak ($0^\circ\le\varphi\le180^\circ$).
\end{definition}
\begin{theorem}
$\vec a(a_1;a_2;a_3)$, $\vec b(b_1;b_2;b_3)$ bo'lsa,
\[\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3,\qquad \cos\varphi=\frac{a_1b_1+a_2b_2+a_3b_3}{\sqrt{a_1^2+a_2^2+a_3^2}\cdot\sqrt{b_1^2+b_2^2+b_3^2}}.\]
\end{theorem}
\begin{proof}
$\triangle OAB$ da $\overrightarrow{OA}=\vec a$, $\overrightarrow{OB}=\vec b$, $\overrightarrow{AB}=\vec b-\vec a$. Kosinuslar teoremasi: $|\vec b-\vec a|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\varphi$. Chap tomonni koordinatalarda yozib, $\sum(b_i-a_i)^2=\sum a_i^2+\sum b_i^2-2\sum a_ib_i$ ni olamiz; solishtirsak, $|\vec a||\vec b|\cos\varphi=a_1b_1+a_2b_2+a_3b_3$.
\end{proof}
\begin{corollary}
Nolmas vektorlar uchun $\vec a\perp\vec b \iff a_1b_1+a_2b_2+a_3b_3=0$. Ishora burchak turini beradi: $\vec a\cdot\vec b>0$ — o'tkir, $\vec a\cdot\vec b<0$ — o'tmas burchak.
\end{corollary}`,
      steps: [
        {
          say: r`Endi asosiy qurol — skalyar ko'paytma. Ta'rif bo'yicha bu uzunliklar ko'paytmasi va burchak kosinusi. Koordinatalarda esa juda oddiy: mos koordinatalar ko'paytmalari yig'indisi. Isbot — kosinuslar teoremasi va qavslarni ochish, materialda to'liq yozilgan.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi` },
            { type: 'formula', latex: r`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkalasini tenglashtirsak, burchak kosinusi chiqadi. Uchta muhim xulosa: ko'paytma nol bo'lsa — vektorlar perpendikulyar, musbat bo'lsa — burchak o'tkir, manfiy bo'lsa — o'tmas. Ishorani hech qachon tashlab yubormang!`,
          board: [
            {
              type: 'formula',
              latex: r`\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}`,
            },
            { type: 'write', text: r`$\vec a\cdot\vec b=0 \iff \vec a\perp\vec b$`, color: RED },
            {
              type: 'write',
              text: r`$\vec a\cdot\vec b>0$ — o'tkir, $\ <0$ — o'tmas`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Tekshiramiz: $\vec a(1;2;3)$ va $\vec b(4;-5;2)$. Ko'paytmalarni qo'shing: $4$, keyin $-10$, keyin $6$. Natijaga qarab, bu vektorlar qanday joylashgan?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\vec a(1;2;3)$, $\ \vec b(4;-5;2)$` },
            {
              type: 'write',
              text: r`$\vec a\cdot\vec b=1\cdot4+2\cdot(-5)+3\cdot2=\ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\vec a(1;2;3)$ va $\vec b(4;-5;2)$ vektorlar orasidagi burchak qanday?`,
            choices: [r`$90^\circ$`, "O'tkir, lekin to'g'ri emas", "O'tmas", r`$0^\circ$`],
            answerIndex: 0,
            explanation: r`$4-10+6=0$, demak $\vec a\perp\vec b$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[koordinata usuli]
\begin{enumerate}
\item Figurani qulay joylashtiramiz: koordinata boshini figuraning to'g'ri burchakli uchiga, o'qlarni perpendikulyar qirralar bo'ylab.
\item Kerakli nuqtalar koordinatalarini yozamiz.
\item Burchak — skalyar ko'paytma orqali, masofa — uzunlik yoki tekislikkacha masofa formulasi orqali hisoblanadi.
\end{enumerate}
\end{rule}
\begin{theorem}
$ax+by+cz+d=0$ ($a^2+b^2+c^2\ne0$) — tekislik tenglamasi; $\vec n(a;b;c)$ — unga perpendikulyar (\textbf{normal}) vektor. $M(x_0;y_0;z_0)$ nuqtadan shu tekislikkacha masofa
\[\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.\]
\end{theorem}
\begin{remark}
To'g'ri chiziqlar orasidagi burchak $0^\circ$ dan $90^\circ$ gacha bo'ladi, shuning uchun yo'naltiruvchi vektorlar orqali hisoblaganda $\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}$ olinadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi koordinata usulining rejasi. Kubni shunday joylashtiramizki, $A$ uchi koordinata boshida, $AB$, $AD$, $AA_1$ qirralar esa o'qlar bo'ylab yotsin. Qirra 1 bo'lsa, hamma uchlarning koordinatalari faqat nol va birlardan iborat bo'ladi.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            { type: 'write', text: r`$A(0;0;0)$, $B(1;0;0)$, $D(0;1;0)$, $A_1(0;0;1)$` },
          ],
        },
        {
          say: r`Rejani yozib qo'yamiz: joylashtirish, koordinatalar, hisoblash. Yana bitta formula: $ax+by+cz+d=0$ — tekislik tenglamasi, $x$, $y$, $z$ oldidagi koeffitsiyentlar normal vektorni beradi. Nuqtadan tekislikkacha masofa — nuqtani tenglamaga qo'yib, modulni normal uzunligiga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) qulay joylashtirish', color: BLUE },
            { type: 'write', text: '2) nuqtalar koordinatalari' },
            { type: 'write', text: '3) skalyar ko‘paytma / masofa formulasi' },
            { type: 'write', text: r`$ax+by+cz+d=0 \Rightarrow \vec n(a;b;c)$`, color: RED },
            {
              type: 'formula',
              latex: r`\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Esda tuting: to'g'ri chiziqlar orasidagi burchak doim $90^\circ$ dan oshmaydi, shuning uchun u yerda kosinusni modul bilan olamiz. Kichik savol: $3x-y+4z-5=0$ tekislikning normal vektori qaysi?`,
          board: [
            {
              type: 'write',
              text: r`Chiziqlar: $\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$3x-y+4z-5=0$ tekislikning normal vektori qaysi?`,
            choices: ['$(3;-1;4)$', '$(3;1;4)$', '$(3;-1;-5)$', '$(-1;4;-5)$'],
            answerIndex: 0,
            explanation: r`Normal vektor — $x$, $y$, $z$ oldidagi koeffitsiyentlar: $(3;-1;4)$. Ozod had $-5$ normalga kirmaydi.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$A(1;2;-1)$, $B(3;-2;3)$. $|AB|$ ni va $AB$ kesma o'rtasini toping.
\end{example}
\begin{solution}
$\overrightarrow{AB}=(2;-4;4)$, $|AB|=\sqrt{4+16+16}=6$. O'rtasi $M\left(\frac{1+3}{2};\frac{2-2}{2};\frac{-1+3}{2}\right)=M(2;0;1)$.
\end{solution}
\begin{example}
$m$ ning qanday qiymatida $\vec a(2;m;-1)$ va $\vec b(3;1;4)$ perpendikulyar?
\end{example}
\begin{solution}
$\vec a\cdot\vec b=6+m-4=m+2=0$, $m=-2$.
\end{solution}
\begin{example}
$\vec a(1;0;1)$ va $\vec b(-1;1;0)$ orasidagi burchakni toping.
\end{example}
\begin{solution}
$\vec a\cdot\vec b=-1$, $|\vec a|=|\vec b|=\sqrt2$, $\cos\varphi=\frac{-1}{2}$, $\varphi=120^\circ$.
\end{solution}
\begin{example}
$ABCDA_1B_1C_1D_1$ kubda $AB_1$ va $BC_1$ to'g'ri chiziqlar orasidagi burchakni toping.
\end{example}
\begin{solution}
Qirra $1$, $A(0;0;0)$, $B(1;0;0)$, $D(0;1;0)$, $A_1(0;0;1)$. U holda $B_1(1;0;1)$, $C_1(1;1;1)$. $\overrightarrow{AB_1}=(1;0;1)$, $\overrightarrow{BC_1}=(0;1;1)$, skalyar ko'paytma $1$, uzunliklar $\sqrt2$: $\cos\varphi=\frac{1}{2}$, $\varphi=60^\circ$.
\end{solution}
\begin{example}[imtihon darajasi]
Qirrasi $2$ bo'lgan kubda $A$ uchidan $A_1BD$ tekislikkacha masofani toping.
\end{example}
\begin{solution}
$A(0;0;0)$, $B(2;0;0)$, $D(0;2;0)$, $A_1(0;0;2)$. Uchala nuqta $x+y+z-2=0$ tekislikda yotadi (tekshiring). $\rho=\frac{|0+0+0-2|}{\sqrt{1+1+1}}=\frac{2}{\sqrt3}=\frac{2\sqrt3}{3}$.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi misol — isinish. $A(1;2;-1)$, $B(3;-2;3)$. Vektor: oxiridan boshini ayiramiz — $2$, $-4$, $4$. Uzunlik: kvadratlar yig'indisi 36, ildizi 6. O'rtasi — koordinatalarning o'rta arifmetigi: $(2;0;1)$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $A(1;2;-1)$, $B(3;-2;3)$`, color: BLUE },
            { type: 'write', text: r`$\overrightarrow{AB}=(3-1;\ -2-2;\ 3+1)=(2;-4;4)$` },
            { type: 'write', text: r`$|AB|=\sqrt{4+16+16}=\sqrt{36}=6$`, color: GREEN },
            {
              type: 'write',
              text: r`$M\left(\frac{1+3}{2};\frac{2-2}{2};\frac{-1+3}{2}\right)=M(2;0;1)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi: $\vec a(2;m;-1)$ va $\vec b(3;1;4)$ perpendikulyar bo'lishi uchun $m$ qanday bo'lishi kerak? Perpendikulyar — demak skalyar ko'paytma nol. $6+m-4=0$, bundan $m=-2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $\vec a(2;m;-1)\perp\vec b(3;1;4)$`, color: BLUE },
            { type: 'write', text: r`$2\cdot3+m\cdot1+(-1)\cdot4=0$` },
            { type: 'write', text: r`$m+2=0$` },
            { type: 'write', text: r`$m=-2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: $\vec a(1;0;1)$, $\vec b(-1;1;0)$. Skalyar ko'paytma minus bir — manfiy! Uzunliklar ildiz ikkidan. Kosinus minus yarim, demak burchak o'tmas: $120^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\vec a(1;0;1)$, $\ \vec b(-1;1;0)$`, color: BLUE },
            { type: 'write', text: r`$\vec a\cdot\vec b=-1+0+0=-1$` },
            { type: 'write', text: r`$|\vec a|=|\vec b|=\sqrt2$` },
            { type: 'write', text: r`$\cos\varphi=\frac{-1}{\sqrt2\cdot\sqrt2}=-\frac12$` },
            { type: 'write', text: r`$\varphi=120^\circ$`, color: GREEN },
          ],
          check: {
            question: r`$\vec a(1;1;0)$ va $\vec b(0;1;1)$ vektorlar orasidagi burchak nechaga teng?`,
            choices: [r`$60^\circ$`, r`$45^\circ$`, r`$120^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`$\vec a\cdot\vec b=1$, $|\vec a|=|\vec b|=\sqrt2$, $\cos\varphi=\frac12$, $\varphi=60^\circ$.`,
          },
        },
        {
          say: r`Endi darsning boshidagi kub masalasi. Qirra 1, $A$ — koordinata boshi. Uchlarni yozamiz: $B_1(1;0;1)$, $C_1(1;1;1)$. Vektorlar: $\overrightarrow{AB_1}=(1;0;1)$ va $\overrightarrow{BC_1}=(0;1;1)$. Hech qanday hiyla kerak emas!`,
          board: [
            { type: 'newPage' },
            ...cube(),
            ce('A', 'B1', RED),
            ce('B', 'C1', BLUE),
            {
              type: 'write',
              text: r`$\overrightarrow{AB_1}=(1;0;1)$, $\ \overrightarrow{BC_1}=(0;1;1)$`,
            },
          ],
        },
        {
          say: r`Hisoblaymiz: skalyar ko'paytma 1, ikkala uzunlik ildiz ikki. Kosinus yarimga teng, burchak $60^\circ$. Ko'rdingizmi, ayqash chiziqlar masalasi uch qatorda yechildi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\overrightarrow{AB_1}\cdot\overrightarrow{BC_1}=0+0+1=1$`,
              color: BLUE,
            },
            { type: 'write', text: r`$|\overrightarrow{AB_1}|=|\overrightarrow{BC_1}|=\sqrt2$` },
            { type: 'write', text: r`$\cos\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$` },
            { type: 'write', text: r`$\varphi=60^\circ$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Imtihon darajasi: qirrasi 2 bo'lgan kubda $A$ dan $A_1BD$ tekislikkacha masofa. Uchlar: $B(2;0;0)$, $D(0;2;0)$, $A_1(0;0;2)$. Har birida koordinatalar yig'indisi 2 — demak tekislik tenglamasi $x+y+z-2=0$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            ce('A1', 'B', RED),
            ce('B', 'D', RED),
            ce('D', 'A1', RED),
            { type: 'write', text: r`$B(2;0;0)$, $D(0;2;0)$, $A_1(0;0;2)$` },
            { type: 'write', text: r`$(A_1BD)$: $x+y+z-2=0$`, color: BLUE },
          ],
        },
        {
          say: r`Formulaga qo'yamiz: $A(0;0;0)$ uchun modul ichida $-2$, ya'ni 2. Normal $(1;1;1)$ uzunligi ildiz uch. Javob: $\frac{2\sqrt3}{3}$. Tekshirib ko'ring: endi umumiy formula bilan mustaqil hisoblang.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\rho=\frac{|0+0+0-2|}{\sqrt{1+1+1}}=\frac{2}{\sqrt3}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\rho=\frac{2\sqrt3}{3}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$M(1;-2;3)$ nuqtadan $2x-y+2z+1=0$ tekislikkacha masofa nechaga teng?`,
            choices: [r`$\frac{11}{3}$`, r`$\frac{7}{3}$`, '$11$', r`$\frac{11}{9}$`],
            answerIndex: 0,
            explanation: r`$|2\cdot1-(-2)+2\cdot3+1|=|2+2+6+1|=11$, $\sqrt{4+1+4}=3$, $\rho=\frac{11}{3}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\overrightarrow{AB}$ ni «boshi minus oxiri» deb topish: $A(1;2;-1)$, $B(3;-2;3)$ uchun $(-2;4;-4)$ — bu $\overrightarrow{BA}$, qarama-qarshi vektor. Uzunlik o'zgarmaydi, lekin skalyar ko'paytma ishorasi va burchak o'zgaradi.
\end{remark}
\begin{remark}[2-xato]
$z$ koordinatani unutish: $|AB|=\sqrt{4+16}$ ✗, to'g'risi $\sqrt{4+16+16}=6$.
\end{remark}
\begin{remark}[3-xato]
Vektorlar orasidagi burchak $0^\circ$ dan $180^\circ$ gacha, to'g'ri chiziqlar orasidagi burchak esa $0^\circ$ dan $90^\circ$ gacha. $\cos\varphi=-\frac12$ chiqsa, vektorlar orasidagi burchak $120^\circ$, to'g'ri chiziqlar orasidagi burchak esa $60^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Tipik xatolar. Birinchisi — vektorni teskari ayirish: boshidan oxirini. Natijada qarama-qarshi vektor chiqadi; uzunlik bir xil, lekin burchak masalasida ishora buziladi. Ikkinchisi — tekislikdagi odat bilan $z$ ni unutish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\overrightarrow{AB}=A-B=(-2;4;-4)$ ✗`, color: RED },
            { type: 'write', text: r`$\overrightarrow{AB}=B-A=(2;-4;4)$ ✓`, color: GREEN },
            { type: 'write', text: r`$|AB|=\sqrt{4+16}$ ✗ $\quad \sqrt{4+16+16}=6$ ✓`, color: RED },
          ],
        },
        {
          say: r`Uchinchi xato eng ayyori. Vektorlar orasidagi burchak $180^\circ$ gacha bo'lishi mumkin, to'g'ri chiziqlar orasidagisi esa $90^\circ$ dan oshmaydi. Kosinus manfiy chiqsa va chiziqlar haqida so'ralsa — modul olinadi. Qani, sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cos\varphi=-\frac12$:`, color: BLUE },
            { type: 'write', text: r`vektorlar orasida $120^\circ$` },
            { type: 'write', text: r`to'g'ri chiziqlar orasida $60^\circ$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`To'g'ri chiziqlarning yo'naltiruvchi vektorlari $\vec a(1;0;1)$ va $\vec b(-1;1;0)$. To'g'ri chiziqlar orasidagi burchak nechaga teng?`,
            choices: [r`$60^\circ$`, r`$120^\circ$`, r`$30^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`$\cos\varphi=\frac{|-1|}{\sqrt2\cdot\sqrt2}=\frac12$, $\varphi=60^\circ$. $120^\circ$ — vektorlar orasidagi burchak.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $A(x;y;z)$; $\overrightarrow{AB}=(x_2-x_1;y_2-y_1;z_2-z_1)$; $|AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$; o'rtasi — o'rta arifmetik.
\item $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$; $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$; $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$.
\item $ax+by+cz+d=0$: $\vec n(a;b;c)$, $\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.
\item Koordinata usuli: qulay joylashtirish $\to$ koordinatalar $\to$ hisoblash.
\end{itemize}
\textbf{Keyingi mavzular:} to'g'ri chiziq va tekislik orasidagi burchak, ikki yoqli burchak, ko'pyoqlar.`,
      steps: [
        {
          say: r`Xulosa. Fazoda nuqta uchta son bilan beriladi, formulalar tekislikdagidek — faqat uchinchi koordinata qo'shiladi. Skalyar ko'paytma burchakni va perpendikulyarlikni beradi, tekislik tenglamasi esa normal vektor va masofani.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`$\overrightarrow{AB}$ = oxiri $-$ boshi; $\ |AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$`,
            },
            { type: 'write', text: r`$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$` },
            { type: 'write', text: r`$\vec a\cdot\vec b=0 \iff \vec a\perp\vec b$`, color: RED },
            { type: 'write', text: r`$\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Eng muhimi — usulning o'zi: figurani qulay joylashtiring, koordinatalarni yozing va hisoblang. Milliy sertifikatdagi ko'p stereometriya masalalari aynan shu yo'l bilan tez yechiladi. Keyingi darslarda chiziq va tekislik orasidagi burchakni ham shu usul bilan topamiz. Omad!`,
          board: [
            { type: 'write', text: 'joylashtirish → koordinatalar → hisoblash', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
