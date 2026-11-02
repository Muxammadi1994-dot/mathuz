import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Geometriya asoslari: kesma va burchaklar, parallel to'g'ri chiziqlar, uchburchak burchaklari yig'indisi, tenglik alomatlari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s4',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Geometriya asoslari: burchaklar, uchburchak va tenglik alomatlari',
    objectives: [
      "Nuqta, to'g'ri chiziq, nur, kesma va burchak turlarini ajrata oladi",
      "Qo'shni va vertikal burchaklar xossalaridan noma'lum burchakni topa oladi",
      "Parallel to'g'ri chiziqlarni kesuvchi kesganda hosil bo'lgan burchaklarni topa oladi",
      "Uchburchak burchaklari yig'indisi teoremasini isbotlay oladi va tashqi burchakni hisoblay oladi",
      'Uchburchaklar tengligining uchta alomatini qo‘llay oladi',
    ],
    prerequisites: [
      "Chizg'ich va transportir bilan o'lchash",
      'Bir noma’lumli chiziqli tenglama',
      'Gradus — burchak o‘lchovi',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: nuqta, to'g'ri chiziq, kesma",
        goal: "Asosiy figuralarni va kesmalarni qo'shish qoidasini yangilash",
        keyPoints: [
          "To'g'ri chiziq cheksiz, nur bir tomonga cheksiz, kesmaning ikki uchi bor",
          "B nuqta A va C orasida bo'lsa, AC = AB + BC",
        ],
        exampleIdeas: ['AB = 7, BC = 5 → AC = 12'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Nega kerak? Transportirsiz o'lchash",
        goal: "Bitta burchakni bilib, qolganlarini mantiq bilan topish mumkinligini ko'rsatish",
        keyPoints: [
          "Kesishgan ko'chalar: bitta burchak ma'lum",
          'Qolgan uchtasini o‘lchamasdan topamiz',
        ],
        exampleIdeas: ['Burchak 50° → 130°, 50°, 130°'],
      },
      {
        id: 'angles',
        kind: 'define',
        title: "Burchaklar: turlari, qo'shni va vertikal burchaklar",
        goal: "Burchak turlari, qo'shni burchaklar yig'indisi va vertikal burchaklar tengligini isbotlash",
        keyPoints: [
          "O'tkir < 90°, to'g'ri = 90°, o'tmas > 90°, yoyiq = 180°",
          "Qo'shni burchaklar yig'indisi 180°",
          'Vertikal burchaklar teng (isboti)',
          'Bissektrisa burchakni teng ikkiga bo‘ladi',
        ],
        exampleIdeas: ['50° → 130°', 'vertikal: 72° → 72°'],
      },
      {
        id: 'parallel',
        kind: 'theorem',
        title: "Parallel to'g'ri chiziqlar va kesuvchi",
        goal: 'Mos, ichki almashinuvchi va ichki bir tomonli burchaklar xossalari',
        keyPoints: [
          'Mos burchaklar teng',
          'Ichki almashinuvchi burchaklar teng',
          "Ichki bir tomonli burchaklar yig'indisi 180°",
        ],
        exampleIdeas: ['65° → 65°, 115°'],
      },
      {
        id: 'angle-sum',
        kind: 'theorem',
        title: "Uchburchak burchaklari yig'indisi",
        goal: '∠A + ∠B + ∠C = 180° ni parallel chiziq orqali isbotlash va tashqi burchak xossasi',
        keyPoints: [
          "Uchdan qarshi tomonga parallel to'g'ri chiziq",
          'Ichki almashinuvchi burchaklar → yoyiq burchak',
          'Tashqi burchak = qo‘shni bo‘lmagan ikki ichki burchak yig‘indisi',
        ],
        exampleIdeas: ['47° va 68° → 65°', 'A = 50°, B = 60° → tashqi C = 110°'],
      },
      {
        id: 'congruence',
        kind: 'theorem',
        title: 'Uchburchaklar tengligi alomatlari',
        goal: 'TBT, BTB, TTT alomatlarini aniq ifodalash va farqlash',
        keyPoints: [
          '1-alomat (TBT): ikki tomon va ular orasidagi burchak',
          '2-alomat (BTB): tomon va unga yopishgan ikki burchak',
          '3-alomat (TTT): uchala tomon',
          'Uch burchak tengligi yetarli emas',
        ],
        exampleIdeas: ['AB = DE, ∠A = ∠D, ∠B = ∠E → BTB'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: qo'shni burchaklar → parallel chiziqlar → nisbat → tenglik → bissektrisalar",
        keyPoints: [
          "Qo'shni burchaklar farqi 40°",
          'Burchaklar nisbati 2 : 3 : 4',
          "Kesmalar o'rtada kesishadi → AC = BD",
          'Bissektrisalar orasidagi burchak',
        ],
        exampleIdeas: [
          '70° va 110°',
          '40°, 60°, 80°',
          'TBT, vertikal burchaklar',
          'A = 50°, B = 70° → 120°',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Vertikal burchaklarni qo'shni deb 180° ga tenglash",
          'Tashqi burchakni ichki burchak bilan adashtirish',
          'Burchak tomonlar orasida bo‘lmasa ham TBT ni qo‘llash',
        ],
        exampleIdeas: ['x + 72 = 180 ✗', 'tashqi 110° ≠ 70°'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "Qo'shni burchaklar yig'indisi 180°, vertikal burchaklar teng, parallel chiziqlarda ichki almashinuvchi burchaklar teng.",
          "Har qanday uchburchak burchaklarining yig'indisi 180°, tashqi burchak esa unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.",
          "Uchburchaklar TBT, BTB yoki TTT alomati bo'yicha teng bo'ladi; bu keyingi mavzular — teng yonli uchburchak, o'xshashlik va Pifagor teoremasining poydevori.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Geometriyaning asosiy figuralari — \textbf{nuqta}, \textbf{to'g'ri chiziq}, \textbf{nur} va \textbf{kesma}.
\begin{itemize}
\item To'g'ri chiziq ikki tomonga cheksiz davom etadi.
\item Nur bir nuqtadan boshlanib, bir tomonga cheksiz davom etadi.
\item Kesmaning ikki uchi bor, uning uzunligini o'lchash mumkin.
\end{itemize}
\begin{property}
Agar $B$ nuqta $A$ va $C$ nuqtalar orasida yotsa, $AC = AB + BC$.
\end{property}
Kesmaning \emph{o'rtasi} uni ikkita teng kesmaga bo'ladi.
\begin{example}
$B$ nuqta $AC$ kesmada yotadi, $AB = 7$, $BC = 5$. U holda $AC = 7 + 5 = 12$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun geometriyaning eng asosiy g'oyalari bilan ishlaymiz: kesma, burchak va uchburchak. Avval doskaga to'g'ri chiziq chizaman va unda uchta nuqta belgilayman: A, B va C.`,
          board: [
            { type: 'write', text: "To'g'ri chiziq, nuqta, kesma", color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0] },
            { type: 'point', at: [-5, 0], label: 'A' },
            { type: 'point', at: [1, 0], label: 'B' },
            { type: 'point', at: [5, 0], label: 'C' },
          ],
        },
        {
          say: r`Qarang, B nuqta A va C orasida yotibdi. Demak AC kesma ikki bo'lakdan iborat: AB va BC. Shuning uchun uzunliklar qo'shiladi: $AC = AB + BC$.`,
          board: [
            { type: 'write', text: "$B$ nuqta $A$ va $C$ orasida bo'lsa:" },
            { type: 'formula', latex: r`AC = AB + BC` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshiramiz. AB kesma 7 ga, BC kesma 5 ga teng. AC kesma nechaga teng? O'ylab, javobni tanlang.`,
          board: [],
          check: {
            question: r`$B$ nuqta $AC$ kesmada yotadi, $AB = 7$, $BC = 5$. $AC = ?$`,
            choices: ['$12$', '$2$', '$35$'],
            answerIndex: 0,
            explanation: r`$B$ o'rtada yotgani uchun bo'laklar qo'shiladi: $AC = 7 + 5 = 12$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Ikki to'g'ri ko'cha chorrahada kesishadi va to'rtta burchak hosil qiladi. Ulardan biri $50^\circ$ ekani ma'lum.
\begin{example}
Qolgan uchta burchakni transportirsiz topish mumkinmi?
\end{example}
Ha! Geometriya o'lchashdan ko'ra ko'proq \emph{mulohaza} qilishni o'rgatadi: burchaklar orasidagi bog'lanishlarni bilsak, bitta o'lchov qolganlarini aniqlab beradi.`,
      steps: [
        {
          say: r`Endi bir savol. Ikki ko'cha chorrahada kesishgan va to'rtta burchak hosil bo'lgan. Me'mor faqat bitta burchakni o'lchagan — u 50 gradus. Qolgan uchtasini o'lchamasdan topa olamizmi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Chorraha: bitta burchak $50^\circ$`, color: BLUE },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'line', from: [-4, -5], to: [4, 5] },
            { type: 'angle', vertex: [0, 0], a: [6, 0], b: [4, 5] },
          ],
        },
        {
          say: r`Javob — ha, topamiz! Buning uchun burchaklar orasidagi qonuniyatlarni bilish kifoya. Bugun shu qonuniyatlarni o'rganib, oxirida uchburchaklar haqidagi muhim teoremalarga chiqamiz.`,
          board: [
            { type: 'write', text: 'Bitta burchak → qolganlari mantiq bilan', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. angles */
    {
      materialLatex: r`\begin{definition}
Bir nuqtadan chiqqan ikki nur \textbf{burchak} hosil qiladi; nuqta — burchak uchi, nurlar — burchak tomonlari.
\end{definition}
Burchak turlari: \textbf{o'tkir} ($< 90^\circ$), \textbf{to'g'ri} ($= 90^\circ$), \textbf{o'tmas} ($> 90^\circ$), \textbf{yoyiq} ($= 180^\circ$).
\begin{definition}
Bir tomoni umumiy, qolgan ikki tomoni bitta to'g'ri chiziq hosil qiladigan burchaklar \textbf{qo'shni burchaklar} deyiladi. Ikki to'g'ri chiziq kesishganda qarama-qarshi yotgan burchaklar \textbf{vertikal burchaklar} deyiladi.
\end{definition}
\begin{theorem}
Qo'shni burchaklar yig'indisi $180^\circ$ ga teng. Vertikal burchaklar teng.
\end{theorem}
\begin{proof}
Qo'shni burchaklar birgalikda yoyiq burchakni tashkil qiladi, shuning uchun yig'indisi $180^\circ$.
$\angle 1$ va $\angle 3$ vertikal bo'lsin. Ikkalasi ham $\angle 2$ ga qo'shni: $\angle 1 + \angle 2 = 180^\circ$ va $\angle 3 + \angle 2 = 180^\circ$. Bundan $\angle 1 = 180^\circ - \angle 2 = \angle 3$.
\end{proof}
\begin{definition}
Burchakni teng ikkiga bo'luvchi nur \textbf{bissektrisa} deyiladi.
\end{definition}`,
      steps: [
        {
          say: r`Burchak — bir nuqtadan chiqqan ikki nur. 90 gradusdan kichigi o'tkir, 90 gradus — to'g'ri, 90 dan kattasi o'tmas, 180 gradus esa yoyiq burchak. Yoyiq burchakning tomonlari bitta to'g'ri chiziqni hosil qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`O'tkir $< 90^\circ$, to'g'ri $= 90^\circ$`, color: BLUE },
            { type: 'write', text: r`O'tmas $> 90^\circ$, yoyiq $= 180^\circ$`, color: BLUE },
          ],
        },
        {
          say: r`Endi qarang: bitta to'g'ri chiziq va undan chiqqan nur. Ikki burchak hosil bo'ldi, ularning bitta tomoni umumiy. Bular qo'shni burchaklar. Ular birga yoyiq burchakni to'ldiradi, demak yig'indisi 180 gradus.`,
          board: [
            { type: 'line', from: [-6, -2], to: [6, -2] },
            { type: 'line', from: [0, -2], to: [3, 3] },
            { type: 'angle', vertex: [0, -2], a: [6, -2], b: [3, 3] },
            { type: 'angle', vertex: [0, -2], a: [3, 3], b: [-6, -2] },
            { type: 'write', text: r`$\angle 1 + \angle 2 = 180^\circ$ (qo'shni)`, color: RED },
          ],
        },
        {
          say: r`Ikki to'g'ri chiziq kesishsa, to'rtta burchak hosil bo'ladi. Qarama-qarshi turganlari — vertikal burchaklar. Isbotlaymiz: 1-burchak ham, 3-burchak ham 2-burchakka qo'shni. Demak ikkalasi ham 180 dan 2-burchakni ayirganga teng, ya'ni ular teng!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -3], to: [6, 3] },
            { type: 'line', from: [-6, 3], to: [6, -3] },
            { type: 'angle', vertex: [0, 0], a: [6, 3], b: [6, -3] },
            { type: 'angle', vertex: [0, 0], a: [-6, -3], b: [-6, 3] },
            { type: 'write', text: r`$\angle 1 = 180^\circ - \angle 2 = \angle 3$` },
            { type: 'write', text: 'Vertikal burchaklar teng', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi chorrahaga qaytamiz. Bitta burchak 50 gradus edi. Unga qo'shni burchak 130 gradus, vertikal burchak esa yana 50 gradus. Mana, to'rttala burchak: 50, 130, 50, 130. Siz ham sinab ko'ring.`,
          board: [
            { type: 'write', text: r`$50^\circ,\ 130^\circ,\ 50^\circ,\ 130^\circ$`, color: GREEN },
          ],
          check: {
            question: r`Ikki to'g'ri chiziq kesishganda bir burchak $72^\circ$. Unga vertikal burchak nechaga teng?`,
            choices: [r`$72^\circ$`, r`$108^\circ$`, r`$18^\circ$`],
            answerIndex: 0,
            explanation: r`Vertikal burchaklar teng: $72^\circ$. $108^\circ$ esa qo'shni burchak ($180^\circ - 72^\circ$).`,
          },
        },
      ],
    },
    /* 4. parallel */
    {
      materialLatex: r`Ikki parallel to'g'ri chiziqni uchinchi to'g'ri chiziq — \textbf{kesuvchi} kesib o'tsa, sakkizta burchak hosil bo'ladi.
\begin{theorem}
Ikki parallel to'g'ri chiziqni kesuvchi kesganda:
\begin{enumerate}
\item \textbf{mos burchaklar} teng;
\item \textbf{ichki almashinuvchi burchaklar} teng;
\item \textbf{ichki bir tomonli burchaklar} yig'indisi $180^\circ$.
\end{enumerate}
\end{theorem}
Teskari tasdiq ham o'rinli: agar ichki almashinuvchi burchaklar teng bo'lsa, to'g'ri chiziqlar parallel.
\begin{example}
$a \parallel b$, kesuvchi $a$ bilan $65^\circ$ li burchak hosil qiladi. Unga ichki almashinuvchi burchak $65^\circ$, ichki bir tomonli burchak $180^\circ - 65^\circ = 115^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Endi ikkita parallel to'g'ri chiziq chizaman: a va b. Ularni uchinchi chiziq — kesuvchi kesib o'tadi. Hosil bo'lgan burchaklar orasida ham qat'iy qonuniyat bor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a \parallel b$, $c$ — kesuvchi`, color: BLUE },
            { type: 'line', from: [-7, 2], to: [7, 2] },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'line', from: [-4, -5], to: [4, 5], color: RED },
            { type: 'point', at: [6, 2], label: 'a' },
            { type: 'point', at: [6, -2], label: 'b' },
          ],
        },
        {
          say: r`Qarang: yuqoridagi kesishishda va pastdagi kesishishda bir xil joylashgan burchaklar — mos burchaklar, ular teng. Chiziqlar orasida, kesuvchining turli tomonida yotganlari — ichki almashinuvchi burchaklar, ular ham teng. Bir tomonda yotgan ichki burchaklar esa yig'indida 180 gradus beradi.`,
          board: [
            { type: 'angle', vertex: [1.6, 2], a: [7, 2], b: [4, 5] },
            { type: 'angle', vertex: [-1.6, -2], a: [7, -2], b: [1.6, 2] },
            { type: 'angle', vertex: [1.6, 2], a: [-7, 2], b: [-1.6, -2] },
            { type: 'write', text: 'Mos burchaklar teng' },
            { type: 'write', text: 'Ichki almashinuvchi burchaklar teng' },
            { type: 'write', text: r`Ichki bir tomonli: yig'indi $180^\circ$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: kesuvchi a chiziq bilan 65 gradusli burchak hosil qildi. Unga ichki almashinuvchi burchak ham 65 gradus. Ichki bir tomonli burchak-chi? Siz hisoblang.`,
          board: [{ type: 'write', text: r`Berilgan: $65^\circ$`, color: BLUE }],
          check: {
            question: r`$a \parallel b$. Kesuvchi bilan hosil bo'lgan burchak $65^\circ$. Unga ichki bir tomonli burchak nechaga teng?`,
            choices: [r`$115^\circ$`, r`$65^\circ$`, r`$25^\circ$`, r`$130^\circ$`],
            answerIndex: 0,
            explanation: r`Ichki bir tomonli burchaklar yig'indisi $180^\circ$: $180^\circ - 65^\circ = 115^\circ$.`,
          },
        },
      ],
    },
    /* 5. angle-sum */
    {
      materialLatex: r`\begin{theorem}
Har qanday uchburchak ichki burchaklarining yig'indisi $180^\circ$ ga teng:
\[ \angle A + \angle B + \angle C = 180^\circ. \]
\end{theorem}
\begin{proof}
$C$ uchi orqali $AB$ ga parallel $DE$ to'g'ri chiziqni o'tkazamiz ($D$ — $A$ tomonda, $E$ — $B$ tomonda). $AC$ kesuvchi uchun $\angle DCA = \angle A$, $BC$ kesuvchi uchun $\angle ECB = \angle B$ (ichki almashinuvchi burchaklar). $\angle DCA$, $\angle ACB$ va $\angle ECB$ birgalikda yoyiq burchak hosil qiladi:
\[ \angle A + \angle C + \angle B = 180^\circ. \]
\end{proof}
\begin{definition}
Uchburchakning bir ichki burchagiga qo'shni burchak \textbf{tashqi burchak} deyiladi.
\end{definition}
\begin{property}
Tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng: $\angle C_{\text{tashqi}} = \angle A + \angle B$.
\end{property}
Natijalar: to'g'ri burchakli uchburchakda o'tkir burchaklar yig'indisi $90^\circ$; teng tomonli uchburchakning har bir burchagi $60^\circ$.`,
      steps: [
        {
          say: r`Endi darsning markaziy teoremasi. Har qanday uchburchak burchaklarining yig'indisi 180 gradus. Uchburchak katta yoki kichik, o'tkir yoki o'tmas — farqi yo'q!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Uchburchak burchaklari yig'indisi", color: BLUE },
            { type: 'formula', latex: r`\angle A + \angle B + \angle C = 180^\circ` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isbotlaymiz. C uchi orqali AB ga parallel to'g'ri chiziq o'tkazaman. Endi AC va BC kesuvchilar! Qarang: D C A burchak A burchakka, E C B burchak esa B burchakka ichki almashinuvchi — demak teng.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-7, 3], to: [6, 3], color: RED },
            { type: 'point', at: [-6, 3], label: 'D' },
            { type: 'point', at: [5, 3], label: 'E' },
            { type: 'angle', vertex: [-5, -3], a: [5, -3], b: [-1, 3] },
            { type: 'angle', vertex: [-1, 3], a: [-6, 3], b: [-5, -3] },
          ],
        },
        {
          say: r`C uchidagi uchta burchak — D C A, A C B va E C B — birgalikda yoyiq burchakni tashkil qiladi, ya'ni 180 gradus. Ularning o'rniga teng burchaklarni qo'yamiz: A qo'shuv C qo'shuv B — 180 gradus. Teorema isbotlandi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\angle DCA = \angle A$, $\angle ECB = \angle B$` },
            { type: 'write', text: r`$\angle DCA + \angle ACB + \angle ECB = 180^\circ$` },
            { type: 'write', text: r`$\angle A + \angle C + \angle B = 180^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Uchburchakda $\angle A = 47^\circ$, $\angle B = 68^\circ$. $\angle C = ?$`,
            choices: [r`$65^\circ$`, r`$115^\circ$`, r`$75^\circ$`],
            answerIndex: 0,
            explanation: r`$\angle C = 180^\circ - 47^\circ - 68^\circ = 65^\circ$.`,
          },
        },
        {
          say: r`Teoremadan muhim natija chiqadi. C uchidagi ichki burchakka qo'shni burchak tashqi burchak deyiladi. U 180 dan C ni ayirganga teng, bu esa aynan A qo'shuv B. Masalan, A 50, B 60 bo'lsa, tashqi burchak 110 gradus.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [1, -4],
                [-2, 1],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [1, -4], to: [6, -4], color: RED },
            { type: 'angle', vertex: [1, -4], a: [6, -4], b: [-2, 1] },
            {
              type: 'write',
              text: r`$\angle C_{\text{tashqi}} = \angle A + \angle B$`,
              color: RED,
            },
            { type: 'write', text: r`$50^\circ + 60^\circ = 110^\circ$`, color: GREEN },
          ],
        },
      ],
    },
    /* 6. congruence */
    {
      materialLatex: r`\begin{definition}
Ikki uchburchakni ustma-ust qo'yish mumkin bo'lsa, ular \textbf{teng} deyiladi. Teng uchburchaklarda mos tomonlar va mos burchaklar teng; teng tomonlar qarshisida teng burchaklar yotadi.
\end{definition}
\begin{theorem}[tenglik alomatlari]
Ikki uchburchak teng, agar:
\begin{enumerate}
\item (TBT) bir uchburchakning ikki tomoni va ular \emph{orasidagi} burchagi ikkinchisining mos elementlariga teng bo'lsa;
\item (BTB) bir tomoni va unga \emph{yopishgan} ikki burchagi teng bo'lsa;
\item (TTT) uchala tomoni mos ravishda teng bo'lsa.
\end{enumerate}
\end{theorem}
\begin{remark}
Uch burchakning tengligi yetarli emas: burchaklari bir xil, lekin o'lchami har xil uchburchaklar bor.
\end{remark}`,
      steps: [
        {
          say: r`Endi ikki uchburchakni solishtiramiz. Ularni ustma-ust qo'yish mumkin bo'lsa, teng deyiladi. Lekin har safar oltita element — uch tomon va uch burchakni tekshirish shart emas. Uchta element yetarli, faqat to'g'ri tanlansa.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uchburchaklar tengligi alomatlari', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [-2, -2],
                [-5, 2],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -2],
                [6, -2],
                [3, 2],
              ],
              labels: ['D', 'E', 'F'],
            },
          ],
        },
        {
          say: r`Birinchi alomat — TBT: ikki tomon va ular orasidagi burchak. Ikkinchisi — BTB: bitta tomon va unga yopishgan ikki burchak. Uchinchisi — TTT: uchala tomon. Diqqat: TBT da burchak aynan berilgan tomonlar orasida bo'lishi shart!`,
          board: [
            { type: 'write', text: '1) TBT: ikki tomon va ular orasidagi burchak' },
            { type: 'write', text: '2) BTB: tomon va unga yopishgan 2 burchak' },
            { type: 'write', text: '3) TTT: uchala tomon' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uch burchakning tengligi esa yetarli emas — kichik va katta uchburchak bir xil burchakli bo'lishi mumkin. Keling, tekshiramiz: qaysi alomat ishlaydi?`,
          board: [{ type: 'write', text: 'Uch burchak teng — yetarli emas!', color: RED }],
          check: {
            question: r`$AB = DE$, $\angle A = \angle D$, $\angle B = \angle E$. Qaysi alomat bo'yicha $\triangle ABC = \triangle DEF$?`,
            choices: ['BTB', 'TBT', 'TTT'],
            answerIndex: 0,
            explanation: r`$\angle A$ va $\angle B$ — $AB$ tomonga yopishgan burchaklar. Bu tomon va unga yopishgan ikki burchak — BTB.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Qo'shni burchaklardan biri ikkinchisidan $40^\circ$ katta. Burchaklarni toping.
\end{example}
\begin{solution}
Kichigi $x$: $x + (x + 40^\circ) = 180^\circ$, $2x = 140^\circ$, $x = 70^\circ$. Kattasi $110^\circ$.
\end{solution}
\begin{example}
Uchburchak burchaklari $2 : 3 : 4$ kabi nisbatda. Burchaklarni toping.
\end{example}
\begin{solution}
Burchaklar $2k$, $3k$, $4k$: $9k = 180^\circ$, $k = 20^\circ$. Javob: $40^\circ$, $60^\circ$, $80^\circ$.
\end{solution}
\begin{example}
$AB$ va $CD$ kesmalar $O$ nuqtada kesishadi va $O$ ikkalasining o'rtasi. $AC = BD$ ekanini isbotlang.
\end{example}
\begin{solution}
$AO = OB$, $CO = OD$ (shart bo'yicha), $\angle AOC = \angle BOD$ (vertikal). TBT alomati bo'yicha $\triangle AOC = \triangle BOD$, demak $AC = BD$.
\end{solution}
\begin{example}[imtihon darajasi]
$\triangle ABC$ da $\angle A = 50^\circ$, $\angle B = 70^\circ$. $A$ va $B$ burchaklar bissektrisalari $O$ nuqtada kesishadi. $\angle AOB$ ni toping.
\end{example}
\begin{solution}
$\angle OAB = 25^\circ$, $\angle OBA = 35^\circ$. $\triangle AOB$ da: $\angle AOB = 180^\circ - 25^\circ - 35^\circ = 120^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: qo'shni burchaklardan biri ikkinchisidan 40 gradus katta. Kichigini x deymiz, kattasi x qo'shuv 40. Yig'indisi 180 — tenglama tuzamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) Qo'shni burchaklar, farqi $40^\circ$`, color: BLUE },
            { type: 'write', text: '$x + (x + 40) = 180$' },
            { type: 'write', text: '$2x = 140$, $x = 70$' },
            { type: 'write', text: r`Javob: $70^\circ$ va $110^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: uchburchak burchaklari 2 ga 3 ga 4 nisbatda. Burchaklarni 2k, 3k va 4k deb olamiz. Yig'indisi 9k, u 180 ga teng. Demak k 20 gradus, burchaklar esa 40, 60 va 80 gradus.`,
          board: [
            { type: 'write', text: '2) Nisbat $2 : 3 : 4$', color: BLUE },
            { type: 'write', text: '$2k + 3k + 4k = 180$, $k = 20$' },
            { type: 'write', text: r`$40^\circ,\ 60^\circ,\ 80^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — isbot. AB va CD kesmalar O nuqtada kesishadi va O ikkalasining ham o'rtasi. Qarang: AO teng OB, CO teng OD, ular orasidagi burchaklar esa vertikal — demak teng. Qaysi alomat?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, 3],
                [0, 0],
                [-5, -3],
              ],
              labels: ['A', 'O', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [5, -3],
                [0, 0],
                [5, 3],
              ],
              labels: ['B', '', 'D'],
            },
            { type: 'write', text: '3) $AO = OB$, $CO = OD$', color: BLUE },
            { type: 'write', text: r`$\angle AOC = \angle BOD$ (vertikal)` },
          ],
          check: {
            question: r`Bu ma'lumotlardan $\triangle AOC = \triangle BOD$ qaysi alomat bo'yicha kelib chiqadi?`,
            choices: ['TBT', 'BTB', 'TTT'],
            answerIndex: 0,
            explanation: r`Ikki tomon ($AO = OB$, $CO = OD$) va ular orasidagi burchak (vertikal burchaklar) teng — bu TBT.`,
          },
        },
        {
          say: r`Uchburchaklar teng, demak mos tomonlar ham teng: AC teng BD. Ko'rdingizmi, AC ni o'lchamasdan, uni teng uchburchakdan ko'chirib oldik. Tenglik alomatlarining kuchi shunda.`,
          board: [
            { type: 'write', text: r`$\triangle AOC = \triangle BOD$ (TBT)` },
            { type: 'write', text: r`$\Rightarrow AC = BD$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Uchburchakda A burchak 50, B burchak 70 gradus. A va B burchaklarning bissektrisalari O nuqtada kesishadi. Bissektrisa burchakni teng ikkiga bo'ladi: 25 va 35 gradus. Endi A O B uchburchakda O burchakni topamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [1, 5],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-6, -4], to: [3, 1.4], color: RED },
            { type: 'line', from: [6, -4], to: [-1.8, 0.4], color: RED },
            { type: 'point', at: [-0.2, -0.5], label: 'O' },
            { type: 'write', text: r`$\angle OAB = 25^\circ$, $\angle OBA = 35^\circ$` },
          ],
        },
        {
          say: r`A O B uchburchakning burchaklari yig'indisi ham 180. Demak O burchak 180 ayiruv 25 ayiruv 35, ya'ni 120 gradus. Ikki teoremani birlashtirib, murakkab masalani bir necha qatorda yechdik.`,
          board: [
            { type: 'write', text: r`$\angle AOB = 180^\circ - 25^\circ - 35^\circ$` },
            { type: 'write', text: r`$\angle AOB = 120^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$\angle A = 60^\circ$, $\angle B = 80^\circ$ bo'lsa, $A$ va $B$ bissektrisalari orasidagi $\angle AOB$ nechaga teng?`,
            choices: [r`$110^\circ$`, r`$140^\circ$`, r`$70^\circ$`, r`$40^\circ$`],
            answerIndex: 0,
            explanation: r`Yarim burchaklar $30^\circ$ va $40^\circ$: $\angle AOB = 180^\circ - 30^\circ - 40^\circ = 110^\circ$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Vertikal burchaklarni qo'shni deb hisoblab, yig'indisini $180^\circ$ ga tenglash. Vertikal burchaklar \textbf{teng}: biri $72^\circ$ bo'lsa, ikkinchisi ham $72^\circ$, $108^\circ$ emas.
\end{remark}
\begin{remark}[2-xato]
Tashqi burchakni ichki burchak deb olish. $\angle A = 50^\circ$, $\angle B = 60^\circ$ bo'lsa, ichki $\angle C = 70^\circ$, tashqi burchak esa $110^\circ$. Chizmada qaysi burchak so'ralganini aniqlang.
\end{remark}
\begin{remark}[3-xato]
TBT ni burchak berilgan tomonlar \emph{orasida} bo'lmaganda qo'llash. $AB = DE$, $BC = EF$, $\angle A = \angle D$ — bu TBT emas, chunki $\angle A$ $AB$ va $BC$ orasida emas; bunday ma'lumot tenglikni kafolatlamaydi.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: vertikal burchaklarni qo'shni deb, x qo'shuv 72 ni 180 ga tenglashadi. Lekin vertikal burchaklar teng! To'g'ri javob 72 gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Vertikal: $x + 72 = 180$ ✗', color: RED },
            { type: 'write', text: r`Vertikal: $x = 72^\circ$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: tashqi burchak so'ralganda ichki burchakni topib qo'yish. A 50, B 60 bo'lsa, ichki C 70 gradus, tashqi burchak esa 110 gradus. Chizmada qaysi burchak so'ralganiga qarang.`,
          board: [
            { type: 'write', text: r`Ichki $\angle C = 70^\circ$`, color: BLUE },
            { type: 'write', text: r`Tashqi $= 50^\circ + 60^\circ = 110^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato eng nozik: TBT ni burchak tomonlar orasida bo'lmasa ham qo'llash. Ikki tomon va ulardan biri qarshisidagi burchak tenglikni kafolatlamaydi. Tekshiramiz: qaysi holatda uchburchaklar albatta teng?`,
          board: [
            { type: 'write', text: 'TBT: burchak tomonlar ORASIDA!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Qaysi holatda $\triangle ABC = \triangle DEF$ albatta bajariladi?`,
            choices: [
              r`$AB = DE$, $AC = DF$, $\angle A = \angle D$`,
              r`$AB = DE$, $BC = EF$, $\angle A = \angle D$`,
              r`$\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$`,
            ],
            answerIndex: 0,
            explanation: r`$\angle A$ — $AB$ va $AC$ orasidagi burchak, demak TBT. Ikkinchi holatda burchak tomonlar orasida emas, uchinchisida esa faqat burchaklar teng.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $B$ nuqta $A$ va $C$ orasida bo'lsa, $AC = AB + BC$.
\item Qo'shni burchaklar yig'indisi $180^\circ$; vertikal burchaklar teng.
\item Parallel to'g'ri chiziqlarda mos va ichki almashinuvchi burchaklar teng, ichki bir tomonli burchaklar yig'indisi $180^\circ$.
\item $\angle A + \angle B + \angle C = 180^\circ$; tashqi burchak $= $ qo'shni bo'lmagan ikki ichki burchak yig'indisi.
\item Tenglik alomatlari: TBT, BTB, TTT.
\end{itemize}
\textbf{Keyingi mavzular:} teng yonli uchburchak xossalari, o'xshash uchburchaklar va Pifagor teoremasi — barchasi bugungi qoidalarga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qo'shni burchaklar yig'indisi 180, vertikal burchaklar teng. Parallel chiziqlarda ichki almashinuvchi burchaklar teng. Shu fakt yordamida uchburchak burchaklari yig'indisi 180 gradus ekanini isbotladik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`Qo'shni: $180^\circ$ · vertikal: teng` },
            { type: 'write', text: r`$\angle A + \angle B + \angle C = 180^\circ$`, color: RED },
            { type: 'write', text: r`Tashqi burchak $= \angle A + \angle B$` },
          ],
        },
        {
          say: r`Uchburchaklar uch alomat bo'yicha teng bo'ladi: TBT, BTB va TTT. Ular teng yonli uchburchak, o'xshashlik va Pifagor teoremasida doim kerak bo'ladi. Endi uy vazifasini bajaring — omad!`,
          board: [
            { type: 'write', text: 'Tenglik: TBT, BTB, TTT', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
