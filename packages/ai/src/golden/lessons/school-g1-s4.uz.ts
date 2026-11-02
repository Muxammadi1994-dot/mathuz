import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** x-coordinate of the mark k (cm) on the drawn ruler. */
const rx = (k: number) => -6 + 1.5 * k;
/** A ruler 0..8 cm whose top edge is at height y. */
const ruler = (y: number) => [
  {
    type: 'polygon' as const,
    points: [
      [-6.8, y - 2],
      [6.8, y - 2],
      [6.8, y],
      [-6.8, y],
    ] as P[],
  },
  ...Array.from({ length: 9 }, (_, k) => ({
    type: 'line' as const,
    from: [rx(k), y] as P,
    to: [rx(k), y - 0.7] as P,
  })),
  ...Array.from({ length: 9 }, (_, k) => ({
    type: 'point' as const,
    at: [rx(k), y - 1.3] as P,
    label: String(k),
  })),
];

/** 1-sinf. Geometrik shakllar va uzunlikni o'lchash — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s4',
  locale: 'uz',
  grade: 1,
  plan: {
    title: "Shakllar va o'lchash",
    objectives: [
      "Doira, uchburchak, kvadrat va to'g'ri to'rtburchakni taniy oladi",
      "Shaklning tomonlari va burchaklarini to'g'ri sanay oladi",
      "Chizg'ich bilan kesma uzunligini santimetrda o'lchay oladi",
      "Uzunliklarni qo'shib va ayirib, masalalar yecha oladi",
    ],
    prerequisites: [
      '10 gacha sanash',
      "10 ichida qo'shish va ayirish",
      'Taqqoslash: katta, kichik',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Atrofimizdagi shakllar',
        goal: 'Bola bilgan shakllarni hayotiy narsalar orqali eslash',
        keyPoints: [
          "Tanga, soat — doiraga o'xshaydi",
          "Daftar varag'i — to'g'ri to'rtburchak",
          'Uchburchak, kvadrat',
        ],
        exampleIdeas: ['tanga — doira', "daftar — to'g'ri to'rtburchak"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Uycha va ikki qalam',
        goal: "Shakllarni bilish va uzunlikni o'lchash nega kerakligini ko'rsatish",
        keyPoints: [
          "Uycha shakllardan yig'iladi",
          "Qaysi qalam uzun? Ko'z bilan aniq aytib bo'lmaydi — o'lchash kerak",
        ],
        exampleIdeas: ['kvadrat + uchburchak = uycha', 'ikki qalam'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tomon va burchaklarni sanaymiz',
        goal: "Shaklning tomonlari va burchaklari soni bir xil ekanini o'quvchi o'zi payqashi",
        keyPoints: [
          'Uchburchak: 3 ta tomon, 3 ta burchak',
          "Kvadrat va to'g'ri to'rtburchak: 4 tadan",
          "Doira: tomon ham, burchak ham yo'q",
          'Beshburchak: 5 tadan',
        ],
        exampleIdeas: ['uchburchak 3', 'kvadrat 4', 'beshburchak 5'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Shakllar va santimetr',
        goal: 'Shakllar nomini, kvadratning xossasini va uzunlik birligi santimetrni aniq aytish',
        keyPoints: [
          "Tomon — to'g'ri chiziq bo'lagi, burchak — tomonlar uchrashgan joy",
          'Kvadratning hamma tomonlari teng',
          'Uzunlik birligi — santimetr (sm)',
          "Chizg'ichda har bir oraliq — 1 sm",
        ],
        exampleIdeas: ['kvadrat: 4 ta teng tomon', '1 sm'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Chizg'ich bilan o'lchash",
        goal: "O'lchashning aniq tartibini o'rgatish",
        keyPoints: [
          "Chizg'ichning 0 belgisini kesmaning bir uchiga qo'yamiz",
          "Chizg'ich kesma bo'ylab yotishi kerak",
          'Ikkinchi uchi qaysi sonda — shuncha santimetr',
          'Javobga «sm» ni yozamiz',
        ],
        exampleIdeas: ['6 sm lik kesma'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: shakllarni sanash → burchaklar soni → o'lchash → uzunliklarni qo'shish/ayirish → topishmoq",
        keyPoints: [
          "Uycha rasmida to'rtburchaklar",
          'Ikki uchburchakning burchaklari',
          "Kesmani o'lchash",
          'Ikki kesmani birlashtirish',
          'Qaysi tasma uzun va qanchaga',
          'Rasmda nechta uchburchak yashiringan',
        ],
        exampleIdeas: [
          "3 ta to'rtburchak",
          '3 + 3 = 6',
          '4 sm',
          '5 + 3 = 8 sm',
          '9 − 4 = 5 sm',
          '3 ta uchburchak',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "O'lchash va sanashdagi xatolarni ko'rib, tuzatish",
        keyPoints: [
          "Chizg'ichni 0 dan emas, 1 dan qo'yish — javob 1 sm ko'p chiqadi",
          'Bitta burchakni ikki marta sanash',
          "Qiyshaygan kvadratni kvadrat emas deb o'ylash",
        ],
        exampleIdeas: ['1 dan 7 gacha — 6 sm, 7 sm emas', "kvadratni burchagida turg'azish"],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Uchburchakda 3 ta, kvadrat va to'g'ri to'rtburchakda 4 tadan tomon va burchak bor, doirada esa ular yo'q.",
          "Uzunlikni chizg'ich bilan o'lchaymiz: 0 belgisini kesmaning bir uchiga qo'yib, ikkinchi uchidagi sonni o'qiymiz.",
          "Uzunlik birligi — santimetr, uzunliklarni xuddi sonlardek qo'shish va ayirish mumkin.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Atrofimizga qarang: narsalar \textbf{shakllarga} o'xshaydi.
\begin{itemize}
\item Tanga, soat, tarelka — \textbf{doira}.
\item Daftar varag'i, eshik — \textbf{to'g'ri to'rtburchak}.
\item Shaxmat taxtasining katagi — \textbf{kvadrat}.
\item Uchburchak shaklidagi yo'l belgisi — \textbf{uchburchak}.
\end{itemize}`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun biz shakllar olamiga sayohat qilamiz. Doskaga qarang: doira, kvadrat va uchburchak. Atrofingizda ularga o'xshash narsalar bormi? Masalan, soat — doiraga o'xshaydi!`,
          board: [
            { type: 'write', text: 'Shakllar olami', color: BLUE },
            { type: 'circle', center: [-5, -1], r: 1.8 },
            {
              type: 'polygon',
              points: [
                [-2, -2.8],
                [1.5, -2.8],
                [1.5, 0.7],
                [-2, 0.7],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -2.8],
                [7, -2.8],
                [5, 0.8],
              ],
            },
            { type: 'write', text: 'doira, kvadrat, uchburchak' },
          ],
        },
        {
          say: r`Daftaringiz varag'i qanday shaklda? U to'g'ri to'rtburchak — uzunroq kvadratga o'xshaydi. Endi bir savol: cho'ntagingizdagi tanga qaysi shaklga o'xshaydi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Daftar varag'i — to'g'ri to'rtburchak", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3, -4],
                [3, -4],
                [3, 4],
                [-3, 4],
              ],
            },
          ],
          check: {
            question: "Tanga qaysi shaklga o'xshaydi?",
            choices: ['Doira', 'Kvadrat', 'Uchburchak'],
            answerIndex: 0,
            explanation: "Tanga yumaloq, uning burchaklari yo'q — u doiraga o'xshaydi.",
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[uycha]
Uychani shakllardan yig'amiz: devori — \textbf{kvadrat}, tomi — \textbf{uchburchak}, eshigi — \textbf{to'g'ri to'rtburchak}, quyosh — \textbf{doira}.
\end{example}
\begin{example}[ikki qalam]
Stolda ikkita qalam turibdi, ular bir-biridan surilib yotibdi. Qaysi biri uzun? Ko'z bilan qarab aniq aytish qiyin. Buni bilish uchun \textbf{o'lchash} kerak.
\end{example}`,
      steps: [
        {
          say: r`Qarang, shakllardan uycha yasadim! Devori — kvadrat, tomi — uchburchak, eshigi — to'g'ri to'rtburchak, quyosh esa — doira. Shakllarni bilsak, har qanday rasmni yig'a olamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -5],
                [3, -5],
                [3, 1],
                [-3, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, 1],
                [4, 1],
                [0, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0.8, -5],
                [2.2, -5],
                [2.2, -1.5],
                [0.8, -1.5],
              ],
            },
            { type: 'circle', center: [6, 5], r: 1.2 },
            { type: 'write', text: 'Uycha: kvadrat, uchburchak, doira', color: BLUE },
          ],
        },
        {
          say: r`Endi ikkita qalamga qarang. Ular surilib yotibdi — qaysi biri uzun? Siz qanday o'ylaysiz? Ko'z bizni aldashi mumkin, shuning uchun bugun uzunlikni chizg'ich bilan o'lchashni ham o'rganamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qaysi qalam uzun?', color: BLUE },
            { type: 'line', from: [-6, 2], to: [0, 2], color: BLUE },
            { type: 'line', from: [-1, -1], to: [6.5, -1], color: RED },
            { type: 'write', text: "Ko'z aldaydi — o'lchash kerak!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Shaklni chegaralab turgan to'g'ri chiziqlar — uning \textbf{tomonlari}. Tomonlar uchrashgan joylar — \textbf{burchaklari} (uchlari).

\textbf{Sanaymiz:}
\begin{itemize}
\item uchburchakda $3$ ta tomon va $3$ ta burchak;
\item kvadratda $4$ ta tomon va $4$ ta burchak;
\item beshburchakda $5$ ta tomon va $5$ ta burchak;
\item doirada tomon ham, burchak ham yo'q.
\end{itemize}
Har bir ko'pburchakda tomonlar soni burchaklar soniga teng!`,
      steps: [
        {
          say: r`Keling, uchburchakni tekshiramiz. Burchaklarini raqamlab chiqdim: bir, ikki, uch. Tomonlarini sanaymiz: bitta, ikkita, uchta. Uchta burchak va uchta tomon — shuning uchun u «uch-burchak»!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [0, 4],
              ],
              labels: ['1', '2', '3'],
            },
            { type: 'write', text: 'Uchburchak: 3 ta tomon, 3 ta burchak', color: GREEN },
          ],
        },
        {
          say: r`Endi kvadrat. Burchaklarini sanaymiz: bir, ikki, uch, to'rt. Tomonlari ham to'rtta. Doiraga qarang-chi: unda birorta ham burchak yo'q, u silliq va yumaloq.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-1, -3],
                [-1, 3],
                [-7, 3],
              ],
              labels: ['1', '2', '3', '4'],
            },
            { type: 'circle', center: [4, 0], r: 3 },
            { type: 'write', text: "Kvadrat: 4 ta. Doira: burchagi yo'q", color: GREEN },
          ],
        },
        {
          say: r`Bu shakl — beshburchak. Qani, o'zingiz sanang: nechta burchagi bor? Bitta burchakdan boshlab, aylana bo'ylab yuring va hech birini ikki marta sanamang.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 4],
                [3.8, 1.2],
                [2.4, -3.2],
                [-2.4, -3.2],
                [-3.8, 1.2],
              ],
            },
            { type: 'write', text: 'Nechta burchak?', color: RED },
          ],
          check: {
            question: 'Beshburchakda nechta burchak bor?',
            choices: ['5', '4', '6'],
            answerIndex: 0,
            explanation:
              "Aylana bo'ylab sanaymiz: $1, 2, 3, 4, 5$. Nomi ham aytib turibdi: besh-burchak.",
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\textbf{Uchburchak} — $3$ ta tomoni va $3$ ta burchagi bor shakl. \textbf{To'rtburchak} — $4$ ta tomoni va $4$ ta burchagi bor shakl.
\end{definition}
\begin{property}
\textbf{Kvadratning} hamma $4$ ta tomoni teng. \textbf{To'g'ri to'rtburchakning} qarama-qarshi tomonlari teng. \textbf{Doirada} tomon ham, burchak ham yo'q.
\end{property}
\begin{definition}
Uzunlik birligi — \textbf{santimetr}, qisqacha \textbf{sm}. Chizg'ichdagi ikki qo'shni son orasidagi masofa — $1$ sm.
\end{definition}`,
      steps: [
        {
          say: r`Endi shakllarning ismlarini aniq aytamiz. Uchta tomoni bor shakl — uchburchak, to'rtta tomoni bor shakl — to'rtburchak. Kvadrat — alohida to'rtburchak: uning hamma tomonlari bir xil uzunlikda.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3 ta tomon — uchburchak', color: BLUE },
            { type: 'write', text: "4 ta tomon — to'rtburchak", color: BLUE },
            { type: 'write', text: 'Kvadrat: hamma tomonlari teng', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uzunlikni o'lchash uchun o'lchov birligi kerak. U — santimetr, qisqacha «sm» deb yozamiz. Chizg'ichga qarang: ikki qo'shni son orasi — bir santimetr. Taxminan sizning tirnog'ingiz kengligicha!`,
          board: [
            { type: 'write', text: 'Uzunlik birligi: santimetr (sm)', color: BLUE },
            { type: 'underline', color: BLUE },
            ...ruler(-3),
            { type: 'line', from: [rx(0), -2.5], to: [rx(1), -2.5], color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'raylik, shakllarni yaxshi bildingizmi? Doirada nechta burchak bor? O'ylab, javob bering.`,
          board: [{ type: 'write', text: 'Doirada nechta burchak?', color: RED }],
          check: {
            question: 'Doirada nechta burchak bor?',
            choices: ['0', '1', '4'],
            answerIndex: 0,
            explanation: "Doira yumaloq, unda tomon ham, burchak ham yo'q: $0$ ta.",
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[o'lchash tartibi]
\begin{enumerate}
\item Chizg'ichning \textbf{$0$} belgisini kesmaning bir uchiga qo'yamiz.
\item Chizg'ich kesma bo'ylab, uning ustida yotishi kerak.
\item Kesmaning ikkinchi uchi qaysi songa to'g'ri kelsa, kesma shuncha santimetr.
\item Javobga «sm» ni qo'shib yozamiz.
\end{enumerate}
\end{rule}
\begin{example}
Kesmaning bir uchi $0$ da, ikkinchi uchi $6$ da. Kesma uzunligi $6$ sm.
\end{example}`,
      steps: [
        {
          say: r`Endi chizg'ich bilan qanday o'lchashni o'rganamiz. To'rtta qadam bor. Eng muhimi — birinchisi: chizg'ichning nol belgisini kesmaning boshiga qo'yamiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'lchash tartibi", color: BLUE },
            { type: 'write', text: "1) 0 belgisini kesma boshiga qo'yamiz" },
            { type: 'write', text: "2) Chizg'ich kesma bo'ylab yotadi" },
            { type: 'write', text: "3) Ikkinchi uchidagi sonni o'qiymiz" },
            { type: 'write', text: '4) Javobga «sm» yozamiz' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qarang: qizil kesmaning boshi chizg'ichning nolida turibdi. Oxiri qaysi songa to'g'ri keldi? Oltiga! Demak kesmaning uzunligi olti santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(6), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: 'Kesma: 6 sm', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz o'lchang. Ko'k kesmaning boshi nolda. Oxiri qaysi sonda turibdi? Barmog'ingiz bilan ko'rsatib, javob bering.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(7), 1], color: BLUE },
            ...ruler(0),
          ],
          check: {
            question: "Ko'k kesmaning boshi 0 da, oxiri 7 da. Uning uzunligi qancha?",
            choices: ['7 sm', '6 sm', '8 sm'],
            answerIndex: 0,
            explanation: "Boshi $0$ da bo'lsa, oxiridagi son — uzunlik: $7$ sm.",
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[uycha]
Uycha rasmida devor (kvadrat), deraza (kvadrat) va eshik (to'g'ri to'rtburchak) bor. Rasmda nechta to'rtburchak bor?
\end{example}
\begin{solution}
Devor, deraza, eshik — $3$ ta to'rtburchak.
\end{solution}
\begin{example}
$2$ ta uchburchakda jami nechta burchak bor?
\end{example}
\begin{solution}
Har birida $3$ tadan: $3+3=6$ ta burchak.
\end{solution}
\begin{example}
Kesmaning bir uchi chizg'ichning $0$ belgisida, ikkinchisi $4$ belgisida. Kesma uzunligi qancha?
\end{example}
\begin{solution}
$4$ sm.
\end{solution}
\begin{example}
$5$ sm va $3$ sm lik ikki kesmani ketma-ket qo'ydik. Hosil bo'lgan chiziq uzunligi qancha?
\end{example}
\begin{solution}
$5+3=8$ sm.
\end{solution}
\begin{example}[tasmalar]
Qizil tasma $9$ sm, ko'k tasma $4$ sm. Qizil tasma ko'kidan qancha uzun?
\end{example}
\begin{solution}
$9-4=5$ sm uzun.
\end{solution}
\begin{example}[yashiringan uchburchaklar]
Uchburchakning yuqori uchidan pastki tomonigacha bitta chiziq tortildi. Rasmda nechta uchburchak bor?
\end{example}
\begin{solution}
$2$ ta kichik uchburchak (chapda va o'ngda) va $1$ ta katta uchburchak (butun shakl). Jami $3$ ta.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: uychada nechta to'rtburchak bor? Devor — bitta, deraza — ikkita, eshik — uchta. Uchta to'rtburchak!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -5],
                [3, -5],
                [3, 1],
                [-3, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, 1],
                [4, 1],
                [0, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2, -1.5],
                [-0.5, -1.5],
                [-0.5, 0],
                [-2, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0.8, -5],
                [2.2, -5],
                [2.2, -1.5],
                [0.8, -1.5],
              ],
            },
            {
              type: 'write',
              text: "1) To'rtburchaklar: devor, deraza, eshik — 3 ta",
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi: ikkita uchburchakda jami nechta burchak bor? Har birida uchtadan. Uch qo'shuv uch — olti burchak. Mana, shakllar va hisob do'stlashdi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [-2, -2],
                [-4.5, 2.5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -2],
                [7, -2],
                [4.5, 2.5],
              ],
            },
            { type: 'write', text: '2) $3 + 3 = 6$ ta burchak', color: GREEN },
          ],
          check: {
            question: '2 ta kvadratda jami nechta burchak bor?',
            choices: ['8', '6', '4'],
            answerIndex: 0,
            explanation: r`Har bir kvadratda $4$ ta burchak: $4+4=8$.`,
          },
        },
        {
          say: r`Uchinchisi — o'lchash. Kesmaning boshi nolda, oxiri to'rtda. Demak uzunligi to'rt santimetr. Javobga «sm» yozishni unutmaymiz!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(4), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: '3) Kesma: 4 sm', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi: besh santimetrli ko'k kesma va uch santimetrli qizil kesmani ketma-ket qo'ydik. Butun chiziq qancha? Besh qo'shuv uch — sakkiz santimetr. Chizg'ichda ham sakkizga yetdi, qarang!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(5), 1], color: BLUE },
            { type: 'line', from: [rx(5), 1], to: [rx(8), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: '4) $5 + 3 = 8$ sm', color: GREEN },
          ],
        },
        {
          say: r`Beshinchisi: qizil tasma to'qqiz santimetr, ko'k tasma to'rt santimetr. Qizili qancha uzun? Ortiqcha qismini topamiz — ayiramiz: to'qqiz ayiruv to'rt — besh santimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "5) Qizil: 9 sm, ko'k: 4 sm", color: BLUE },
            { type: 'line', from: [-6.75, 0], to: [6.75, 0], color: RED },
            { type: 'line', from: [-6.75, -2], to: [-0.75, -2], color: BLUE },
            { type: 'write', text: '$9 - 4 = 5$ sm uzun', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: 'Bir tasma 8 sm, ikkinchisi 6 sm. Birinchisi qancha uzun?',
            choices: ['2 sm', '14 sm', '3 sm'],
            answerIndex: 0,
            explanation: r`Farqini topamiz: $8-6=2$ sm.`,
          },
        },
        {
          say: r`Va oxirgi — topishmoq! Uchburchakning tepasidan pastga bitta chiziq tortdim. Nechta uchburchak ko'ryapsiz? Ko'pchilik ikkita deydi. Lekin butun katta shakl ham uchburchak-ku! Ikkita kichik va bitta katta — jami uchta.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 4],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, -4], color: RED },
            { type: 'write', text: '6) 2 ta kichik + 1 ta katta = 3 ta', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Chizg'ichni $0$ dan emas, $1$ dan qo'yish. Kesma $1$ dan $7$ gacha bo'lsa, uni «$7$ sm» deyish \emph{noto'g'ri}: natija $1$ sm \textbf{ko'p} chiqadi. To'g'risi: $7-1=6$ sm. Yaxshisi — har doim $0$ dan o'lchang.
\end{remark}
\begin{remark}[2-xato]
Bitta burchakni ikki marta sanash. Bir burchakdan boshlab, aylana bo'ylab yuring va boshlagan joyga qaytganda to'xtang.
\end{remark}
\begin{remark}[3-xato]
Burchagi bilan pastga qarab turgan kvadratni «kvadrat emas» deb o'ylash. Shaklni aylantirsak, u o'zgarmaydi: tomonlari baribir $4$ ta va teng — bu kvadrat.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: chizg'ichni noldan emas, birdan qo'yish. Kesma birdan yettigacha — ba'zilar «yetti santimetr» deydi. Lekin oraliqlarni sanang: atigi oltita! Javob bitta ortiq chiqib qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(1), 1], to: [rx(7), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: '«7 sm» ✗   $7 - 1 = 6$ sm ✓', color: GREEN },
            { type: 'write', text: "Har doim 0 dan o'lchaymiz!", color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato: bitta burchakni ikki marta sanash. Aylana bo'ylab yurib, boshlagan joyimizga qaytganda yana «besh» deb qo'shib yuboramiz. Qoida: boshlagan burchakka qaytdingizmi — to'xtang!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
              labels: ['1', '2', '3', '4'],
            },
            { type: 'write', text: '1, 2, 3, 4, «5» ✗ → 4 ta ✓', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: kvadratni burchagida turg'izib qo'ysak, ba'zilar uni kvadrat emas deb o'ylaydi. Lekin shaklni aylantirsak, u o'zgarmaydi! Tomonlari baribir to'rtta va hammasi teng — bu o'sha kvadrat.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 4],
                [4, 0],
                [0, -4],
                [-4, 0],
              ],
            },
            { type: 'write', text: 'Aylantirsak ham — kvadrat ✓', color: GREEN },
          ],
          check: {
            question:
              "Kesmaning boshi chizg'ichning 1 belgisida, oxiri 6 belgisida. Uning uzunligi qancha?",
            choices: ['5 sm', '6 sm', '7 sm'],
            answerIndex: 0,
            explanation: r`Oraliqlarni sanaymiz: $6-1=5$ sm. $6$ sm deyish — chizg'ichni $1$ dan qo'yish xatosi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Uchburchak — $3$ ta tomon va burchak; kvadrat va to'g'ri to'rtburchak — $4$ tadan; doirada ular yo'q.
\item Kvadratning hamma tomonlari teng.
\item Uzunlik birligi — santimetr (sm). O'lchashda chizg'ichning $0$ belgisini kesma boshiga qo'yamiz.
\item Uzunliklarni qo'shish va ayirish mumkin: $5$ sm $+$ $3$ sm $= 8$ sm.
\end{itemize}
\textbf{Keyingi darslar:} $100$ gacha sonlar, detsimetr va metr.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uchburchakda uchta, kvadrat va to'g'ri to'rtburchakda to'rttadan tomon va burchak bor, doirada esa ular yo'q. Uzunlikni chizg'ich bilan o'lchaymiz va har doim noldan boshlaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Uchburchak — 3, kvadrat — 4, doira — 0' },
            { type: 'write', text: "O'lchash — 0 dan, birligi — sm", color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: '$5 + 3 = 8$ sm, $9 - 4 = 5$ sm', color: GREEN },
          ],
        },
        {
          say: r`Ikki qalamni eslaysizmi? Endi siz ularni chizg'ich bilan o'lchab, qaysi biri uzunligini aniq ayta olasiz. Uyda atrofingizdagi shakllarni qidiring va qalamingizni o'lchab ko'ring. Barakalla, bugun ajoyib ishladingiz!`,
          board: [
            { type: 'write', text: 'Uy vazifasi: uydagi shakllarni toping' },
            { type: 'write', text: "Qalamingizni chizg'ich bilan o'lchang", color: GREEN },
          ],
        },
      ],
    },
  ],
};
