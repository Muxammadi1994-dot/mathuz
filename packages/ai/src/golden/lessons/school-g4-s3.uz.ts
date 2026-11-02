import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 4-sinf. Burchaklar va shakllar: burchak turlari, gradus, uchburchak burchaklari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Burchaklar va shakllar',
    objectives: [
      "Burchakning uchi va tomonlarini ko'rsata oladi",
      "Burchakni to'g'ri burchak bilan solishtirib, o'tkir, to'g'ri, o'tmas yoki yoyiq ekanini aniqlay oladi",
      "To'g'ri yoki yoyiq burchak ikki qismga bo'linganda noma'lum qismni topa oladi",
      'Uchburchakning ikki burchagi berilganda uchinchisini topa oladi',
      'Soat strelkalari, eshik, qaychi kabi narsalarda burchaklarni taniy oladi',
    ],
    prerequisites: [
      'Nuqta, to‘g‘ri chiziq va nur',
      'Uchburchak, kvadrat, to‘g‘ri to‘rtburchak',
      "Ikki xonali sonlarni qo'shish va ayirish",
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: shakllar va nur',
        goal: 'Shakllarning uchlari va nur tushunchasini yangilash',
        keyPoints: [
          'Uchburchakda 3 ta uch, kvadratda 4 ta uch bor',
          'Nur bir nuqtadan boshlanib, bir tomonga cheksiz davom etadi',
        ],
        exampleIdeas: ['Uchburchak va kvadrat chizish', 'Bitta nuqtadan chiqqan nur'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Qaysi biri kengroq ochilgan?',
        goal: "Burchaklarni solishtirish kerakligini hayotiy misolda ko'rsatish",
        keyPoints: ['Eshik ozgina va keng ochilgan', 'Soat strelkalari orasidagi ochilish'],
        exampleIdeas: ['Soat 1 va soat 5'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Daftar burchagi bilan o'lchaymiz",
        goal: "Burchaklarni to'g'ri burchak bilan solishtirishni o'quvchi o'zi kashf etishi",
        keyPoints: [
          "Daftar varag'ining burchagi — to'g'ri burchak",
          'Undan kichik, unga teng va undan katta burchaklar',
        ],
        exampleIdeas: ['Uchta burchakni daftar burchagi bilan solishtirish'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Burchak va uning turlari',
        goal: "Burchak, gradus va to'rt xil burchakni aniq aytish",
        keyPoints: [
          'Burchak — bir nuqtadan chiqqan ikki nur',
          "To'g'ri burchak 90°, yoyiq burchak 180°",
          "O'tkir: 90° dan kichik; o'tmas: 90° dan katta, 180° dan kichik",
        ],
        exampleIdeas: ['35° — o‘tkir', '120° — o‘tmas'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Burchak qismlarini topish',
        goal: "Butun burchakdan ma'lum qismni ayirish va uchburchak burchaklari yig'indisi",
        keyPoints: [
          "To'g'ri burchak bo'lingan: 90 − qism",
          "Yoyiq burchak bo'lingan: 180 − qism",
          "Uchburchak burchaklari yig'indisi 180°",
        ],
        exampleIdeas: ['90 − 30 = 60', '180 − 50 − 60 = 70'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Zinapoya: turini aniqlash → qism → yoyiq burchak → uchburchak → soat',
        keyPoints: [
          'Burchak turini aniqlash',
          "To'g'ri burchakning qismi",
          'Yoyiq burchakning qismi va uning turi',
          'Uchburchakning uchinchi burchagi',
          'Soat strelkalari orasidagi burchak',
        ],
        exampleIdeas: [
          '150° — o‘tmas',
          '90 − 25 = 65',
          '180 − 125 = 55',
          '180 − 40 − 90 = 50',
          'soat 3 → 90°',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "90° li burchakni o'tkir deb atash",
          'Uzun tomonli burchakni katta deb o‘ylash',
          'Yoyiq burchakda 90 dan ayirish',
        ],
        exampleIdeas: ['90° — to‘g‘ri, o‘tkir emas', '180 − 40 = 140, 50 emas'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Burchak bir nuqtadan chiqqan ikki nurdan hosil bo'ladi va gradusda o'lchanadi.",
          "To'g'ri burchak 90°, yoyiq burchak 180°; 90° dan kichigi o'tkir, 90° dan katta va 180° dan kichigi o'tmas burchak.",
          "Burchakning noma'lum qismini butun burchakdan ayirib topamiz, uchburchak burchaklari yig'indisi esa doim 180°.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Atrofimizdagi narsalar shakllarga o'xshaydi: deraza — to'g'ri to'rtburchak, uchburchakli tom, kvadrat plitka.
\begin{remark}
Uchburchakning $3$ ta uchi va $3$ ta tomoni bor. Kvadratning $4$ ta uchi va $4$ ta teng tomoni bor.
\end{remark}
\begin{definition}
Bir nuqtadan boshlanib, bir tomonga cheksiz davom etadigan to'g'ri chiziq qismi \textbf{nur} deyiladi. Nur boshlanadigan nuqta — nurning \textbf{boshi}.
\end{definition}
Shakllarning har bir uchida ikki tomon uchrashadi. Ana shu uchrashgan joyda \emph{burchak} hosil bo'ladi — bugun aynan burchaklarni o'rganamiz.`,
      steps: [
        {
          say: r`Salom! Bugun biz juda qiziq narsani — burchaklarni o'rganamiz. Avval eslab olaylik: doskaga uchburchak va kvadrat chizaman. Qarang, ularning har bir uchida ikki tomon uchrashyapti.`,
          board: [
            { type: 'write', text: 'Shakllarni eslaymiz', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -4],
                [-1, -4],
                [-4, 2],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -4],
                [6, -4],
                [6, 1],
                [1, 1],
              ],
              labels: ['K', 'L', 'M', 'N'],
            },
          ],
        },
        {
          say: r`Endi nurni eslaymiz. Nur bir nuqtadan boshlanadi va bir tomonga cheksiz davom etadi, xuddi chiroqdan chiqqan yorug'lik kabi. Men O nuqtadan nur chizaman, strelka uning davom etishini bildiradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nur: boshi bor, oxiri yo‘q', color: BLUE },
            { type: 'point', at: [-5, 0], label: 'O' },
            { type: 'line', from: [-5, 0], to: [6, 0] },
            { type: 'line', from: [6, 0], to: [5, 0.6] },
            { type: 'line', from: [6, 0], to: [5, -0.6] },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uchburchakning nechta uchi bor? Har bir uchda burchak yashiringan, shuning uchun uchlarni sanash burchaklarni sanash bilan bir xil.`,
          board: [{ type: 'write', text: 'Uchburchakda nechta uch bor?', color: RED }],
          check: {
            question: 'Uchburchakda nechta burchak bor?',
            choices: ['$3$', '$4$', '$2$'],
            answerIndex: 0,
            explanation: r`Uchburchakning $3$ ta uchi bor, har bir uchida bittadan burchak — jami $3$ ta burchak.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[eshik]
Ikki eshik ochiq turibdi: birinchisi ozgina ochilgan, ikkinchisi keng ochilgan. Ikkalasida ham eshik va devor orasida burchak hosil bo'ladi. Qaysi burchak katta?
\end{example}
\begin{example}[soat]
Soat $1$ da va soat $5$ da strelkalar orasidagi ochilishni solishtiring.
\end{example}
Ko'z bilan qarab ba'zan aytish mumkin, lekin aniq solishtirish uchun burchakni \textbf{o'lchash} kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Sinf eshigini ozgina ochsangiz, eshik va devor orasida tor burchak hosil bo'ladi. Keng ochsangiz — keng burchak. Qarang, doskada ikkala holatni chizdim.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Eshik qanchalik ochilgan?', color: BLUE },
            { type: 'line', from: [-7, -3], to: [-2, -3] },
            { type: 'line', from: [-7, -3], to: [-3, -0.5], color: RED },
            { type: 'angle', vertex: [-7, -3], a: [-2, -3], b: [-3, -0.5] },
            { type: 'line', from: [1, -3], to: [6, -3] },
            { type: 'line', from: [1, -3], to: [0, 2], color: RED },
            { type: 'angle', vertex: [1, -3], a: [6, -3], b: [0, 2] },
          ],
        },
        {
          say: r`Soatda ham shunday: soat birda strelkalar bir-biriga yaqin, soat beshda esa keng ochilgan. Lekin "kengroq" deyish yetarli emas — qanchalik keng? Buni aniq aytishni bugun o'rganamiz.`,
          board: [
            { type: 'write', text: 'Ochilishni qanday o‘lchaymiz?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Daftar varag'ining burchagini olaylik. Bu burchak \textbf{to'g'ri burchak} deyiladi. Uni o'lchov asbobi sifatida ishlatamiz: burchakning uchiga va bir tomoniga daftar burchagini qo'yamiz.
\begin{itemize}
\item Ikkinchi tomon daftar ichida qolsa — burchak to'g'ri burchakdan \textbf{kichik}.
\item Ikkinchi tomon daftar chetiga aynan tushsa — burchak to'g'ri burchakka \textbf{teng}.
\item Ikkinchi tomon daftardan tashqariga chiqsa — burchak to'g'ri burchakdan \textbf{katta}.
\end{itemize}`,
      steps: [
        {
          say: r`Keling, o'lchov asbobini topamiz. Daftaringizning burchagiga qarang — u juda "to'g'ri", xuddi kvadratning burchagi kabi. Uni to'g'ri burchak deymiz va boshqa burchaklarni u bilan solishtiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Daftar burchagi = to'g'ri burchak", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3, -4],
                [4, -4],
                [4, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [-3, -3], to: [-2, -3], color: RED },
            { type: 'line', from: [-2, -3], to: [-2, -4], color: RED },
          ],
        },
        {
          say: r`Endi uchta burchak chizaman, hammasining bir tomoni pastda. Birinchisi daftar burchagidan tor, ikkinchisi aynan teng, uchinchisi undan keng ochilgan. Qarang, ikkinchi tomon daftardan tashqariga chiqib ketdi.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-8, -3], to: [-4, -3] },
            { type: 'line', from: [-8, -3], to: [-5, 0] },
            { type: 'angle', vertex: [-8, -3], a: [-4, -3], b: [-5, 0] },
            { type: 'line', from: [-2, -3], to: [2, -3] },
            { type: 'line', from: [-2, -3], to: [-2, 1] },
            { type: 'angle', vertex: [-2, -3], a: [2, -3], b: [-2, 1] },
            { type: 'line', from: [4, -3], to: [8, -3] },
            { type: 'line', from: [4, -3], to: [2, 0.5] },
            { type: 'angle', vertex: [4, -3], a: [8, -3], b: [2, 0.5] },
            { type: 'write', text: 'kichik · teng · katta' },
          ],
        },
        {
          say: r`Siz qanday o'ylaysiz: qaychining tig'lari ozgina ochilganda hosil bo'lgan burchak daftar burchagidan kichikmi yoki kattami? Tasavvur qiling va javobni tanlang.`,
          board: [{ type: 'write', text: 'Qaychi ozgina ochilgan...', color: RED }],
          check: {
            question:
              "Qaychi ozgina ochilgan. Tig'lar orasidagi burchak daftar burchagiga nisbatan qanday?",
            choices: ['Kichik', 'Teng', 'Katta'],
            answerIndex: 0,
            explanation:
              "Tig'lar bir-biriga yaqin, ikkinchi tig' daftar burchagi ichida qoladi — burchak to'g'ri burchakdan kichik.",
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Bir nuqtadan chiqqan ikki nurdan hosil bo'lgan shakl \textbf{burchak} deyiladi. Nurlar umumiy boshlanadigan nuqta — burchakning \textbf{uchi}, nurlarning o'zi — burchakning \textbf{tomonlari}.
\end{definition}
Burchaklar \textbf{gradus}da o'lchanadi va $^\circ$ belgisi bilan yoziladi. To'g'ri burchak $90^\circ$ ga teng.
\begin{rule}[burchak turlari]
\begin{itemize}
\item \textbf{O'tkir burchak} — $90^\circ$ dan kichik (masalan, $35^\circ$).
\item \textbf{To'g'ri burchak} — aynan $90^\circ$.
\item \textbf{O'tmas burchak} — $90^\circ$ dan katta, lekin $180^\circ$ dan kichik (masalan, $120^\circ$).
\item \textbf{Yoyiq burchak} — $180^\circ$; uning tomonlari bitta to'g'ri chiziq hosil qiladi.
\end{itemize}
\end{rule}
\begin{remark}
Yoyiq burchak ikkita to'g'ri burchakdan iborat: $90^\circ + 90^\circ = 180^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Bir nuqtadan chiqqan ikki nur burchak hosil qiladi. Nurlar boshlanadigan nuqta — burchakning uchi, nurlarning o'zi — burchakning tomonlari. Doskada O uchli burchakni chizaman.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Burchak = uch + ikki tomon', color: BLUE },
            { type: 'line', from: [-5, -3], to: [5, -3] },
            { type: 'line', from: [-5, -3], to: [2, 3] },
            { type: 'angle', vertex: [-5, -3], a: [5, -3], b: [2, 3] },
            { type: 'point', at: [-5, -3], label: 'O' },
            { type: 'point', at: [5, -3], label: 'A' },
            { type: 'point', at: [2, 3], label: 'B' },
          ],
        },
        {
          say: r`Burchaklar gradusda o'lchanadi, kichkina doiracha belgisi bilan yoziladi. To'g'ri burchak — to'qson gradus. Yoyiq burchak esa bir yuz sakson gradus: uning ikki tomoni bitta to'g'ri chiziqqa aylanadi, xuddi to'liq ochilgan kitob kabi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`To'g'ri burchak $= 90^\circ$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`Yoyiq burchak $= 180^\circ$`, color: RED },
            { type: 'box', color: RED },
            { type: 'line', from: [-6, -2], to: [6, -2] },
            { type: 'angle', vertex: [0, -2], a: [6, -2], b: [-6, -2] },
            { type: 'point', at: [0, -2], label: 'O' },
          ],
        },
        {
          say: r`Endi qolgan ikki tur. To'qson gradusdan kichik burchak — o'tkir, masalan o'ttiz besh gradus. To'qsondan katta, lekin bir yuz saksondan kichik burchak — o'tmas, masalan bir yuz yigirma gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-8, -3], to: [-2, -3] },
            { type: 'line', from: [-8, -3], to: [-3.1, 0.44] },
            { type: 'angle', vertex: [-8, -3], a: [-2, -3], b: [-3.1, 0.44] },
            { type: 'write', text: r`O'tkir: $35^\circ < 90^\circ$`, color: BLUE },
            { type: 'line', from: [3, -3], to: [8, -3] },
            { type: 'line', from: [3, -3], to: [0.5, 1.33] },
            { type: 'angle', vertex: [3, -3], a: [8, -3], b: [0.5, 1.33] },
            { type: 'write', text: r`O'tmas: $90^\circ < 120^\circ < 180^\circ$`, color: BLUE },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Bir yuz qirq gradusli burchak qaysi turga kiradi? To'qson va bir yuz sakson bilan solishtiring.`,
          board: [{ type: 'write', text: r`$140^\circ$ — qaysi tur?`, color: RED }],
          check: {
            question: r`$140^\circ$ li burchak qanday burchak?`,
            choices: ["O'tmas", "O'tkir", "To'g'ri", 'Yoyiq'],
            answerIndex: 0,
            explanation: r`$140^\circ$ soni $90^\circ$ dan katta, lekin $180^\circ$ dan kichik — demak burchak o'tmas.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Agar burchak ichidan nur o'tkazsak, u ikki qismga bo'linadi va \textbf{qismlar yig'indisi butun burchakka teng}.
\begin{rule}
\begin{enumerate}
\item Butun burchak necha gradus ekanini aniqlang: to'g'ri bo'lsa $90^\circ$, yoyiq bo'lsa $180^\circ$.
\item Butundan ma'lum qismni ayiring.
\item Javobni tekshiring: ikki qism qo'shilganda butun burchak chiqishi kerak.
\end{enumerate}
\end{rule}
\begin{example}
To'g'ri burchakning bir qismi $30^\circ$. Ikkinchi qismi: $90^\circ - 30^\circ = 60^\circ$. Tekshiruv: $30^\circ + 60^\circ = 90^\circ$.
\end{example}
\begin{property}
Har qanday uchburchakning uchala burchagi yig'indisi $180^\circ$ ga teng.
\end{property}
Masalan, ikki burchagi $50^\circ$ va $60^\circ$ bo'lsa, uchinchisi $180^\circ - 50^\circ - 60^\circ = 70^\circ$.`,
      steps: [
        {
          say: r`Endi burchakni bo'lib ko'ramiz. To'g'ri burchak ichidan nur o'tkazaman — u ikki qismga bo'lindi. Bir qismi o'ttiz gradus. Ikkinchisi-chi? Butun to'qson gradusdan o'ttizni ayiramiz — oltmish gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-4, -4], to: [4, -4] },
            { type: 'line', from: [-4, -4], to: [-4, 4] },
            { type: 'line', from: [-4, -4], to: [2.06, -0.5], color: RED },
            { type: 'angle', vertex: [-4, -4], a: [4, -4], b: [2.06, -0.5] },
            { type: 'write', text: r`Butun: $90^\circ$, qism: $30^\circ$`, color: BLUE },
            { type: 'write', text: r`$90^\circ - 30^\circ = 60^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Qoida oddiy: butun burchakdan ma'lum qismni ayiramiz. To'g'ri burchak bo'lsa to'qsondan, yoyiq burchak bo'lsa bir yuz saksondan. Oxirida qo'shib tekshiramiz: o'ttiz qo'shuv oltmish — to'qson, to'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qoida', color: BLUE },
            { type: 'write', text: r`To'g'ri: $90^\circ - $ qism` },
            { type: 'write', text: r`Yoyiq: $180^\circ - $ qism` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Tekshiruv: $30^\circ + 60^\circ = 90^\circ$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Yana bir sir: har qanday uchburchakning uchta burchagi qo'shilsa, doim bir yuz sakson gradus chiqadi. Shuning uchun ikki burchak ma'lum bo'lsa, uchinchisini bir yuz saksondan ayirib topamiz. Ellik va oltmish bo'lsa, uchinchisi yetmish.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Uchburchakda: $\angle A + \angle B + \angle C = 180^\circ$`,
              color: RED,
            },
            { type: 'underline', color: RED },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'write', text: r`$180^\circ - 50^\circ - 60^\circ = 70^\circ$`, color: GREEN },
          ],
          check: {
            question: r`Yoyiq burchak ikki qismga bo'lindi. Bir qismi $100^\circ$. Ikkinchi qismi necha gradus?`,
            choices: [r`$80^\circ$`, r`$10^\circ$`, r`$100^\circ$`, r`$280^\circ$`],
            answerIndex: 0,
            explanation: r`Yoyiq burchak $180^\circ$: $180^\circ - 100^\circ = 80^\circ$. Tekshiruv: $100^\circ + 80^\circ = 180^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$150^\circ$ li burchak qanday burchak?
\end{example}
\begin{solution}
$90^\circ < 150^\circ < 180^\circ$, demak burchak \textbf{o'tmas}.
\end{solution}
\begin{example}
To'g'ri burchak ikki qismga bo'lindi. Bir qismi $25^\circ$. Ikkinchi qismini toping.
\end{example}
\begin{solution}
$90^\circ - 25^\circ = 65^\circ$.
\end{solution}
\begin{example}
Yoyiq burchak ikki qismga bo'lindi. Bir qismi $125^\circ$. Ikkinchi qismini toping va uning turini ayting.
\end{example}
\begin{solution}
$180^\circ - 125^\circ = 55^\circ$. $55^\circ < 90^\circ$, demak u o'tkir burchak.
\end{solution}
\begin{example}
To'g'ri burchakli uchburchakning bir burchagi $40^\circ$. Qolgan burchaklarini toping.
\end{example}
\begin{solution}
Bitta burchak to'g'ri: $90^\circ$. Uchinchisi: $180^\circ - 90^\circ - 40^\circ = 50^\circ$.
\end{solution}
\begin{example}[soat]
Soat $3$ da va soat $6$ da strelkalar orasidagi burchak qanday?
\end{example}
\begin{solution}
Soat $3$ da strelkalar to'g'ri burchak hosil qiladi: $90^\circ$. Soat $6$ da ular bitta to'g'ri chiziqda yotadi: yoyiq burchak, $180^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi — osondan qiyinga. Birinchisi: bir yuz ellik gradus qanday burchak? U to'qsondan katta, bir yuz saksondan kichik. Demak o'tmas burchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $150^\circ$ — qaysi tur?`, color: BLUE },
            { type: 'write', text: r`$90^\circ < 150^\circ < 180^\circ$` },
            { type: 'write', text: "O'tmas burchak", color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: to'g'ri burchak bo'lindi, bir qismi yigirma besh gradus. Butun — to'qson. To'qsondan yigirma beshni ayiramiz: oltmish besh gradus.`,
          board: [
            { type: 'write', text: r`2) To'g'ri burchak, qism $25^\circ$`, color: BLUE },
            { type: 'write', text: r`$90^\circ - 25^\circ = 65^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: yoyiq burchakning bir qismi bir yuz yigirma besh gradus. Ikkinchi qismini o'zingiz toping. Keyin uning turi qanday ekanini ham ayting!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [0, -3], to: [-2.87, 1.1], color: RED },
            { type: 'angle', vertex: [0, -3], a: [6, -3], b: [-2.87, 1.1] },
            { type: 'write', text: r`3) Yoyiq burchak, qism $125^\circ$`, color: BLUE },
          ],
          check: {
            question: r`Yoyiq burchakning bir qismi $125^\circ$. Ikkinchi qismi qancha va u qanday burchak?`,
            choices: [
              r`$55^\circ$, o'tkir`,
              r`$55^\circ$, o'tmas`,
              r`$35^\circ$, o'tkir`,
              r`$65^\circ$, o'tkir`,
            ],
            answerIndex: 0,
            explanation: r`$180^\circ - 125^\circ = 55^\circ$. $55^\circ$ to'qsondan kichik — o'tkir burchak.`,
          },
        },
        {
          say: r`To'rtinchisi qiyinroq: to'g'ri burchakli uchburchakning bir burchagi qirq gradus. Bitta burchak to'g'ri, ya'ni to'qson gradus. Bir yuz saksondan to'qson va qirqni ayiramiz — ellik gradus.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [4, -4],
                [-5, 3],
              ],
              labels: ['C', 'A', 'B'],
            },
            { type: 'angle', vertex: [-5, -4], a: [4, -4], b: [-5, 3] },
            {
              type: 'write',
              text: r`4) $\angle C = 90^\circ$, $\angle A = 40^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\angle B = 180^\circ - 90^\circ - 40^\circ$` },
            { type: 'write', text: r`$\angle B = 50^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Va oxirgisi — soat. Soat uchda bir strelka o'n ikkiga, ikkinchisi uchga qaraydi: bu to'g'ri burchak. Soat oltida strelkalar bitta to'g'ri chiziqda — yoyiq burchak. Soat to'qqizda-chi? O'ylab ko'ring!`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [0, 0], to: [0, 3.5] },
            { type: 'line', from: [0, 0], to: [2.5, 0], color: RED },
            { type: 'angle', vertex: [0, 0], a: [2.5, 0], b: [0, 3.5] },
            { type: 'write', text: r`5) Soat 3: $90^\circ$, soat 6: $180^\circ$`, color: GREEN },
          ],
          check: {
            question: 'Soat 9 da strelkalar orasidagi burchak qanday?',
            choices: [r`To'g'ri, $90^\circ$`, r`Yoyiq, $180^\circ$`, r`O'tkir, $45^\circ$`],
            answerIndex: 0,
            explanation: r`Soat 9 da bir strelka 12 ga, ikkinchisi 9 ga qaraydi — xuddi soat 3 dagidek, faqat chap tomonda: $90^\circ$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$90^\circ$ li burchakni o'tkir deb atash. O'tkir burchak $90^\circ$ dan \textbf{kichik}; aynan $90^\circ$ — bu \textbf{to'g'ri} burchak.
\end{remark}
\begin{remark}[2-xato]
Tomonlari uzun chizilgan burchakni katta deb o'ylash. Burchakning kattaligi tomonlarning uzunligiga emas, ularning \textbf{qanchalik ochilganiga} bog'liq.
\end{remark}
\begin{remark}[3-xato]
Yoyiq burchak bo'linganda $90^\circ$ dan ayirish. Masalan, bir qismi $40^\circ$ bo'lsa, ikkinchisi $180^\circ - 40^\circ = 140^\circ$, $50^\circ$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: to'qson gradusli burchakni o'tkir deyish. Yo'q! O'tkir burchak to'qsondan kichik bo'ladi. Aynan to'qson — bu to'g'ri burchak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$90^\circ$ — o'tkir ✗`, color: RED },
            { type: 'write', text: r`$90^\circ$ — to'g'ri ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: tomonlari uzun burchak katta deb o'ylash. Qarang: chapdagi burchakning tomonlari uzun, lekin tor ochilgan. O'ngdagisining tomonlari qisqa, lekin keng ochilgan. Kattasi — o'ngdagi!`,
          board: [
            { type: 'line', from: [-8, -4], to: [-1, -4] },
            { type: 'line', from: [-8, -4], to: [-1.5, -1.5] },
            { type: 'angle', vertex: [-8, -4], a: [-1, -4], b: [-1.5, -1.5] },
            { type: 'line', from: [3, -4], to: [5, -4] },
            { type: 'line', from: [3, -4], to: [2, -2] },
            { type: 'angle', vertex: [3, -4], a: [5, -4], b: [2, -2] },
            { type: 'write', text: 'Muhimi — ochilish, uzunlik emas!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: yoyiq burchakning qismini topishda to'qsondan ayirish. Yoyiq burchak bir yuz sakson gradus, shuning uchun bir yuz saksondan ayiramiz. Tekshirib ko'ring: qaysi yozuv to'g'ri?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Yoyiq burchak, qism $40^\circ$`, color: BLUE },
            { type: 'write', text: r`$90^\circ - 40^\circ = 50^\circ$ ✗`, color: RED },
          ],
          check: {
            question: r`Yoyiq burchakning bir qismi $40^\circ$. Ikkinchi qismi qanday topiladi?`,
            choices: [
              r`$180^\circ - 40^\circ = 140^\circ$`,
              r`$90^\circ - 40^\circ = 50^\circ$`,
              r`$180^\circ + 40^\circ = 220^\circ$`,
            ],
            answerIndex: 0,
            explanation: r`Yoyiq burchak $180^\circ$ ga teng, shuning uchun $180^\circ$ dan ayiramiz: $140^\circ$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Burchak — bir nuqtadan (uchdan) chiqqan ikki nur (tomonlar).
\item Burchaklar gradusda o'lchanadi: to'g'ri burchak $90^\circ$, yoyiq burchak $180^\circ$.
\item O'tkir burchak $90^\circ$ dan kichik; o'tmas burchak $90^\circ$ dan katta va $180^\circ$ dan kichik.
\item Noma'lum qism $=$ butun burchak $-$ ma'lum qism.
\item Uchburchak burchaklari yig'indisi $180^\circ$.
\end{itemize}
\textbf{Keyingi mavzular:} transportir bilan burchakni o'lchash va chizish, uchburchak turlari, perimetr va yuza.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Burchak bir nuqtadan chiqqan ikki nurdan hosil bo'ladi va gradusda o'lchanadi. To'g'ri burchak to'qson, yoyiq burchak bir yuz sakson gradus. Kichigi o'tkir, o'rtadagisi o'tmas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`O'tkir $< 90^\circ$ · To'g'ri $= 90^\circ$` },
            { type: 'write', text: r`O'tmas: $90^\circ$ dan $180^\circ$ gacha` },
            { type: 'write', text: r`Yoyiq $= 180^\circ$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Noma'lum qismni butun burchakdan ayirib topamiz, uchburchakda esa uchala burchak yig'indisi doim bir yuz sakson. Keyingi darslarda transportir bilan burchak o'lchashni o'rganamiz. Barakalla, bugun zo'r ishladingiz!`,
          board: [
            { type: 'write', text: "Qism $=$ butun $-$ ma'lum qism" },
            { type: 'write', text: r`Uchburchak: $180^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
