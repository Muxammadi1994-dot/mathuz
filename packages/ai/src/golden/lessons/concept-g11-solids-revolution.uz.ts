import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Tushuncha darsi: aylanma jismlar — silindr, konus, shar va ularning sirti — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s3',
  conceptId: 'g11-solids-revolution',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Aylanma jismlar va ularning sirti',
    objectives: [
      'Silindr, konus va shar qaysi figurani aylantirishdan hosil bo‘lishini tushuntira oladi',
      'Silindr va konus yon sirti formulalarini yoyilma orqali keltirib chiqara oladi',
      'Konusda yasovchini Pifagor teoremasi bilan topa oladi',
      'Sfera yuzini va shar kesimi radiusini hisoblay oladi',
      'O‘q kesimi va yoyilma berilgan masalalarni yecha oladi',
    ],
    prerequisites: ['Aylana uzunligi va doira yuzi', 'Sektor yuzi', 'Pifagor teoremasi'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: aylana, doira va sektor',
        goal: 'C = 2πr, S = πr², sektor yuzi S = ½ · l · R formulalarini yangilash',
        keyPoints: ['C = 2πr', 'S = πr²', 'Sektor: S = ½ · (yoy uzunligi) · R'],
        exampleIdeas: ['R = 5, yoy 6π → S = 15π'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bankaga yorliq va qog‘oz qalpoq',
        goal: 'Egri sirt yuzini topish zaruratini ko‘rsatish',
        keyPoints: ['Banka: r = 4 sm, h = 10 sm — yorliq yuzi?', 'Konus qalpoq — qancha qog‘oz?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Sirtni tekislikka yoyamiz',
        goal: 'Silindr yon sirti — to‘g‘ri to‘rtburchak, konus yon sirti — sektor',
        keyPoints: [
          'Silindr: 2πr × h',
          'Konus: radiusi l, yoyi 2πr sektor',
          'S = ½ · 2πr · l = πrl',
        ],
        exampleIdeas: ['r = 3, h = 5 → 30π'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Aylanma jismlar va sirt formulalari',
        goal: 'Ta’riflar; silindr, konus, sfera formulalari; shar kesimi',
        keyPoints: [
          'To‘g‘ri to‘rtburchak → silindr; to‘g‘ri burchakli uchburchak → konus; yarim doira → shar',
          'S = 2πr(r + h)',
          'l² = r² + h², S = πr(r + l)',
          'S = 4πR²',
          'ρ = √(R² − d²)',
        ],
        exampleIdeas: ['R = 3 → 36π'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Masalani yechish tartibi',
        goal: 'Aylanish o‘qini aniqlash → r, h, l → formula',
        keyPoints: [
          'Qaysi tomon atrofida aylanmoqda?',
          'Katetlar 3 va 4, 4 atrofida: r = 3, h = 4, l = 5',
          'S = π · 3 · (3 + 5) = 24π',
        ],
        exampleIdeas: ['3 atrofida: 36π'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Banka → qalpoq → o‘q kesimi → shar kesimi → yoyilma',
        keyPoints: [
          'r = 4, h = 10',
          'r = 6, h = 8',
          'O‘q kesimi — tomoni 6 kvadrat',
          'Kesim yuzi 9π, masofa 4',
          'Yoyilma — radiusi 10 yarim doira',
        ],
        exampleIdeas: ['80π va 112π', '60π', '54π', '100π', '75π'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Konusda h o‘rniga l, sfera yuzini πR² deb olish, diametrni radius deb olish',
        keyPoints: ['S_yon = πrh ✗', 'Sfera: πR² ✗, 4/3 πR³ — hajm', 'd = 10 → R = 5'],
        exampleIdeas: ['d = 10 → S = 100π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'Silindr: S_yon = 2πrh.',
          'Konus: S_yon = πrl, l² = r² + h².',
          'Sfera: S = 4πR².',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Radiusi $r$ bo'lgan aylana uzunligi $C = 2\pi r$, doira yuzi $S = \pi r^2$. Radiusi $R$ va yoy uzunligi $l$ bo'lgan \textbf{sektor} yuzi
\[ S = \frac{1}{2}\, l\, R, \]
chunki sektor doiraning $\frac{l}{2\pi R}$ qismi: $\pi R^2 \cdot \frac{l}{2\pi R} = \frac{lR}{2}$ (uchburchak yuzi formulasiga o'xshaydi: «asos» — yoy, «balandlik» — radius).`,
      steps: [
        {
          say: r`Salom! Bugun aylanma jismlar — silindr, konus va shar bilan, ayniqsa ularning sirti bilan shug'ullanamiz. Avval aylanani eslaylik: uzunligi — ikki pi r, doira yuzi — pi r kvadrat. Ular bugun har qadamda kerak bo'ladi.`,
          board: [
            { type: 'write', text: 'Aylana va doira', color: BLUE },
            { type: 'formula', latex: r`C = 2\pi r, \qquad S = \pi r^2` },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Yana bir formula — sektor yuzi. Sektor — doiraning bir bo'lagi, ikki radius va yoy bilan chegaralangan. Uning yuzi — yarim karra yoy uzunligi karra radius. Uchburchak yuziga o'xshaydi: asos o'rnida — yoy, balandlik o'rnida — radius. Nega? Sektor butun doiraning yoy bo'lingan aylana uzunligicha qismi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [0, -3],
                [-4.33, -0.5],
                [-3.54, 0.54],
                [-2.5, 1.33],
                [-1.29, 1.83],
                [0, 2],
                [1.29, 1.83],
                [2.5, 1.33],
                [3.54, 0.54],
                [4.33, -0.5],
              ],
            },
            { type: 'point', at: [0, -3], label: 'O' },
            { type: 'point', at: [2.6, -1.6], label: 'R' },
            { type: 'point', at: [0, 2.6], label: 'l' },
            {
              type: 'formula',
              latex: r`S_{\text{sektor}} = \frac{1}{2}\, l\, R = \pi R^2 \cdot \frac{l}{2\pi R}`,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Sektor radiusi besh, yoy uzunligi olti pi. Uning yuzi nechaga teng?`,
          board: [{ type: 'write', text: r`$R = 5$, $\ l = 6\pi$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`Radiusi $5$, yoy uzunligi $6\pi$ bo'lgan sektor yuzi:`,
            choices: [r`$30\pi$`, r`$15\pi$`, r`$25\pi$`, r`$\frac{15}{\pi}$`],
            answerIndex: 1,
            explanation: r`$S = \frac{1}{2} \cdot 6\pi \cdot 5 = 15\pi$. ($30\pi$ — $\frac{1}{2}$ unutilgan, $25\pi$ — butun doira yuzi.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Silindr shaklidagi bankaning radiusi $4$ sm, balandligi $10$ sm. Uning yon sirtini to'liq o'raydigan yorliq uchun qancha qog'oz kerak?
\end{example}
\begin{example}
Bayram uchun konus shaklidagi qalpoq tikilmoqda: asos radiusi $6$ sm, balandligi $8$ sm. Qancha qog'oz kerak?
\end{example}
Bu sirtlar egri — ularni to'g'ri to'rtburchak yoki uchburchakka bo'lib bo'lmaydi. Lekin ularni qirqib, tekislikka \emph{yoyish} mumkin!`,
      steps: [
        {
          say: r`Ikki amaliy savol. Birinchisi: banka silindr shaklida, radiusi to'rt santimetr, balandligi o'n santimetr. Uning yon sirtiga yorliq yopishtirish uchun qancha qog'oz kerak? Ikkinchisi: konus shaklidagi bayram qalpog'i, asos radiusi olti, balandligi sakkiz. Qancha qog'oz ketadi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-1.5, 3.0],
                [-1.69, 3.27],
                [-2.23, 3.49],
                [-3.04, 3.65],
                [-4.0, 3.7],
                [-4.96, 3.65],
                [-5.77, 3.49],
                [-6.31, 3.27],
                [-6.5, 3.0],
                [-6.31, 2.73],
                [-5.77, 2.51],
                [-4.96, 2.35],
                [-4.0, 2.3],
                [-3.04, 2.35],
                [-2.23, 2.51],
                [-1.69, 2.73],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1.5, -3.0],
                [-1.69, -2.73],
                [-2.23, -2.51],
                [-3.04, -2.35],
                [-4.0, -2.3],
                [-4.96, -2.35],
                [-5.77, -2.51],
                [-6.31, -2.73],
                [-6.5, -3.0],
                [-6.31, -3.27],
                [-5.77, -3.49],
                [-4.96, -3.65],
                [-4.0, -3.7],
                [-3.04, -3.65],
                [-2.23, -3.49],
                [-1.69, -3.27],
              ],
            },
            { type: 'line', from: [-6.5, 3], to: [-6.5, -3] },
            { type: 'line', from: [-1.5, 3], to: [-1.5, -3] },
            { type: 'point', at: [-0.8, 0], label: 'h = 10' },
            { type: 'point', at: [-2.8, -2.5], label: 'r = 4' },
            { type: 'line', from: [-4, -3], to: [-1.5, -3], color: RED },
            { type: 'write', text: r`Banka: $r = 4$, $\ h = 10$ → yorliq $= \ ?$`, color: BLUE },
            { type: 'write', text: r`Qalpoq: $r = 6$, $\ h = 8$ → qog'oz $= \ ?$`, color: BLUE },
          ],
        },
        {
          say: r`Muammo shundaki, bu sirtlar egri — ularni to'g'ri to'rtburchak va uchburchaklarga bo'lib, yuzalarini qo'shib bo'lmaydi. Lekin bitta hiyla bor: sirtni qirqib, tekislikka yoyish mumkin. Yorliqni bankadan olib, yozsak — u tekis qog'oz! Keling, shuni qilamiz.`,
          board: [
            { type: 'write', text: 'Sirt egri → yuzasi qanday?', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'G‘oya: qirqib, tekislikka yoyamiz', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Silindr.} Yon sirtni yasovchi bo'ylab qirqib yoysak, to'g'ri to'rtburchak hosil bo'ladi: bir tomoni — asos aylanasi uzunligi $2\pi r$, ikkinchisi — balandlik $h$. Demak, $S_{\text{yon}} = 2\pi r h$.

\textbf{Konus.} Yon sirtni yasovchi bo'ylab qirqib yoysak, sektor hosil bo'ladi: uning radiusi — yasovchi $l$, yoy uzunligi — asos aylanasi uzunligi $2\pi r$. Sektor yuzi formulasidan:
\[ S_{\text{yon}} = \frac{1}{2} \cdot 2\pi r \cdot l = \pi r l. \]`,
      steps: [
        {
          say: r`Avval silindr. Yorliqni yasovchi bo'ylab — tik chiziq bo'ylab qirqib, tekislikka yozamiz. To'g'ri to'rtburchak chiqadi! Uning bo'yi — banka balandligi h. Eni esa — banka atrofini bir marta aylanib chiqqan uzunlik, ya'ni asos aylanasi uzunligi, ikki pi r. Yuzi — ikki pi r h.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-1.5, 3.0],
                [-1.69, 3.27],
                [-2.23, 3.49],
                [-3.04, 3.65],
                [-4.0, 3.7],
                [-4.96, 3.65],
                [-5.77, 3.49],
                [-6.31, 3.27],
                [-6.5, 3.0],
                [-6.31, 2.73],
                [-5.77, 2.51],
                [-4.96, 2.35],
                [-4.0, 2.3],
                [-3.04, 2.35],
                [-2.23, 2.51],
                [-1.69, 2.73],
              ],
            },
            { type: 'line', from: [-6.5, 3], to: [-6.5, -3] },
            { type: 'line', from: [-1.5, 3], to: [-1.5, -3] },
            { type: 'line', from: [-6.5, -3], to: [-1.5, -3], color: GRAY },
            { type: 'line', from: [-4, 2.3], to: [-4, -3.7], color: RED },
            {
              type: 'polygon',
              points: [
                [0, -3],
                [7.5, -3],
                [7.5, 3],
                [0, 3],
              ],
            },
            { type: 'point', at: [3.75, -3.7], label: '2πr' },
            { type: 'point', at: [8, 0], label: 'h' },
            { type: 'formula', latex: r`S_{\text{yon}} = 2\pi r \cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi konus. Uni ham uchidan asosigacha yasovchi bo'ylab qirqib yoyamiz. Bu safar sektor chiqadi! Sektor radiusi — konus yasovchisi l, ya'ni uchdan asos aylanasigacha bo'lgan masofa. Yoy uzunligi — asos aylanasi uzunligi, ikki pi r. Sektor yuzi — yarim karra yoy karra radius: yarim karra ikki pi r karra l — pi r l.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-2.6, -3.0],
                [-2.78, -2.73],
                [-3.3, -2.51],
                [-4.08, -2.35],
                [-5.0, -2.3],
                [-5.92, -2.35],
                [-6.7, -2.51],
                [-7.22, -2.73],
                [-7.4, -3.0],
                [-7.22, -3.27],
                [-6.7, -3.49],
                [-5.92, -3.65],
                [-5.0, -3.7],
                [-4.08, -3.65],
                [-3.3, -3.49],
                [-2.78, -3.27],
              ],
            },
            { type: 'line', from: [-5, 4], to: [-7.4, -3] },
            { type: 'line', from: [-5, 4], to: [-2.6, -3], color: RED },
            { type: 'line', from: [-5, 4], to: [-5, -3], color: GRAY },
            { type: 'point', at: [-3.2, 0.8], label: 'l' },
            { type: 'point', at: [-4.6, 0], label: 'h' },
            {
              type: 'polygon',
              points: [
                [3, 1.5],
                [-1.28, 2.89],
                [-1.5, 1.5],
                [-1.28, 0.11],
                [-0.64, -1.15],
                [0.35, -2.14],
                [1.61, -2.78],
                [3.0, -3.0],
                [4.39, -2.78],
                [5.65, -2.14],
                [6.64, -1.15],
                [7.28, 0.11],
                [7.5, 1.5],
                [7.28, 2.89],
              ],
            },
            { type: 'point', at: [3, 4], label: 'yoy = 2πr' },
            { type: 'point', at: [1.2, 2.6], label: 'l' },
            {
              type: 'formula',
              latex: r`S_{\text{yon}} = \frac{1}{2} \cdot 2\pi r \cdot l = \pi r l`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz qo'llang. Silindrning radiusi uch, balandligi besh. Uning yon sirti nechaga teng?`,
          board: [
            {
              type: 'write',
              text: r`Silindr: $r = 3$, $\ h = 5$: $\ S_{\text{yon}} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$r = 3$, $h = 5$ bo'lgan silindrning yon sirti:`,
            choices: [r`$15\pi$`, r`$30\pi$`, r`$45\pi$`, r`$48\pi$`],
            answerIndex: 1,
            explanation: r`$S_{\text{yon}} = 2\pi \cdot 3 \cdot 5 = 30\pi$. ($15\pi = \pi r h$ — $2$ unutilgan; $45\pi = \pi r^2 h$ — bu hajm; $48\pi$ — to'la sirt $2\pi r(r + h)$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\begin{itemize}
\item \textbf{Silindr} — to'g'ri to'rtburchakni bir tomoni atrofida aylantirishdan hosil bo'lgan jism; $r$ — asos radiusi, $h$ — balandlik.
\item \textbf{Konus} — to'g'ri burchakli uchburchakni kateti atrofida aylantirishdan hosil bo'lgan jism; $r$ — asos radiusi (ikkinchi katet), $h$ — balandlik (aylanish o'qidagi katet), $l$ — yasovchi (gipotenuza).
\item \textbf{Shar} — yarim doirani diametri atrofida aylantirishdan hosil bo'lgan jism; uning sirti — \textbf{sfera}.
\end{itemize}
\end{definition}
\textbf{Formulalar.}
\begin{itemize}
\item Silindr: $S_{\text{yon}} = 2\pi r h$, $\ S_{\text{to'la}} = 2\pi r h + 2\pi r^2 = 2\pi r(r + h)$.
\item Konus: $l^2 = r^2 + h^2$, $\ S_{\text{yon}} = \pi r l$, $\ S_{\text{to'la}} = \pi r(r + l)$.
\item Sfera: $S = 4\pi R^2$ (Arximed: sfera yuzi unga tashqi chizilgan silindr yon sirtiga teng: $2\pi R \cdot 2R$).
\end{itemize}
Shar markazidan $d$ masofadagi tekislik bilan kesim — radiusi $\rho = \sqrt{R^2 - d^2}$ bo'lgan doira (Pifagor teoremasi).`,
      steps: [
        {
          say: r`Endi aniq ta'riflar. Nega bu jismlar aylanma deyiladi? To'g'ri to'rtburchakni bir tomoni atrofida aylantirsak — silindr. To'g'ri burchakli uchburchakni kateti atrofida aylantirsak — konus: o'qdagi katet — balandlik, ikkinchi katet — asos radiusi, gipotenuza — yasovchi. Yarim doirani diametri atrofida aylantirsak — shar, uning sirti — sfera.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'To‘g‘ri to‘rtburchak → silindr', color: BLUE },
            {
              type: 'write',
              text: 'To‘g‘ri burchakli uchburchak (katet atrofida) → konus',
              color: BLUE,
            },
            { type: 'write', text: 'Yarim doira (diametr atrofida) → shar', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, -4],
                [3, -4],
                [0, 2],
              ],
            },
            { type: 'angle', vertex: [0, -4], a: [3, -4], b: [0, 2] },
            { type: 'line', from: [0, 3], to: [0, -5], color: RED },
            { type: 'point', at: [1.5, -4.6], label: 'r' },
            { type: 'point', at: [-0.6, -1], label: 'h' },
            { type: 'point', at: [1.9, -0.6], label: 'l' },
          ],
        },
        {
          say: r`Formulalar. Silindrning to'la sirti — yon sirt qo'shuv ikki asos: ikki pi r h qo'shuv ikki pi r kvadrat. Konusda yasovchi Pifagor bo'yicha topiladi: l kvadrat — r kvadrat qo'shuv h kvadrat. Yon sirt — pi r l, to'la sirt — unga bitta asos qo'shiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Silindr:', color: BLUE },
            {
              type: 'formula',
              latex: r`S_{\text{yon}} = 2\pi r h, \qquad S_{\text{to'la}} = 2\pi r(r + h)`,
            },
            { type: 'write', text: 'Konus:', color: BLUE },
            {
              type: 'formula',
              latex: r`l^2 = r^2 + h^2, \qquad S_{\text{yon}} = \pi r l, \qquad S_{\text{to'la}} = \pi r(r + l)`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sfera yuzi — to'rt pi R kvadrat. Uni Arximed topgan: sfera yuzi unga tashqi chizilgan silindrning yon sirtiga teng — asos aylanasi ikki pi R, balandlik ikki R, ko'paytmasi to'rt pi R kvadrat. Arximed bu kashfiyotidan shunchalik faxrlanganki, qabr toshiga shar va silindr chizishni so'ragan. Shar kesimi esa doira, radiusi Pifagor bo'yicha: R kvadrat ayiruv d kvadratning ildizi.`,
          board: [
            { type: 'formula', latex: r`S_{\text{sfera}} = 4\pi R^2 = 2\pi R \cdot 2R` },
            { type: 'box', color: GREEN },
            { type: 'circle', center: [0, -3], r: 3 },
            { type: 'line', from: [0, -3], to: [0, -1.2], color: GRAY },
            { type: 'line', from: [-2.4, -1.2], to: [2.4, -1.2], color: RED },
            { type: 'line', from: [0, -3], to: [2.4, -1.2], color: BLUE },
            { type: 'point', at: [-0.5, -2.1], label: 'd' },
            { type: 'point', at: [1.4, -2.6], label: 'R' },
            { type: 'point', at: [1.2, -0.7], label: 'ρ' },
            { type: 'write', text: r`Kesim: $\rho = \sqrt{R^2 - d^2}$` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Radiusi ikki bo'lgan sfera yuzi nechaga teng?`,
          board: [{ type: 'write', text: r`$R = 2$: $\ S_{\text{sfera}} = \ ?$`, color: RED }],
          check: {
            question: r`Radiusi $2$ bo'lgan sferaning yuzi:`,
            choices: [r`$4\pi$`, r`$16\pi$`, r`$8\pi$`, r`$\frac{32\pi}{3}$`],
            answerIndex: 1,
            explanation: r`$S = 4\pi \cdot 2^2 = 16\pi$. ($4\pi$ — katta doira yuzi $\pi R^2$, $8\pi = 4\pi R$ — kvadrat unutilgan, $\frac{32\pi}{3} = \frac{4}{3}\pi R^3$ — shar hajmi.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[masalani yechish]
\begin{enumerate}
\item Jismni aniqlang va chizing: qaysi figura, qaysi o'q atrofida aylanmoqda.
\item $r$, $h$, $l$ (yoki $R$, $d$) ni ajrating: o'qda yotgan tomon — balandlik, o'qqa perpendikulyar — radius.
\item Yetishmayotganini Pifagor teoremasi bilan toping.
\item So'ralgan sirtni (yon yoki to'la) formula bilan hisoblang.
\end{enumerate}
\end{rule}
\begin{example}
Katetlari $3$ va $4$ bo'lgan to'g'ri burchakli uchburchak $4$ ga teng katet atrofida aylantirildi. Hosil bo'lgan konusning to'la sirtini toping.
\end{example}
\begin{solution}
O'qda — katet $4$: $h = 4$; radius — ikkinchi katet: $r = 3$; yasovchi — gipotenuza: $l = 5$. $\ S = \pi \cdot 3 \cdot (3 + 5) = 24\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Endi ish tartibi. Birinchi va eng muhimi: qaysi figura, qaysi o'q atrofida aylanmoqda. O'qda yotgan tomon — balandlik, o'qqa perpendikulyar tomon — radius. Keyin yetishmaganini Pifagor bilan topamiz va so'ralgan sirtni hisoblaymiz: yon sirtmi yoki to'lami — savolni diqqat bilan o'qing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Qaysi o‘q atrofida?', color: RED },
            { type: 'write', text: '2) O‘qda — h, o‘qqa perpendikulyar — r' },
            { type: 'write', text: '3) Pifagor: l yoki ρ' },
            { type: 'write', text: '4) Yon yoki to‘la sirt?', color: GREEN },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Misol: katetlari uch va to'rt bo'lgan uchburchak to'rtga teng katet atrofida aylantiriladi. O'qda to'rt — bu balandlik. Uch — o'qqa perpendikulyar, demak radius. Yasovchi — gipotenuza, besh. To'la sirt: pi karra uch karra uch qo'shuv besh — yigirma to'rt pi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [0, -3],
                [3, -3],
                [0, 1],
              ],
            },
            { type: 'angle', vertex: [0, -3], a: [3, -3], b: [0, 1] },
            { type: 'line', from: [0, 2], to: [0, -4], color: RED },
            { type: 'point', at: [1.5, -3.6], label: 'r = 3' },
            { type: 'point', at: [-1, -1], label: 'h = 4' },
            { type: 'point', at: [2.2, -0.6], label: 'l = 5' },
            { type: 'formula', latex: r`S = \pi r(r + l) = \pi \cdot 3 \cdot (3 + 5) = 24\pi` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: o'sha uchburchakni boshqa — uchga teng katet atrofida aylantiramiz. Endi radius va balandlik o'rin almashadi. To'la sirt nechaga teng?`,
          board: [
            { type: 'write', text: r`Katet $3$ atrofida: $\ S_{\text{to'la}} = \ ?$`, color: RED },
          ],
          check: {
            question: r`Katetlari $3$ va $4$ bo'lgan uchburchak $3$ ga teng katet atrofida aylantirilsa, konusning to'la sirti:`,
            choices: [r`$24\pi$`, r`$20\pi$`, r`$36\pi$`, r`$15\pi$`],
            answerIndex: 2,
            explanation: r`Endi $h = 3$, $r = 4$, $l = 5$: $S = \pi \cdot 4 \cdot (4 + 5) = 36\pi$. ($20\pi = \pi r l$ — faqat yon sirt; $24\pi$ — oldingi o'q bo'yicha javob.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Banka: $r = 4$ sm, $h = 10$ sm. Yorliq yuzi va bankaning to'la sirti.
\end{example}
\begin{solution}
$S_{\text{yon}} = 2\pi \cdot 4 \cdot 10 = 80\pi \approx 251$ sm$^2$. $\ S_{\text{to'la}} = 2\pi \cdot 4 \cdot (4 + 10) = 112\pi$ sm$^2$.
\end{solution}
\begin{example}
Qalpoq: $r = 6$ sm, $h = 8$ sm. Qancha qog'oz kerak?
\end{example}
\begin{solution}
$l = \sqrt{36 + 64} = 10$, $\ S_{\text{yon}} = \pi \cdot 6 \cdot 10 = 60\pi \approx 188$ sm$^2$.
\end{solution}
\begin{example}
Silindrning o'q kesimi — tomoni $6$ ga teng kvadrat. To'la sirtni toping.
\end{example}
\begin{solution}
O'q kesimi — $2r \times h$ to'g'ri to'rtburchak: $2r = 6$, $h = 6$, $r = 3$. $\ S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$.
\end{solution}
\begin{example}
Sharning markazidan $4$ masofada o'tgan tekislik bilan kesimi yuzi $9\pi$. Sfera yuzini toping.
\end{example}
\begin{solution}
$\pi\rho^2 = 9\pi$, $\rho = 3$; $\ R = \sqrt{3^2 + 4^2} = 5$; $\ S = 4\pi \cdot 25 = 100\pi$.
\end{solution}
\begin{example}[imtihon darajasi]
Konus yon sirtining yoyilmasi — radiusi $10$ bo'lgan yarim doira. Konusning to'la sirtini toping.
\end{example}
\begin{solution}
Sektor radiusi — yasovchi: $l = 10$. Yarim doira yoyi $\pi \cdot 10 = 10\pi$ — bu asos aylanasi: $2\pi r = 10\pi$, $r = 5$. $\ S = \pi \cdot 5 \cdot (5 + 10) = 75\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi — darsning boshidagi banka. Yorliq — yon sirt: ikki pi karra to'rt karra o'n, sakson pi, taxminan ikki yuz ellik bir kvadrat santimetr. Bankaning to'la sirti — ikki pi karra to'rt karra o'n to'rt, bir yuz o'n ikki pi. Ikkinchisi — qalpoq: avval yasovchi, olti va sakkiz — Pifagor uchligi, yasovchi o'n. Yon sirt — pi karra olti karra o'n, oltmish pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $S_{\text{yon}} = 2\pi \cdot 4 \cdot 10 = 80\pi \approx 251$ sm$^2$`,
              color: BLUE,
            },
            { type: 'write', text: r`$S_{\text{to'la}} = 2\pi \cdot 4 \cdot 14 = 112\pi$ sm$^2$` },
            {
              type: 'write',
              text: r`2) $l = \sqrt{36 + 64} = 10$, $\ S_{\text{yon}} = \pi \cdot 6 \cdot 10 = 60\pi$`,
              color: BLUE,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: silindrning o'q kesimi — tomoni olti bo'lgan kvadrat. O'q kesimi — silindrni o'qi orqali kesganda chiqadigan to'g'ri to'rtburchak: eni — diametr, bo'yi — balandlik. Radius va balandlikni toping, keyin to'la sirtni hisoblang.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [0, 3.6], to: [0, -3.6], color: GRAY },
            { type: 'point', at: [0, -3.6], label: '2r = 6' },
            { type: 'point', at: [3.8, 0], label: 'h = 6' },
            {
              type: 'write',
              text: r`3) O'q kesimi: $2r \times h$ — tomoni $6$ kvadrat`,
              color: BLUE,
            },
          ],
          check: {
            question: r`O'q kesimi tomoni $6$ ga teng kvadrat bo'lgan silindrning to'la sirti:`,
            choices: [r`$36\pi$`, r`$54\pi$`, r`$72\pi$`, r`$144\pi$`],
            answerIndex: 1,
            explanation: r`$r = 3$, $h = 6$: $S = 2\pi \cdot 3 \cdot (3 + 6) = 54\pi$. ($36\pi$ — faqat yon sirt; $144\pi = 2\pi \cdot 6 \cdot 12$ — diametr radius deb olingan.)`,
          },
        },
        {
          say: r`To'rtinchisi — shar kesimi. Kesim yuzi to'qqiz pi, demak kesim radiusi uch. Markazdan kesimgacha masofa to'rt. Markaz, kesim markazi va kesim chetidagi nuqta to'g'ri burchakli uchburchak hosil qiladi: katetlar uch va to'rt, gipotenuza — shar radiusi, besh. Sfera yuzi — to'rt pi karra yigirma besh, yuz pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\pi\rho^2 = 9\pi \Rightarrow \rho = 3$, $\ d = 4$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`R = \sqrt{\rho^2 + d^2} = \sqrt{9 + 16} = 5, \qquad S = 4\pi \cdot 25 = 100\pi`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Konus yon sirtining yoyilmasi — radiusi o'n bo'lgan yarim doira. Bugungi kashfiyotni eslang: yoyilma sektorining radiusi — yasovchi, yoyi — asos aylanasi uzunligi. Yarim doira yoyi — pi karra o'n. Asos radiusini toping va to'la sirtni hisoblang.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [-4.33, 0.5],
                [-2.5, 2.33],
                [0, 3],
                [2.5, 2.33],
                [4.33, 0.5],
                [5, -2],
              ],
            },
            { type: 'point', at: [0, -2], label: 'O' },
            { type: 'point', at: [2.5, -2.6], label: 'l = 10' },
            { type: 'write', text: r`5) Yoy: $\pi \cdot 10 = 2\pi r$`, color: BLUE },
          ],
          check: {
            question: r`Yon sirt yoyilmasi radiusi $10$ bo'lgan yarim doira. Konusning to'la sirti:`,
            choices: [r`$50\pi$`, r`$75\pi$`, r`$100\pi$`, r`$25\pi$`],
            answerIndex: 1,
            explanation: r`$l = 10$, $\ 2\pi r = 10\pi \Rightarrow r = 5$. $\ S = \pi \cdot 5 \cdot (5 + 10) = 75\pi$. ($50\pi$ — faqat yon sirt, u yarim doira yuziga teng: $\frac{1}{2}\pi \cdot 100$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Konusda yasovchi o'rniga balandlikni olish: «$S_{\text{yon}} = \pi r h$» — \emph{noto'g'ri}. Yoyilma sektorining radiusi — yasovchi $l$: $S_{\text{yon}} = \pi r l$. Qalpoqda $\pi \cdot 6 \cdot 8 = 48\pi$ emas, $60\pi$.
\end{remark}
\begin{remark}[2-xato]
Sfera yuzini katta doira yuzi ($\pi R^2$) yoki shar hajmi ($\frac{4}{3}\pi R^3$) bilan adashtirish. Sfera yuzi — $4\pi R^2$, ya'ni to'rtta katta doira.
\end{remark}
\begin{remark}[3-xato]
Diametrni radius deb olish: «diametri $10$» bo'lsa $R = 5$. Shuningdek, silindr to'la sirtida ikkita asos bor, konusda — bitta.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — konus yon sirtida balandlikni olish. Yoyilmani eslang: sektorning radiusi — yasovchi, chunki u uchdan asos aylanasigacha sirt bo'ylab ketadi. Balandlik esa konus ichida yotadi, sirtda emas! Qalpoq uchun qirq sakkiz pi emas, oltmish pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S_{\text{yon}} = \pi r h$ ✗ $\quad$ $S_{\text{yon}} = \pi r l$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`Qalpoq: $\pi \cdot 6 \cdot 8 = 48\pi$ ✗, $\ \pi \cdot 6 \cdot 10 = 60\pi$ ✓`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato — sfera yuzini pi R kvadrat deb olish yoki hajm formulasi bilan adashtirish. Sfera yuzi — to'rtta katta doira, to'rt pi R kvadrat. Uchinchi xato — diametrni radius deb olish: diametr o'n bo'lsa, radius besh. Yana: silindrning ikki asosi bor, konusning — bitta.`,
          board: [
            {
              type: 'write',
              text: r`Sfera: $4\pi R^2$ ✓; $\ \pi R^2$ ✗; $\ \frac{4}{3}\pi R^3$ — hajm`,
              color: BLUE,
            },
            { type: 'write', text: r`$d = 10 \Rightarrow R = 5$`, color: RED },
            { type: 'write', text: 'Silindr — 2 asos, konus — 1 asos', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Shar diametri o'n. Sfera yuzi nechaga teng? Javoblar orasida bugungi uchta xato ham bor.`,
          board: [{ type: 'write', text: r`Diametr $10$: $\ S_{\text{sfera}} = \ ?$`, color: RED }],
          check: {
            question: r`Diametri $10$ bo'lgan sfera yuzi:`,
            choices: [r`$400\pi$`, r`$25\pi$`, r`$\frac{500\pi}{3}$`, r`$100\pi$`],
            answerIndex: 3,
            explanation: r`$R = 5$, $\ S = 4\pi \cdot 25 = 100\pi$. ($400\pi$ — diametr radius deb olingan, $25\pi$ — katta doira yuzi, $\frac{500\pi}{3}$ — shar hajmi.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Silindr: $S_{\text{yon}} = 2\pi r h$ (yoyilma — to'g'ri to'rtburchak), $\ S_{\text{to'la}} = 2\pi r(r + h)$.
\item Konus: $l^2 = r^2 + h^2$, $\ S_{\text{yon}} = \pi r l$ (yoyilma — sektor), $\ S_{\text{to'la}} = \pi r(r + l)$.
\item Sfera: $S = 4\pi R^2$; kesim radiusi $\rho = \sqrt{R^2 - d^2}$.
\item Aylanish o'qida — balandlik, o'qqa perpendikulyar — radius.
\end{itemize}
\textbf{Keyingi mavzular:} aylanma jismlar hajmi, kesik konus, jismlarga ichki va tashqi chizilgan sharlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Silindr va konusning yon sirtini yoyib topdik: silindrniki — to'g'ri to'rtburchak, ikki pi r h; konusniki — sektor, pi r l, bu yerda l — yasovchi, Pifagor bilan topiladi. Sfera yuzi — to'rt pi R kvadrat. Masalada avval aylanish o'qini toping: o'qda — balandlik, unga perpendikulyar — radius.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\text{Silindr: } S_{\text{yon}} = 2\pi r h, \qquad \text{Konus: } S_{\text{yon}} = \pi r l`,
            },
            { type: 'formula', latex: r`l^2 = r^2 + h^2, \qquad S_{\text{sfera}} = 4\pi R^2` },
            { type: 'box', color: RED },
            { type: 'write', text: 'O‘qda — h, o‘qqa perpendikulyar — r', color: GREEN },
          ],
        },
        {
          say: r`Yoyilma g'oyasi — egri sirtni tekislikka yoyish — muhandislar va tikuvchilar har kuni ishlatadigan usul. Keyingi darsda bu jismlarning hajmlari va kesik konus bilan ishlaymiz. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: hajmlar, kesik konus' },
            { type: 'write', text: 'Egri sirt → yoyilma → tekis figura', color: GREEN },
          ],
        },
      ],
    },
  ],
};
