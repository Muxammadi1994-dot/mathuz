import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Tushuncha darsi: vektor koordinatalari va skalyar ko'paytma — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  conceptId: 'g9-vectors',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Vektorlar: koordinatalar va skalyar ko‘paytma',
    objectives: [
      'Vektor koordinatalarini uchlari bo‘yicha topa oladi va uzunligini hisoblay oladi',
      "Vektorlarni qo'shish, ayirish va songa ko'paytirishni koordinatalarda bajara oladi",
      "Skalyar ko'paytmaning ta'rifini va koordinatalardagi formulasini asoslay oladi",
      'Vektorlar orasidagi burchakni topa oladi va perpendikulyarlikni tekshira oladi',
      '|a + b| ni skalyar kvadrat orqali hisoblay oladi',
    ],
    prerequisites: [
      'Koordinata tekisligi, nuqtalar orasidagi masofa',
      'Pifagor teoremasi',
      'Kosinuslar teoremasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: koordinatalar va masofa',
        goal: 'Nuqtalar orasidagi masofa formulasini yangilash',
        keyPoints: ['d = √((x₂ − x₁)² + (y₂ − y₁)²)'],
        exampleIdeas: ['(1; 2) va (4; 6) → 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Yo‘nalish ham muhim',
        goal: 'Faqat son emas, yo‘nalishli kattalik kerakligini ko‘rsatish',
        keyPoints: ['Robot: 4 sharqqa, 3 shimolga', 'Natijaviy ko‘chish va burchak'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Teng vektorlarning koordinatalari bir xil',
        goal: 'Vektor koordinatalari = oxiri minus boshi ekanini payqash',
        keyPoints: ['A(1; 1), B(4; 3) → (3; 2)', 'C(−3; −2), D(0; 0) → (3; 2)'],
        exampleIdeas: ['A(2; −1), B(5; 3)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Koordinatalar, amallar va skalyar ko‘paytma',
        goal: 'Ta’riflar; skalyar ko‘paytma koordinata formulasini isbotlash',
        keyPoints: [
          'AB = (x₂ − x₁; y₂ − y₁), |a| = √(x² + y²)',
          'a + b, ka koordinatalarda',
          'a · b = |a||b|cos φ = x₁x₂ + y₁y₂',
          'a ⟂ b ⇔ a · b = 0',
        ],
        exampleIdeas: ['(2; 3) va (3; −2)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Burchak va perpendikulyarlik',
        goal: 'Burchakni topish algoritmi, perpendikulyarlik va kollinearlik sharti',
        keyPoints: [
          'cos φ = (a · b)/(|a||b|)',
          'a · b = 0 ⇔ perpendikulyar',
          'x₁/x₂ = y₁/y₂ ⇔ kollinear',
        ],
        exampleIdeas: ['(1; 2) va (3; 1) → 45°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Uzunlik → amallar → parametr → uchburchak burchagi → |a + b|',
        keyPoints: [
          'A(−2; 1), B(2; 4)',
          'a(1; −2), b(3; 4): 2a + b, a · b',
          'a(m; 3) ⟂ b(2; −4)',
          'A(1; 1), B(5; 1), C(3; 3): ∠A',
          '|a| = 3, |b| = 4, φ = 60°: |a + b|',
        ],
        exampleIdeas: ['5', '(5; 0), −5', 'm = 6', '45°', '√37'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Boshi minus oxiri, uzunliklarni qo‘shish, skalyar ko‘paytmani vektor deb yozish',
        keyPoints: ['AB = A − B deb olish', '|a + b| = |a| + |b|', 'a · b = (x₁x₂; y₁y₂)'],
        exampleIdeas: ['A(5; 2), B(1; −1) → (−4; −3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'AB = (x₂ − x₁; y₂ − y₁), |a| = √(x² + y²).',
          'a · b = x₁x₂ + y₁y₂ = |a||b|cos φ.',
          'a · b = 0 ⇔ a ⟂ b.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$A(x_1; y_1)$ va $B(x_2; y_2)$ nuqtalar orasidagi masofa Pifagor teoremasidan kelib chiqadi:
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\begin{example}
$(1; 2)$ va $(4; 6)$: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun vektorlar bilan ishlaymiz: ularni koordinatalarda yozishni va skalyar ko'paytmani o'rganamiz — bu bilan burchaklarni hisoblash juda oson bo'ladi. Avval nuqtalar orasidagi masofani eslaylik. U Pifagor teoremasidan chiqadi: katetlar — koordinatalar ayirmalari.`,
          board: [
            { type: 'write', text: 'Masofa', color: BLUE },
            { type: 'formula', latex: r`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}` },
            { type: 'box', color: RED },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 2],
                [4, 2],
                [4, 6],
              ],
            },
            { type: 'point', at: [1, 2], label: '(1; 2)' },
            { type: 'point', at: [4, 6], label: '(4; 6)' },
          ],
        },
        {
          say: r`Masalan, bir, ikki va to'rt, olti nuqtalar. Iks bo'yicha farq uch, igrek bo'yicha to'rt. Uch kvadrat qo'shuv to'rt kvadrat — yigirma besh, ildizi besh. Bugun bu formula vektor uzunligi formulasiga aylanadi.`,
          board: [
            {
              type: 'write',
              text: r`$\sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = 5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Minus ikki, minus bir va to'rt, yetti nuqtalar orasidagi masofa qancha?`,
          board: [{ type: 'write', text: r`$(-2; -1)$ va $(4; 7)$`, color: RED }],
          check: {
            question: r`$(-2; -1)$ va $(4; 7)$ nuqtalar orasidagi masofa:`,
            choices: ['$10$', '$14$', r`$\sqrt{52}$`, '$8$'],
            answerIndex: 0,
            explanation: r`$\sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Robot avval $4$ m sharqqa, keyin $3$ m shimolga yurdi. Uning boshlang'ich nuqtadan ko'chishi qancha? «$7$ m» — yurgan yo'li, ko'chish esa $5$ m va u aniq \emph{yo'nalishga} ega. Kuch, tezlik, ko'chish kabi kattaliklar faqat son bilan emas, yo'nalish bilan ham beriladi — ular \textbf{vektor} bilan tasvirlanadi. Ikki ko'chish orasidagi burchakni koordinatalar orqali qanday topamiz?`,
      steps: [
        {
          say: r`Endi bir masala. Robot avval to'rt metr sharqqa, keyin uch metr shimolga yurdi. U boshlang'ich joyidan qancha uzoqlashdi? Yo'l — yetti metr, lekin ko'chish — besh metr, va u ma'lum yo'nalishda. Bunday yo'nalishli kattalik vektor deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [0, 0], to: [4, 0], color: BLUE },
            { type: 'line', from: [4, 0], to: [4, 3], color: BLUE },
            { type: 'line', from: [0, 0], to: [4, 3], color: RED },
            { type: 'point', at: [4, 3], label: 'oxiri' },
            { type: 'write', text: r`Yo'l: $4 + 3 = 7$, ko'chish: $5$`, color: RED },
          ],
        },
        {
          say: r`Kuch, tezlik, ko'chish — hammasi vektorlar: ularda son ham, yo'nalish ham bor. Savollar tug'iladi: vektorlarni qanday qo'shamiz? Ikki yo'nalish orasidagi burchakni chizg'ich va transportirsiz, faqat koordinatalardan qanday topamiz? Bugun shunga javob beramiz.`,
          board: [
            { type: 'write', text: 'Vektor = uzunlik + yo‘nalish' },
            { type: 'write', text: 'Burchakni koordinatalardan qanday topamiz?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$A(1; 1)$ dan $B(4; 3)$ ga borish uchun $x$ bo'yicha $4 - 1 = 3$ birlik o'ngga, $y$ bo'yicha $3 - 1 = 2$ birlik yuqoriga siljiymiz. $C(-3; -2)$ dan $D(0; 0)$ ga ham $3$ o'ngga, $2$ yuqoriga. $\overrightarrow{AB}$ va $\overrightarrow{CD}$ bir xil uzunlikda va bir xil yo'nalishda — ular \textbf{teng vektorlar}, ularning koordinatalari ham bir xil: $(3; 2)$. Vektor koordinatalari — oxiri koordinatalaridan boshi koordinatalarining ayirmasi.`,
      steps: [
        {
          say: r`Keling, kuzataylik. A bir, bir nuqtadan B to'rt, uch nuqtaga boramiz: iks bo'yicha uchta o'ngga, igrek bo'yicha ikkita yuqoriga. Endi C minus uch, minus ikkidan D nol, nolga: yana uchta o'ngga va ikkita yuqoriga. Bu ikki strelka bir xil uzunlikda va bir xil yo'nalishda.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [1, 1], to: [4, 3], color: BLUE },
            { type: 'point', at: [1, 1], label: 'A' },
            { type: 'point', at: [4, 3], label: 'B' },
            { type: 'line', from: [-3, -2], to: [0, 0], color: RED },
            { type: 'point', at: [-3, -2], label: 'C' },
            { type: 'point', at: [0, 0], label: 'D' },
            { type: 'write', text: r`$A \to B$: $\ 4 - 1 = 3$, $\ 3 - 1 = 2$` },
            { type: 'write', text: r`$C \to D$: $\ 0 - (-3) = 3$, $\ 0 - (-2) = 2$` },
          ],
        },
        {
          say: r`Demak, vektorni ikkita son — siljishlar to'liq aniqlaydi. Ular vektor koordinatalari: oxiri koordinatalaridan boshi koordinatalarini ayiramiz. A B va C D vektorlar teng, ularning koordinatalari ham bir xil — uch, ikki. Vektor joyidan qat'i nazar, koordinatalari o'zgarmaydi.`,
          board: [
            {
              type: 'write',
              text: r`$\overrightarrow{AB} = \overrightarrow{CD} = (3; 2)$`,
              color: GREEN,
            },
            { type: 'write', text: 'Koordinatalar = oxiri − boshi', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: A ikki, minus bir va B besh, uch. A B vektorning koordinatalari va uzunligi qanday?`,
          board: [
            {
              type: 'write',
              text: r`$A(2; -1)$, $\ B(5; 3)$: $\ \overrightarrow{AB} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$A(2; -1)$, $B(5; 3)$. $\overrightarrow{AB}$ va $|\overrightarrow{AB}|$:`,
            choices: [
              r`$(3; 4)$, $\ 5$`,
              r`$(3; 2)$, $\ \sqrt{13}$`,
              r`$(-3; -4)$, $\ 5$`,
              r`$(7; 2)$, $\ \sqrt{53}$`,
            ],
            answerIndex: 0,
            explanation: r`$(5 - 2;\ 3 - (-1)) = (3; 4)$, $\ |\overrightarrow{AB}| = \sqrt{9 + 16} = 5$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$A(x_1; y_1)$, $B(x_2; y_2)$ bo'lsa, $\overrightarrow{AB} = (x_2 - x_1;\ y_2 - y_1)$. $\vec{a} = (x; y)$ vektorning \textbf{uzunligi} $|\vec{a}| = \sqrt{x^2 + y^2}$.
\end{definition}
\begin{property}[amallar]
$\vec{a} = (x_1; y_1)$, $\vec{b} = (x_2; y_2)$: $\ \vec{a} + \vec{b} = (x_1 + x_2;\ y_1 + y_2)$, $\ \vec{a} - \vec{b} = (x_1 - x_2;\ y_1 - y_2)$, $\ k\vec{a} = (kx_1;\ ky_1)$.
\end{property}
\begin{definition}
Vektorlarning \textbf{skalyar ko'paytmasi} — ular uzunliklari va orasidagi burchak kosinusining ko'paytmasi: $\vec{a} \cdot \vec{b} = |\vec{a}|\,|\vec{b}|\cos\varphi$. Bu — \emph{son}.
\end{definition}
\begin{theorem}
$\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$.
\end{theorem}
\begin{proof}
Vektorlarni bir nuqtadan qo'yamiz; $\vec{a}$, $\vec{b}$ va $\vec{a} - \vec{b}$ uchburchak hosil qiladi. Kosinuslar teoremasi: $|\vec{a} - \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2|\vec{a}||\vec{b}|\cos\varphi$. Koordinatalarda:
\[ (x_1 - x_2)^2 + (y_1 - y_2)^2 = x_1^2 + y_1^2 + x_2^2 + y_2^2 - 2\,\vec{a} \cdot \vec{b}. \]
Qavslarni ochsak, $-2x_1x_2 - 2y_1y_2 = -2\,\vec{a} \cdot \vec{b}$, ya'ni $\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$.
\end{proof}
Natija: $\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$ (chunki $\cos 90^\circ = 0$).`,
      steps: [
        {
          say: r`Endi aniq ta'riflar. A B vektor koordinatalari — oxiri ayiruv boshi. Uzunligi — koordinatalar kvadratlari yig'indisining ildizi. Amallar esa koordinatalar bo'yicha bajariladi: qo'shishda mos koordinatalar qo'shiladi, songa ko'paytirishda har biri ko'paytiriladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\overrightarrow{AB} = (x_2 - x_1;\ y_2 - y_1),\qquad |\vec{a}| = \sqrt{x^2 + y^2}`,
            },
            {
              type: 'formula',
              latex: r`\vec{a} + \vec{b} = (x_1 + x_2;\ y_1 + y_2),\qquad k\vec{a} = (kx_1;\ ky_1)`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi eng muhim tushuncha — skalyar ko'paytma. Bu ikki vektor uzunliklari va ular orasidagi burchak kosinusining ko'paytmasi. Natija vektor emas, son! Ajoyibi shundaki, uni koordinatalar orqali juda oson hisoblash mumkin: iks birinchi karra iks ikkinchi qo'shuv igrek birinchi karra igrek ikkinchi.`,
          board: [
            {
              type: 'formula',
              latex: r`\vec{a} \cdot \vec{b} = |\vec{a}|\,|\vec{b}|\cos\varphi = x_1x_2 + y_1y_2`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isbot kosinuslar teoremasidan. A, b va ularning ayirmasi uchburchak hosil qiladi. Ayirma uzunligining kvadratini ikki usulda yozamiz: kosinuslar teoremasi bo'yicha va koordinatalarda. Qavslarni ochsak, kvadratlar qisqaradi va minus ikki iks birinchi iks ikkinchi minus ikki igrek birinchi igrek ikkinchi qoladi. Formula isbotlandi! Natija: perpendikulyar vektorlarning skalyar ko'paytmasi nol.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [0, 0], to: [5, 1], color: BLUE },
            { type: 'line', from: [0, 0], to: [2, 4], color: BLUE },
            { type: 'line', from: [5, 1], to: [2, 4], color: RED },
            { type: 'angle', vertex: [0, 0], a: [5, 1], b: [2, 4] },
            { type: 'point', at: [5, 1], label: 'a' },
            { type: 'point', at: [2, 4], label: 'b' },
            {
              type: 'formula',
              latex: r`|\vec{a} - \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2\,\vec{a} \cdot \vec{b}`,
            },
            {
              type: 'write',
              text: r`$\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Tekshiramiz. A vektor ikki, uch va b vektor uch, minus ikki. Ularning skalyar ko'paytmasi nechaga teng va bu nimani bildiradi?`,
          board: [{ type: 'write', text: r`$\vec{a}(2; 3)$, $\ \vec{b}(3; -2)$`, color: RED }],
          check: {
            question: r`$\vec{a}(2; 3)$ va $\vec{b}(3; -2)$ uchun $\vec{a} \cdot \vec{b}$:`,
            choices: [
              r`$0$ — vektorlar perpendikulyar`,
              r`$(6; -6)$`,
              r`$12$ — burchak o'tkir`,
              r`$-12$ — burchak o'tmas`,
            ],
            answerIndex: 0,
            explanation: r`$2 \cdot 3 + 3 \cdot (-2) = 6 - 6 = 0$, demak $\vec{a} \perp \vec{b}$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[vektorlar orasidagi burchak]
\begin{enumerate}
\item $\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$ ni hisoblang.
\item Uzunliklarni toping: $|\vec{a}|$, $|\vec{b}|$.
\item $\cos\varphi = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}|\,|\vec{b}|}$; jadvaldan $\varphi$ ni toping.
\end{enumerate}
\end{rule}
Skalyar ko'paytma ishorasi: $> 0$ — burchak o'tkir, $= 0$ — to'g'ri, $< 0$ — o'tmas. Kollinearlik sharti: $\frac{x_1}{x_2} = \frac{y_1}{y_2}$. Skalyar kvadrat: $\vec{a} \cdot \vec{a} = |\vec{a}|^2$.`,
      steps: [
        {
          say: r`Endi burchakni topish algoritmi. Skalyar ko'paytmaning ikki ifodasini tenglaymiz: kosinus fi teng skalyar ko'paytma bo'lingan uzunliklar ko'paytmasiga. Uch qadam: skalyar ko'paytma, uzunliklar, kosinus. Ishorasi ham ma'lumot beradi: musbat — o'tkir burchak, nol — to'g'ri, manfiy — o'tmas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos\varphi = \frac{x_1x_2 + y_1y_2}{\sqrt{x_1^2 + y_1^2}\,\sqrt{x_2^2 + y_2^2}}`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\vec{a} \cdot \vec{b} > 0$ — o'tkir, $= 0$ — $90^\circ$, $< 0$ — o'tmas`,
            },
          ],
        },
        {
          say: r`Yana ikki foydali fakt. Kollinear vektorlarning koordinatalari proporsional. Va vektorning o'z-o'ziga skalyar ko'paytmasi — uning uzunligi kvadrati. Bu fakt imtihon masalalarida yig'indi uzunligini topishga yordam beradi.`,
          board: [
            { type: 'write', text: r`Kollinear: $\ \frac{x_1}{x_2} = \frac{y_1}{y_2}$` },
            { type: 'write', text: r`$\vec{a} \cdot \vec{a} = |\vec{a}|^2$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: a vektor bir, ikki va b vektor uch, bir. Ular orasidagi burchakni toping. Uchala qadamni bajaring.`,
          board: [
            {
              type: 'write',
              text: r`$\vec{a}(1; 2)$, $\ \vec{b}(3; 1)$: $\ \varphi = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\vec{a}(1; 2)$ va $\vec{b}(3; 1)$ orasidagi burchak:`,
            choices: [r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`],
            answerIndex: 1,
            explanation: r`$\vec{a} \cdot \vec{b} = 3 + 2 = 5$, $|\vec{a}| = \sqrt{5}$, $|\vec{b}| = \sqrt{10}$: $\cos\varphi = \frac{5}{\sqrt{50}} = \frac{\sqrt{2}}{2}$, $\varphi = 45^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$A(-2; 1)$, $B(2; 4)$. $\overrightarrow{AB}$ va uning uzunligini toping.
\end{example}
\begin{solution}
$\overrightarrow{AB} = (4; 3)$, $|\overrightarrow{AB}| = \sqrt{16 + 9} = 5$.
\end{solution}
\begin{example}
$\vec{a}(1; -2)$, $\vec{b}(3; 4)$. $2\vec{a} + \vec{b}$ va $\vec{a} \cdot \vec{b}$ ni toping.
\end{example}
\begin{solution}
$2\vec{a} = (2; -4)$, $2\vec{a} + \vec{b} = (5; 0)$. $\ \vec{a} \cdot \vec{b} = 3 - 8 = -5$ (burchak o'tmas).
\end{solution}
\begin{example}
$m$ ning qanday qiymatida $\vec{a}(m; 3)$ va $\vec{b}(2; -4)$ perpendikulyar?
\end{example}
\begin{solution}
$2m - 12 = 0$, $m = 6$.
\end{solution}
\begin{example}
$A(1; 1)$, $B(5; 1)$, $C(3; 3)$. $\angle BAC$ ni toping.
\end{example}
\begin{solution}
$\overrightarrow{AB} = (4; 0)$, $\overrightarrow{AC} = (2; 2)$. $\cos A = \frac{8}{4 \cdot 2\sqrt{2}} = \frac{\sqrt{2}}{2}$, $\angle A = 45^\circ$.
\end{solution}
\begin{example}[imtihon darajasi]
$|\vec{a}| = 3$, $|\vec{b}| = 4$, ular orasidagi burchak $60^\circ$. $|\vec{a} + \vec{b}|$ ni toping.
\end{example}
\begin{solution}
$|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + 2\,\vec{a} \cdot \vec{b} + |\vec{b}|^2 = 9 + 2 \cdot 3 \cdot 4 \cdot \frac{1}{2} + 16 = 37$, $\ |\vec{a} + \vec{b}| = \sqrt{37}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: A minus ikki, bir va B ikki, to'rt. Koordinatalar: ikki ayiruv minus ikki — to'rt, to'rt ayiruv bir — uch. Uzunligi — o'n olti qo'shuv to'qqizning ildizi, besh. Ikkinchisi: ikki a qo'shuv b. Ikki a — ikki, minus to'rt; b ni qo'shsak — besh, nol. Skalyar ko'paytma: uch ayiruv sakkiz, minus besh — burchak o'tmas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\overrightarrow{AB} = (2 - (-2);\ 4 - 1) = (4; 3)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$|\overrightarrow{AB}| = \sqrt{16 + 9} = 5$`, color: GREEN },
            {
              type: 'write',
              text: r`2) $2\vec{a} + \vec{b} = (2; -4) + (3; 4) = (5; 0)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\vec{a} \cdot \vec{b} = 1 \cdot 3 + (-2) \cdot 4 = -5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — parametr. A vektor em, uch va b vektor ikki, minus to'rt perpendikulyar bo'lishi uchun skalyar ko'paytma nol bo'lishi kerak. Tenglama tuzing va em ni toping.`,
          board: [
            { type: 'write', text: r`3) $\vec{a}(m; 3) \perp \vec{b}(2; -4)$`, color: BLUE },
            { type: 'write', text: r`$\vec{a} \cdot \vec{b} = 2m - 12 = 0$` },
          ],
          check: {
            question: r`$m$ nechaga teng?`,
            choices: ['$m = -6$', '$m = 6$', r`$m = -1{,}5$`, '$m = 12$'],
            answerIndex: 1,
            explanation: r`$2m + 3 \cdot (-4) = 0$, $\ 2m = 12$, $\ m = 6$.`,
          },
        },
        {
          say: r`To'rtinchisi — uchburchak burchagi. A bir, bir; B besh, bir; C uch, uch. A burchak — A B va A C vektorlar orasidagi burchak. A B — to'rt, nol; A C — ikki, ikki. Skalyar ko'paytma sakkiz, uzunliklar to'rt va ikki ildiz ikki. Kosinus — ildiz ikkining yarmi, burchak qirq besh gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 1],
                [5, 1],
                [3, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [1, 1], a: [5, 1], b: [3, 3] },
            {
              type: 'write',
              text: r`4) $\overrightarrow{AB} = (4; 0)$, $\ \overrightarrow{AC} = (2; 2)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos A = \frac{8}{4 \cdot 2\sqrt{2}} = \frac{\sqrt{2}}{2}$, $\ \angle A = 45^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Koordinatalar berilmagan: a ning uzunligi uch, b niki to'rt, orasidagi burchak oltmish gradus. Yig'indining uzunligi qancha? Yetti emas! Yig'indini o'z-o'ziga skalyar ko'paytiramiz: a kvadrat qo'shuv ikki a b qo'shuv b kvadrat. Hisoblang.`,
          board: [
            {
              type: 'write',
              text: r`5) $|\vec{a}| = 3$, $\ |\vec{b}| = 4$, $\ \varphi = 60^\circ$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + 2\,\vec{a} \cdot \vec{b} + |\vec{b}|^2`,
            },
            { type: 'write', text: r`$\vec{a} \cdot \vec{b} = 3 \cdot 4 \cdot \cos 60^\circ = 6$` },
          ],
          check: {
            question: r`$|\vec{a} + \vec{b}|$ nechaga teng?`,
            choices: ['$7$', '$5$', r`$\sqrt{37}$`, r`$\sqrt{13}$`],
            answerIndex: 2,
            explanation: r`$9 + 2 \cdot 6 + 16 = 37$, $\ |\vec{a} + \vec{b}| = \sqrt{37}$. ($\sqrt{13}$ — bu $|\vec{a} - \vec{b}|$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Boshidan oxirini ayirish: $A(5; 2)$, $B(1; -1)$ da «$\overrightarrow{AB} = (4; 3)$» \emph{noto'g'ri} — bu $\overrightarrow{BA}$. To'g'risi: $\overrightarrow{AB} = (1 - 5;\ -1 - 2) = (-4; -3)$.
\end{remark}
\begin{remark}[2-xato]
«$|\vec{a} + \vec{b}| = |\vec{a}| + |\vec{b}|$» — faqat bir xil yo'nalishdagi vektorlar uchun to'g'ri. Umumiy holda skalyar kvadrat orqali hisoblanadi.
\end{remark}
\begin{remark}[3-xato]
Skalyar ko'paytmani vektor deb yozish: «$\vec{a} \cdot \vec{b} = (x_1x_2;\ y_1y_2)$» \emph{noto'g'ri}. Skalyar ko'paytma — son: $x_1x_2 + y_1y_2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — vektor koordinatalarini boshi ayiruv oxiri deb hisoblash. Shunda qarama-qarshi vektor chiqadi, barcha ishoralar teskari. Qoida: oxiridan boshini ayiramiz. Ikkinchisi — yig'indi uzunligini uzunliklar yig'indisi deb olish. Bu faqat vektorlar bir tomonga qaraganda to'g'ri.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\overrightarrow{AB} = A - B$ ✗ $\qquad B - A$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$|\vec{a} + \vec{b}| = |\vec{a}| + |\vec{b}|$ ✗ (umumiy holda)`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — skalyar ko'paytmani vektor qilib yozish. Nomida ham bor — skalyar, ya'ni son. Ko'paytmalarni qo'shamiz, juftlik qilib yozmaymiz. Chizmada ham buni his qilish mumkin: skalyar ko'paytma burchak haqida ma'lumot beradigan bitta son.`,
          board: [
            { type: 'write', text: r`$\vec{a} \cdot \vec{b} = (x_1x_2;\ y_1y_2)$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$ — son ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. A besh, ikki va B bir, minus bir. A B vektorning koordinatalari qanday?`,
          board: [
            {
              type: 'write',
              text: r`$A(5; 2)$, $\ B(1; -1)$: $\ \overrightarrow{AB} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\overrightarrow{AB}$ ning koordinatalari:`,
            choices: [r`$(4; 3)$`, r`$(-4; -3)$`, r`$(6; 1)$`, r`$(-4; 3)$`],
            answerIndex: 1,
            explanation: r`Oxiri minus boshi: $(1 - 5;\ -1 - 2) = (-4; -3)$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\overrightarrow{AB} = (x_2 - x_1;\ y_2 - y_1)$ — oxiri minus boshi; $|\vec{a}| = \sqrt{x^2 + y^2}$.
\item Amallar koordinatalar bo'yicha: $\vec{a} + \vec{b}$, $k\vec{a}$.
\item $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\varphi = x_1x_2 + y_1y_2$ — son.
\item $\cos\varphi = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$; $\ \vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$.
\item $|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + 2\,\vec{a} \cdot \vec{b} + |\vec{b}|^2$.
\end{itemize}
\textbf{Keyingi mavzular:} to'g'ri chiziq tenglamasi, koordinatalar usuli, fazodagi vektorlar $(x; y; z)$.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Vektor koordinatalari — oxiri ayiruv boshi, uzunligi — Pifagor bo'yicha. Skalyar ko'paytma — son: koordinatalarda iks birinchi iks ikkinchi qo'shuv igrek birinchi igrek ikkinchi. U burchakni topishga va perpendikulyarlikni tekshirishga yordam beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\overrightarrow{AB} = (x_2 - x_1;\ y_2 - y_1),\quad |\vec{a}| = \sqrt{x^2 + y^2}`,
            },
            {
              type: 'formula',
              latex: r`\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2 = |\vec{a}||\vec{b}|\cos\varphi`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Vektorlar geometriya masalalarini algebra masalasiga aylantiradi: chizma chizmasdan burchak, perpendikulyarlik va uzunlikni hisoblaymiz. 11-sinfda xuddi shu formulalar fazoda, uchinchi koordinata bilan ishlaydi. Omad!`,
          board: [
            {
              type: 'write',
              text: r`Keyin: fazoda $\vec{a}(x; y; z)$, $\ x_1x_2 + y_1y_2 + z_1z_2$`,
            },
          ],
        },
      ],
    },
  ],
};
