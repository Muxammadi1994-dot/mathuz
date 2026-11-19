import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (x: number) => Math.round(x * 100) / 100;
const on = (c: P, rad: number, deg: number): P => [
  round(c[0] + rad * Math.cos((deg * Math.PI) / 180)),
  round(c[1] + rad * Math.sin((deg * Math.PI) / 180)),
];
/** a circle with its centre O marked */
const circ = (c: P, rad: number): A[] => [
  { type: 'circle', center: c, r: rad },
  { type: 'circle', center: c, r: 0.12 },
  { type: 'point', at: [c[0] - 0.6, c[1] - 0.7], label: 'O' },
];
/** a radius of the circle drawn at angle deg */
const radius = (c: P, rad: number, deg: number, color = RED): A => ({
  type: 'line',
  from: c,
  to: on(c, rad, deg),
  color,
});
/** a diameter of the circle drawn at angle deg */
const diameter = (c: P, rad: number, deg: number, color = BLUE): A => ({
  type: 'line',
  from: on(c, rad, deg + 180),
  to: on(c, rad, deg),
  color,
});
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});

/** 4-sinf. Tushuncha darsi: aylana va doira, radius va diametr — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  conceptId: 'g4-circle',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Aylana va doira, radius va diametr',
    objectives: [
      'Aylana — markazdan bir xil uzoqlikdagi nuqtalar chizig‘i ekanini tushuntira oladi',
      'Aylana va doirani farqlaydi',
      'Radius va diametrni ko‘rsatadi, chizadi va d = r · 2, r = d : 2 bilan topadi',
      'Sirkul bilan berilgan radiusli aylana chiza oladi',
      'Nuqta doira ichida, aylanada yoki tashqarida yotishini radius bilan solishtirib aniqlaydi',
    ],
    prerequisites: ['Kesma va uning uzunligi', 'Ko‘paytirish va bo‘lish'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kesma va shakllar',
        goal: 'Kesma uzunligi va tanish shakllarni yangilash',
        keyPoints: ['Kesmaning ikki uchi bor', 'Uchburchak, kvadrat — burchakli shakllar'],
        exampleIdeas: ['Qaysi shaklning burchagi yo‘q?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega g‘ildirak dumaloq?',
        goal: 'Aylananing alohida xossasiga qiziqish uyg‘otish',
        keyPoints: ['G‘ildirak o‘qi doim bir xil balandlikda', 'Kvadrat g‘ildirak — silkinadi'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qoziq va arqon',
        goal: 'Markazdan bir xil uzoqlikdagi nuqtalar aylana hosil qilishini kashf qilish',
        keyPoints: ['Arqon uzunligi o‘zgarmaydi', 'Barcha nuqtalar qoziqdan bir xil uzoqlikda'],
        exampleIdeas: ['3 m arqon — har doim 3 m'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Aylana, doira, radius, diametr',
        goal: 'To‘rt tushuncha ta’rifi va d = r · 2',
        keyPoints: [
          'Aylana — chiziq, doira — aylana va uning ichi',
          'Radius — markazdan aylanagacha',
          'Diametr — markazdan o‘tadi, d = r · 2',
        ],
        exampleIdeas: ['r = 4 sm → d = 8 sm'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Sirkul bilan chizish va r = d : 2',
        goal: 'Sirkul bilan aylana chizish; diametrdan radiusni topish',
        keyPoints: ['Oyoqlar orasi — radius', 'Igna — markazda', 'r = d : 2'],
        exampleIdeas: ['d = 14 sm → r = 7 sm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'G‘ildirak → diametr → qatordagi doiralar → kvadrat ichidagi doira → nuqta qayerda?',
        keyPoints: [
          'd = 60 sm',
          'r = 9 dm',
          '3 doira, r = 2 sm',
          'kvadrat 10 sm',
          'r = 6 sm, 4 sm',
        ],
        exampleIdeas: ['30 sm', '18 dm', '12 sm', '5 sm', 'ichida'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Aylana va doirani adashtirish, d = r : 2 deb yozish, markazdan o‘tmagan kesmani diametr deyish',
        keyPoints: ['Aylana — faqat chiziq', 'd = r · 2', 'Diametr markazdan o‘tadi'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['Barcha radiuslar teng', 'd = r · 2, r = d : 2'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Kesmaning ikki uchi bor, uning uzunligini chizg'ich bilan o'lchaymiz. Uchburchak, kvadrat, to'g'ri to'rtburchak — kesmalardan tuzilgan, ularning burchaklari bor. Bugun burchaksiz, «dumaloq» shakl bilan tanishamiz.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval tanish shakllarni eslaylik. Uchburchak, kvadrat, to'g'ri to'rtburchak — ularning hammasi kesmalardan tuzilgan va burchaklari bor. Kesmaning uzunligini chizg'ich bilan o'lchaymiz.`,
          board: [
            { type: 'write', text: 'Kesmalardan tuzilgan shakllar', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-3, -3],
                [-5, 0.5],
              ],
            },
            rect(-1.5, -3, 1.5, 0),
            rect(3, -3, 7.5, -0.5),
          ],
        },
        {
          say: r`Lekin atrofimizda boshqacha shakllar ham bor: tarelka, soat, tanga, g'ildirak. Ularning birorta ham burchagi yo'q — ular dumaloq. Bugun aynan shunday shakl bilan tanishamiz.`,
          board: [
            { type: 'write', text: 'Burchaksiz shakl — dumaloq', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'circle', center: [0, -2.5], r: 2.5 },
          ],
        },
        {
          say: r`Qani, o'ylab ko'ring: quyidagi shakllardan qaysi birining birorta ham burchagi yo'q?`,
          board: [{ type: 'write', text: 'Qaysi shaklning burchagi yo‘q?', color: RED }],
          check: {
            question: 'Qaysi shaklning burchagi yo‘q?',
            choices: ['doira', 'kvadrat', 'uchburchak', 'to‘g‘ri to‘rtburchak'],
            answerIndex: 0,
            explanation: r`Doiraning chegarasi egri chiziq, unda burchak yo'q. Kvadrat va to'g'ri to'rtburchakda $4$ tadan, uchburchakda $3$ ta burchak bor.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Nega g'ildiraklar dumaloq qilinadi? Dumaloq g'ildirak aylanganda uning o'qi doim yerdan bir xil balandlikda bo'ladi — arava silkinmaydi. Kvadrat g'ildirakda o'q goh ko'tarilib, goh tushadi. Sababi — aylananing maxsus xossasida.`,
      steps: [
        {
          say: r`Bir savol: nega mashina g'ildiraklari dumaloq? Kvadrat g'ildirak yasasak nima bo'ladi? Kvadrat g'ildirak aylanganda o'qi goh ko'tariladi, goh tushadi — mashina sakrab-sakrab yuradi. Dumaloq g'ildirakning o'qi esa doim bir xil balandlikda.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nega g‘ildirak dumaloq?', color: RED },
            { type: 'line', from: [-8, -4], to: [8, -4] },
            ...circ([-4, -1.5], 2.5),
            rect(1.5, -4, 6.5, 1),
            { type: 'circle', center: [4, -1.5], r: 0.12 },
          ],
        },
        {
          say: r`Sababi shundaki, dumaloq shaklning barcha nuqtalari o'rtadagi nuqtadan bir xil uzoqlikda joylashgan. Kvadratda esa burchaklar uzoqroq, tomonlarning o'rtasi yaqinroq. Bu sirni bugun ochamiz.`,
          board: [
            { type: 'write', text: 'Barcha nuqtalar markazdan bir xil uzoqlikda', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Yaylovda echki qoziqqa $3$ m arqon bilan bog'langan. Arqonni tarang tortib aylanib yursa, u qoziqdan doim $3$ m uzoqlikda bo'ladi va yerda dumaloq iz qoldiradi. Bu chiziq — \textbf{aylana}, qoziq — uning \textbf{markazi}.`,
      steps: [
        {
          say: r`Yaylovda echki qoziqqa uch metrli arqon bilan bog'langan. Echki arqonni tarang tortib, aylanib yuradi. Arqon cho'zilmaydi ham, qisqarmaydi ham. Demak, echki har doim qoziqdan bir xil — uch metr uzoqlikda bo'ladi. Uning izi yerda dumaloq chiziq chizadi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qoziq va 3 m arqon', color: BLUE },
            ...circ([0, -2], 4),
            radius([0, -2], 4, 30),
            radius([0, -2], 4, 150),
            radius([0, -2], 4, 260),
            { type: 'point', at: [1.6, -0.4], label: '3 m' },
          ],
        },
        {
          say: r`Mana shu dumaloq chiziq — aylana. Qoziq turgan nuqta — aylananing markazi. Aylananing har bir nuqtasi markazdan bir xil uzoqlikda. Qog'ozda ham shunday chizish mumkin: ip va qalam bilan, yoki maxsus asbob — sirkul bilan.`,
          board: [
            {
              type: 'write',
              text: 'Aylana — markazdan bir xil uzoqlikdagi nuqtalar',
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Echki arqonni tarang tortib, aylanib yurmoqda. Shu paytda u qoziqdan qancha uzoqlikda bo'ladi?`,
          board: [{ type: 'write', text: '3 m arqon: qoziqdan qancha uzoq?', color: RED }],
          check: {
            question: 'Echki qoziqdan qancha uzoqlikda bo‘ladi?',
            choices: ['doim $3$ m', 'doim $6$ m', 'goh $3$ m, goh $6$ m', 'doim $9$ m'],
            answerIndex: 0,
            explanation: r`Arqon tarang va uzunligi o'zgarmaydi — echki doim qoziqdan $3$ m uzoqlikda. $6$ m — bu aylananing bir chetidan ikkinchi chetigacha bo'lgan masofa.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\textbf{Aylana} — tekislikning bitta nuqtadan (\textbf{markaz}dan) bir xil uzoqlikda yotgan barcha nuqtalaridan iborat chiziq. \textbf{Doira} — aylana va uning ichidagi qism.
\end{definition}
\begin{definition}
\textbf{Radius} ($r$) — markazni aylananing istalgan nuqtasi bilan tutashtiruvchi kesma. \textbf{Diametr} ($d$) — aylananing ikki nuqtasini tutashtiruvchi va \emph{markazdan o'tadigan} kesma.
\end{definition}
\begin{rule}
Aylananing barcha radiuslari teng. Diametr ikki radiusdan iborat: $\ d = r \cdot 2$.
\end{rule}`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Aylana — markazdan bir xil uzoqlikdagi nuqtalardan iborat chiziq. Doira — aylana va uning ichidagi hamma joy. Halqa — aylanaga o'xshaydi, tanga — doiraga. Aylana — chegara, doira — butun «pirog».`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Aylana — chiziq (halqa)', color: BLUE },
            { type: 'write', text: 'Doira — aylana va uning ichi (tanga)', color: GREEN },
            { type: 'circle', center: [-4, -2.5], r: 2.5 },
            ...range(0, 5).map((k): A => ({ type: 'circle', center: [4, -2.5], r: 0.5 * (k + 1) })),
          ],
        },
        {
          say: r`Markazni aylananing istalgan nuqtasi bilan tutashtiruvchi kesma — radius. Uni r harfi bilan belgilaymiz. Echkining arqoni — bu radius! Aylananing hamma radiuslari teng. Aylananing ikki nuqtasini tutashtirib, markazdan o'tadigan kesma — diametr. Uni d harfi bilan belgilaymiz.`,
          board: [
            { type: 'write', text: r`Radius $r$ — markazdan aylanagacha`, color: RED },
            { type: 'write', text: r`Diametr $d$ — markaz orqali`, color: BLUE },
            ...circ([0, -3], 3.5),
            radius([0, -3], 3.5, 60),
            diameter([0, -3], 3.5, 180),
            { type: 'point', at: [1.3, -1.8], label: 'r' },
            { type: 'point', at: [-2.2, -3.8], label: 'd' },
          ],
        },
        {
          say: r`Rasmga qarang: diametr ikkita radiusdan tuzilgan — markazgacha bitta radius, markazdan keyin yana bitta. Demak, diametr radiusdan ikki marta uzun: d teng r karra ikki.`,
          board: [
            { type: 'formula', latex: r`d = r \cdot 2` },
            { type: 'box', color: RED },
            ...circ([0, -3.5], 3),
            radius([0, -3.5], 3, 0, RED),
            radius([0, -3.5], 3, 180, GREEN),
            { type: 'point', at: [1.2, -3.2], label: 'r' },
            { type: 'point', at: [-1.8, -3.2], label: 'r' },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Aylananing radiusi to'rt santimetr. Uning diametri necha santimetr?`,
          board: [{ type: 'write', text: r`$r = 4$ sm, $\ d = \ ?$`, color: RED }],
          check: {
            question: 'Diametri:',
            choices: ['$8$ sm', '$2$ sm', '$16$ sm', '$4$ sm'],
            answerIndex: 0,
            explanation: r`$d = r \cdot 2 = 4 \cdot 2 = 8$ sm. ($2 = 4 : 2$ — teskari amal; $16 = 4 \cdot 4$; $4$ sm — bu radiusning o'zi.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Sirkul bilan aylana chizish.}
\begin{enumerate}
\item Sirkul oyoqlari orasini chizg'ich bo'yicha radiusga teng qilib ochamiz.
\item Ignali oyog'ini markazga qo'yamiz.
\item Ignani qimirlatmay, qalamli oyog'ini bir marta aylantiramiz.
\end{enumerate}
\textbf{Diametrdan radiusni topish:} $\ r = d : 2$. Masalan, $d = 14$ sm $\Rightarrow r = 14 : 2 = 7$ sm.`,
      steps: [
        {
          say: r`Aylanani sirkul bilan chizamiz. Uch qadam. Sirkul oyoqlari orasini chizg'ich bo'yicha radiusga teng qilib ochamiz. Ignali oyog'ini markazga qo'yamiz. Ignani qimirlatmay, qalamli oyog'ini bir marta aylantiramiz. Tayyor!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) oyoqlar orasi = r 2) igna — markazda 3) aylantir',
              color: BLUE,
            },
            ...circ([0, -3], 3.5),
            { type: 'line', from: [0, -3], to: [1.5, 1.5], color: GRAY },
            { type: 'line', from: [1.5, 1.5], to: [3.5, -3], color: GRAY },
            { type: 'point', at: [3.7, -3.6], label: 'qalam' },
          ],
        },
        {
          say: r`Teskari masala ham bor. Diametr ma'lum bo'lsa, radius qancha? Diametr — ikki radius, demak radius — diametrning yarmi: r teng d bo'lingan ikki. Masalan, diametr o'n to'rt santimetr bo'lsa, radius — yetti santimetr.`,
          board: [
            { type: 'formula', latex: r`r = d : 2` },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`$d = 14$ sm $\Rightarrow r = 14 : 2 = 7$ sm`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Tarelkaning diametri yigirma santimetr. Uning radiusi necha santimetr?`,
          board: [{ type: 'write', text: r`$d = 20$ sm, $\ r = \ ?$`, color: RED }],
          check: {
            question: 'Radiusi:',
            choices: ['$10$ sm', '$40$ sm', '$20$ sm', '$18$ sm'],
            answerIndex: 0,
            explanation: r`$r = d : 2 = 20 : 2 = 10$ sm. ($40 = 20 \cdot 2$ — teskari amal; $20$ sm — bu diametr; $18 = 20 - 2$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Velosiped g'ildiragining diametri $60$ sm. Radiusini toping.
\end{example}
\begin{solution}
$r = 60 : 2 = 30$ sm.
\end{solution}
\begin{example}
Aylananing radiusi $9$ dm. Diametrini toping.
\end{example}
\begin{solution}
$d = 9 \cdot 2 = 18$ dm.
\end{solution}
\begin{example}
Uchta bir xil doira bir qatorga bir-biriga tegib turadi. Har birining radiusi $2$ sm. Qatorning uzunligi qancha?
\end{example}
\begin{solution}
Har bir doiraning diametri $4$ sm; $\ 4 \cdot 3 = 12$ sm.
\end{solution}
\begin{example}
Tomoni $10$ sm bo'lgan kvadrat ichiga uning tomonlariga tegib turadigan doira chizildi. Doiraning radiusini toping.
\end{example}
\begin{solution}
Diametr kvadrat tomoniga teng: $d = 10$ sm, $\ r = 5$ sm.
\end{solution}
\begin{example}
Doiraning radiusi $6$ sm. Markazdan $4$ sm uzoqlikdagi nuqta qayerda yotadi?
\end{example}
\begin{solution}
$4 < 6$ — nuqta doira ichida.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: velosiped g'ildiragining diametri oltmish santimetr. Radiusi qancha? Radius — diametrning yarmi: oltmish bo'lingan ikki — o'ttiz santimetr. Bu g'ildirak o'qidan shinasigacha bo'lgan masofa.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $d = 60$ sm, $\ r = 60 : 2 = 30$ sm`, color: GREEN },
            ...circ([0, -2.5], 3.5),
            diameter([0, -2.5], 3.5, 0),
            radius([0, -2.5], 3.5, 90),
          ],
        },
        {
          say: r`Ikkinchisi: aylananing radiusi to'qqiz detsimetr. Diametri qancha?`,
          board: [{ type: 'write', text: r`2) $r = 9$ dm, $\ d = \ ?$`, color: BLUE }],
          check: {
            question: 'Diametri:',
            choices: ['$18$ dm', '$81$ dm', '$11$ dm', '$27$ dm'],
            answerIndex: 0,
            explanation: r`$d = 9 \cdot 2 = 18$ dm. ($81 = 9 \cdot 9$; $\ 11 = 9 + 2$; $\ 27 = 9 \cdot 3$.)`,
          },
        },
        {
          say: r`Uchinchisi: uchta bir xil doira bir qatorga, bir-biriga tegib turibdi. Har birining radiusi ikki santimetr. Butun qatorning uzunligi qancha? Rasmga qarang: qatorga nechta diametr sig'gan?`,
          board: [
            { type: 'write', text: r`3) $3$ ta doira, $r = 2$ sm`, color: BLUE },
            ...circ([-4, -2], 2),
            ...circ([0, -2], 2),
            ...circ([4, -2], 2),
            { type: 'line', from: [-6, -4.5], to: [6, -4.5], color: RED },
          ],
          check: {
            question: 'Qatorning uzunligi:',
            choices: ['$12$ sm', '$6$ sm', '$8$ sm', '$24$ sm'],
            answerIndex: 0,
            explanation: r`Har bir doiraning diametri $2 \cdot 2 = 4$ sm, uchta diametr: $4 \cdot 3 = 12$ sm. ($6 = 2 \cdot 3$ — radiuslar olingan; $8$ — faqat ikki doira; $24$ — diametr ikki marta ko'paytirilgan.)`,
          },
        },
        {
          say: r`To'rtinchisi: tomoni o'n santimetr bo'lgan kvadrat ichiga doira chizildi, u kvadratning to'rttala tomoniga tegib turibdi. Doiraning radiusi qancha?`,
          board: [
            { type: 'write', text: r`4) kvadrat tomoni $10$ sm, $\ r = \ ?$`, color: BLUE },
            rect(-3.5, -5.5, 3.5, 1.5),
            ...circ([0, -2], 3.5),
            diameter([0, -2], 3.5, 0),
          ],
          check: {
            question: 'Doiraning radiusi:',
            choices: ['$5$ sm', '$10$ sm', '$20$ sm', '$40$ sm'],
            answerIndex: 0,
            explanation: r`Diametr kvadrat tomoniga teng: $d = 10$ sm, $\ r = 10 : 2 = 5$ sm. ($10$ sm — bu diametr; $20 = 10 \cdot 2$; $40$ — kvadratning perimetri.)`,
          },
        },
        {
          say: r`Beshinchisi: doiraning radiusi olti santimetr. Markazdan to'rt santimetr uzoqlikdagi nuqta qayerda yotadi? Masofani radius bilan solishtiring.`,
          board: [
            { type: 'write', text: r`5) $r = 6$ sm; nuqta markazdan $4$ sm da`, color: BLUE },
            ...circ([0, -2.5], 3.6),
            { type: 'line', from: [0, -2.5], to: [2.4, -2.5], color: GREEN },
            { type: 'circle', center: [2.4, -2.5], r: 0.15 },
          ],
          check: {
            question: 'Nuqta qayerda yotadi?',
            choices: ['doira ichida', 'aylana ustida', 'doiradan tashqarida', 'markazda'],
            answerIndex: 0,
            explanation: r`$4 < 6$: nuqta markazga aylanadan yaqinroq — doira ichida. Aylana ustidagi nuqtalar markazdan aynan $6$ sm uzoqlikda, tashqaridagilar — $6$ sm dan uzoqroqda.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Aylana va doirani adashtirish. Aylana — faqat chiziq (halqa), doira — aylana va uning ichi (tanga).
\end{remark}
\begin{remark}[2-xato]
Diametrni radiusning yarmi deb hisoblash: «$r = 6$ sm, $d = 3$ sm» — \emph{noto'g'ri}. Diametr katta: $d = r \cdot 2 = 12$ sm.
\end{remark}
\begin{remark}[3-xato]
Markazdan o'tmagan kesmani diametr deyish. Diametr albatta markazdan o'tadi; u aylananing ikki nuqtasini tutashtiruvchi eng uzun kesma.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — aylana va doirani adashtirish. Aylana — faqat chegara chiziq, xuddi halqa. Doira — ichi bilan birga, xuddi tanga. Ikkinchisi — diametrni radiusdan kichik deb o'ylash. Diametr — ikki radius, u har doim radiusdan ikki marta uzun.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Aylana — halqa, doira — tanga', color: BLUE },
            { type: 'write', text: r`$r = 6$, $d = 3$ ✗ $\quad d = 6 \cdot 2 = 12$ ✓`, color: RED },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — markazdan o'tmagan kesmani diametr deyish. Qarang: qizil kesma aylananing ikki nuqtasini tutashtiradi, lekin markazdan o'tmaydi — u diametr emas va diametrdan qisqa. Ko'k kesma markazdan o'tadi — mana u diametr.`,
          board: [
            { type: 'write', text: 'Diametr albatta markazdan o‘tadi', color: GREEN },
            { type: 'underline', color: GREEN },
            ...circ([0, -2.5], 3.5),
            { type: 'line', from: on([0, -2.5], 3.5, 110), to: on([0, -2.5], 3.5, 20), color: RED },
            diameter([0, -2.5], 3.5, 160),
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta fikrdan faqat bittasi to'g'ri. Qaysi biri? Ta'riflarni eslang.`,
          board: [{ type: 'write', text: 'Qaysi fikr to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi fikr to‘g‘ri?',
            choices: [
              'Aylana — bu chiziq va uning ichi',
              r`$r = 5$ sm bo'lsa, $d = 10$ sm`,
              r`$d = 12$ sm bo'lsa, $r = 24$ sm`,
              'Aylananing ikki nuqtasini tutashtiruvchi har qanday kesma — diametr',
            ],
            answerIndex: 1,
            explanation: r`$d = 5 \cdot 2 = 10$ sm ✓. Qolganlari: chiziq va uning ichi — bu doira; $d = 12$ sm bo'lsa, $r = 6$ sm; diametr markazdan o'tishi shart.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Aylana — markazdan bir xil uzoqlikdagi nuqtalar chizig'i; doira — aylana va uning ichi.
\item Radius — markazdan aylanagacha; barcha radiuslar teng.
\item Diametr — markazdan o'tadi: $d = r \cdot 2$, $\ r = d : 2$.
\item Nuqta: markazgacha masofa $< r$ — ichida, $= r$ — aylanada, $> r$ — tashqarida.
\end{itemize}
\textbf{Keyingi mavzular:} fazoviy jismlar — kub, parallelepiped, piramida; 6-sinfda — aylana uzunligi va doira yuzi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Aylana — markazdan bir xil uzoqlikdagi nuqtalar chizig'i, doira — aylana va uning ichi. Radius — markazdan aylanagacha, barcha radiuslar teng. Diametr — markazdan o'tadi va ikki radiusga teng. Diametrni topish uchun radiusni ikkiga ko'paytiramiz, radiusni topish uchun diametrni ikkiga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Aylana — chiziq, doira — ichi bilan' },
            { type: 'formula', latex: r`d = r \cdot 2, \qquad r = d : 2` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Barcha radiuslar teng', color: GREEN },
          ],
        },
        {
          say: r`Uyda ip va qalam bilan katta aylana chizib ko'ring: ipning bir uchini barmoq bilan bosib turing, ikkinchi uchiga qalam bog'lang. Ip — radius! Keyingi darsda kub va piramida kabi jismlar bilan tanishamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Uyga: ip bilan aylana chiz', color: GRAY }],
        },
      ],
    },
  ],
};
