import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 7-sinf. Tushuncha darsi: uchburchaklar tengligining uch alomati — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s4',
  conceptId: 'g7-triangle-congruence',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Uchburchaklar tengligi alomatlari',
    objectives: [
      'Teng uchburchaklarda mos elementlarni to‘g‘ri moslashtira oladi',
      'Uchala alomatni (TBT, BTB, TTT) bilib, farqlay oladi',
      '1-alomatni ustma-ust qo‘yish usuli bilan isbotlay oladi',
      "Isbotda teng elementlar sababini ko'rsata oladi: berilgan, umumiy tomon, vertikal burchaklar",
      'Alomat yordamida noma’lum kesma yoki burchakni topa oladi',
    ],
    prerequisites: [
      'Kesma va burchakni o‘lchash',
      'Vertikal va qo‘shni burchaklar',
      'Uchburchak burchaklari yig‘indisi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: uchburchak elementlari, vertikal burchaklar',
        goal: 'Uchburchak elementlari, «orasidagi burchak» va vertikal burchaklarni yangilash',
        keyPoints: [
          '3 tomon va 3 burchak',
          '∠A — AB va AC orasidagi burchak',
          'Vertikal burchaklar teng',
        ],
        exampleIdeas: ['∠1 = 40° → vertikali 40°'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Hovuzning uzunligini qanday o‘lchaymiz?',
        goal: 'Yetib bo‘lmaydigan kesmani unga teng kesma orqali o‘lchash g‘oyasi',
        keyPoints: ['AB — hovuz ustida', 'O nuqta, OD = AO, OC = BO', 'CD = AB ?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Uchta element uchburchakni aniqlaydimi?',
        goal: 'Qaysi uchlik bitta uchburchakni aniqlashini tajribada ko‘rish',
        keyPoints: [
          '5 va 3 tomon, orasida 60° — bitta uchburchak',
          'Uch burchak 60° — har xil kattalikda',
        ],
        exampleIdeas: ['Uch burchak — yetarli emas'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Uch alomat va 1-alomat isboti',
        goal: 'TBT, BTB, TTT alomatlari; ustma-ust qo‘yish bilan isbot',
        keyPoints: [
          '1-alomat (TBT)',
          '2-alomat (BTB)',
          '3-alomat (TTT)',
          'Isbot: A₁ ni A ga, A₁B₁ nurini AB ga',
        ],
        exampleIdeas: ['AB = KL, ∠B = ∠L, BC = LM → TBT'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Isbot qanday yoziladi',
        goal: 'To‘rt qadamli isbot sxemasi',
        keyPoints: [
          'Uchburchaklarni tanlash',
          'Uch juft teng element va sababi',
          'Alomat',
          'Mos elementlar tengligi',
        ],
        exampleIdeas: ['AB va CD kesmalar O da teng ikkiga bo‘linadi → AC = BD'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Hovuz → deltoid (TTT) → umumiy tomon (BTB) → teng yonli uchburchak → uchinchi burchak orqali',
        keyPoints: [
          'CD = 45 m',
          'AB = AD, CB = CD, ∠B = 110°',
          '∠ABD = ∠CBD, ∠ADB = ∠CDB',
          'Mediana — balandlik',
          'AB = A₁B₁, ∠A = ∠A₁ = 50°, ∠C = ∠C₁ = 70°',
        ],
        exampleIdeas: ['45 m', '110°', 'P = 24', '90°', 'BTB'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Orasida bo‘lmagan burchak, uch burchak, noto‘g‘ri moslashtirish',
        keyPoints: [
          'Ikki tomon va orasida bo‘lmagan burchak — ikki xil uchburchak',
          'Uch burchak — yetarli emas',
          '△ABC = △KLM: A ↔ K, B ↔ L, C ↔ M',
        ],
        exampleIdeas: ['△ABC = △MNK → AC = MK'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Alomatlarni jamlash',
        keyPoints: [
          'TBT, BTB, TTT.',
          'Burchak — tomonlar orasida (TBT), tomon — burchaklar orasida (BTB).',
          'Teng uchburchaklarda mos elementlar teng.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Uchburchakning oltita asosiy elementi bor: uchta tomon va uchta burchak. $\triangle ABC$ da $\angle A$ — $AB$ va $AC$ tomonlar \textbf{orasidagi} burchak; $AB$ tomon esa $\angle A$ va $\angle B$ ga \textbf{yopishgan}.

Ikki to'g'ri chiziq kesishganda hosil bo'lgan qarama-qarshi burchaklar \textbf{vertikal burchaklar} deyiladi; vertikal burchaklar teng (ikkalasi ham bitta qo'shni burchakni $180^\circ$ gacha to'ldiradi).`,
      steps: [
        {
          say: r`Salom! Bugun geometriyaning eng ko'p ishlatiladigan vositasi — uchburchaklar tengligi alomatlarini o'rganamiz. Avval uchburchakni eslaylik: uning uchta tomoni va uchta burchagi bor. A burchak A B va A C tomonlar orasida yotadi. A B tomon esa A va B burchaklarga yopishgan. Bu «orasida» va «yopishgan» so'zlari bugun juda muhim.`,
          board: [
            { type: 'write', text: 'Uchburchak elementlari', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [4, -3],
                [-2, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [-5, -3], a: [4, -3], b: [-2, 3] },
            { type: 'write', text: r`$\angle A$ — $AB$ va $AC$ orasida` },
            { type: 'write', text: r`$AB$ — $\angle A$ va $\angle B$ ga yopishgan`, color: RED },
          ],
        },
        {
          say: r`Yana bir eski bilim — vertikal burchaklar. Ikki to'g'ri chiziq kesishganda qarama-qarshi burchaklar hosil bo'ladi, ular teng. Nega? Ikkalasi ham bitta qo'shni burchak bilan yig'indida bir yuz sakson gradus beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -3], to: [5, 3] },
            { type: 'line', from: [-5, 3], to: [5, -3] },
            { type: 'angle', vertex: [0, 0], a: [5, 3], b: [5, -3] },
            { type: 'angle', vertex: [0, 0], a: [-5, -3], b: [-5, 3] },
            { type: 'point', at: [1.6, 0], label: '1' },
            { type: 'point', at: [-1.6, 0], label: '2' },
            { type: 'write', text: r`$\angle 1 = \angle 2$ — vertikal burchaklar`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki to'g'ri chiziq kesishganda bir burchak qirq gradus chiqdi. Unga vertikal burchak necha gradus?`,
          board: [
            { type: 'write', text: r`$\angle 1 = 40^\circ$, $\ \angle 2 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\angle 1 = 40^\circ$ bo'lsa, unga vertikal burchak:`,
            choices: [r`$140^\circ$`, r`$40^\circ$`, r`$50^\circ$`, r`$80^\circ$`],
            answerIndex: 1,
            explanation: r`Vertikal burchaklar teng: $40^\circ$. ($140^\circ$ — qo'shni burchak, ular yig'indisi $180^\circ$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Hovuzning ikki chetidagi $A$ va $B$ nuqtalar orasidagi masofani to'g'ridan-to'g'ri o'lchab bo'lmaydi. Quruqlikda $O$ nuqta tanlanadi, $AO$ davomiga $OD = AO$, $BO$ davomiga $OC = BO$ kesmalar qo'yiladi va $CD$ o'lchanadi. Nega $CD = AB$?
\end{example}
$\triangle AOB$ va $\triangle DOC$ da: $AO = DO$, $BO = CO$ (yasash bo'yicha), $\angle AOB = \angle DOC$ (vertikal). Ikki tomon va ular orasidagi burchak teng — bu uchburchaklar teng bo'lishi uchun yetarlimi? Shu savolga bugun javob beramiz.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Hovuzning ikki chetidagi A va B nuqtalar orasidagi masofani o'lchash kerak, lekin suv ustidan lenta tortib bo'lmaydi. Ustalar shunday qilishadi: quruqlikda O nuqtani tanlaydi, A O ni davom ettirib, O D ni A O ga teng qilib qo'yadi, B O ni davom ettirib, O C ni B O ga teng qo'yadi. Keyin quruqlikdagi C D ni o'lchaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [-5, 0.5], r: 1.8 },
            { type: 'line', from: [-5, 3], to: [5, -3] },
            { type: 'line', from: [-5, -2], to: [5, 2] },
            { type: 'line', from: [-5, 3], to: [-5, -2], color: RED },
            { type: 'line', from: [5, -3], to: [5, 2], color: GREEN },
            { type: 'point', at: [-5, 3], label: 'A' },
            { type: 'point', at: [-5, -2], label: 'B' },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [5, -3], label: 'D' },
            { type: 'point', at: [5, 2], label: 'C' },
            { type: 'write', text: r`$OD = AO$, $\ OC = BO$; $\ CD$ o'lchanadi`, color: BLUE },
          ],
        },
        {
          say: r`Ustalar C D ni A B ga teng deb hisoblashadi. Nega? A O B va D O C uchburchaklarda ikki juft teng tomon bor, O dagi burchaklar esa vertikal — teng. Lekin uchburchakning oltita elementi bor, biz faqat uchtasi teng ekanini bilamiz. Shuning o'zi uchburchaklar teng bo'lishi uchun yetarlimi? Bugun shuni aniqlaymiz.`,
          board: [
            { type: 'write', text: r`$AO = DO$, $\ BO = CO$, $\ \angle AOB = \angle DOC$` },
            { type: 'write', text: '3 ta element teng → uchburchaklar tengmi?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Tajriba. Har bir o'quvchi tomonlari $5$ sm va $3$ sm, ular orasidagi burchagi $60^\circ$ bo'lgan uchburchak chizadi. Uchburchaklarni qirqib, ustma-ust qo'ysak, hammasi \emph{bir-biriga mos tushadi}: bu uch element uchburchakni to'liq aniqlaydi.

Endi har biri burchaklari $60^\circ$, $60^\circ$, $60^\circ$ bo'lgan uchburchak chizadi. Uchburchaklar har xil kattalikda chiqadi — uch burchak uchburchakni aniqlamaydi.`,
      steps: [
        {
          say: r`Keling, tajriba qilamiz. Har biringiz tomonlari besh va uch santimetr, ular orasidagi burchagi oltmish gradus bo'lgan uchburchak chizing. Uchinchi tomonni tanlash erkinligi bormi? Yo'q — uning ikki uchi allaqachon belgilangan. Shuning uchun hamma chizgan uchburchaklar qirqib ustma-ust qo'yilsa, mos tushadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-2, -3],
                [-5.5, -0.4],
              ],
            },
            { type: 'angle', vertex: [-7, -3], a: [-2, -3], b: [-5.5, -0.4] },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [6, -3],
                [2.5, -0.4],
              ],
            },
            { type: 'angle', vertex: [1, -3], a: [6, -3], b: [2.5, -0.4] },
            {
              type: 'write',
              text: r`$5$, $3$ va orasida $60^\circ$ → bitta uchburchak`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi boshqa tajriba: har biringiz uchala burchagi oltmish gradus bo'lgan uchburchak chizing. Bir kishi kichkina, boshqasi katta chizadi — ikkalasi ham shartga mos! Demak, uchta burchak uchburchakni aniqlamaydi. Uchta element har doim ham yetarli emas — qaysi uchliklar yetarli ekanini bilishimiz kerak.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-7, 2],
                [-5, 2],
                [-6, 3.73],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, 2],
                [5, 2],
                [3, 5.46],
              ],
            },
            {
              type: 'write',
              text: r`$60^\circ, 60^\circ, 60^\circ$ → har xil kattalik ✗`,
              color: RED,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Quyidagi ma'lumotlardan qaysi biri uchburchakni bir qiymatli aniqlamaydi?`,
          board: [{ type: 'write', text: 'Qaysi ma’lumot yetarli emas?', color: RED }],
          check: {
            question: 'Qaysi ma’lumot uchburchakni bir qiymatli aniqlamaydi?',
            choices: [
              r`ikki tomon va ular orasidagi burchak`,
              r`bir tomon va unga yopishgan ikki burchak`,
              r`uchta tomon`,
              r`uchta burchak`,
            ],
            answerIndex: 3,
            explanation: r`Burchaklari bir xil uchburchaklar har xil kattalikda bo'lishi mumkin (kichik va katta teng tomonli uchburchaklar). Qolgan uchta ma'lumot — tenglik alomatlari.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`Ikki uchburchak \textbf{teng} deyiladi, agar ularni ustma-ust qo'yganda mos tushsa; bunda mos tomonlar va mos burchaklar teng. $\triangle ABC = \triangle A_1B_1C_1$ yozuvida uchlar tartibi mosligini ko'rsatadi: $A \leftrightarrow A_1$, $B \leftrightarrow B_1$, $C \leftrightarrow C_1$.
\begin{theorem}[1-alomat, TBT]
Agar bir uchburchakning ikki tomoni va ular orasidagi burchagi ikkinchi uchburchakning ikki tomoni va ular orasidagi burchagiga mos ravishda teng bo'lsa, bu uchburchaklar teng.
\end{theorem}
\begin{proof}
$AB = A_1B_1$, $AC = A_1C_1$, $\angle A = \angle A_1$ bo'lsin. $\triangle A_1B_1C_1$ ni shunday qo'yamizki, $A_1$ uch $A$ ga tushsin, $A_1B_1$ nur $AB$ nur bo'ylab yo'nalsin, $C_1$ esa $AB$ dan $C$ bilan bir tomonda bo'lsin. $AB = A_1B_1$ bo'lgani uchun $B_1$ nuqta $B$ ga tushadi. $\angle A = \angle A_1$ bo'lgani uchun $A_1C_1$ nur $AC$ nur bo'ylab ketadi, $AC = A_1C_1$ bo'lgani uchun $C_1$ nuqta $C$ ga tushadi. Uchala uch mos tushdi — uchburchaklar teng.
\end{proof}
\begin{theorem}[2-alomat, BTB]
Agar bir uchburchakning tomoni va unga yopishgan ikki burchagi ikkinchi uchburchakning tomoni va unga yopishgan ikki burchagiga mos ravishda teng bo'lsa, uchburchaklar teng.
\end{theorem}
\begin{theorem}[3-alomat, TTT]
Agar bir uchburchakning uch tomoni ikkinchi uchburchakning uch tomoniga mos ravishda teng bo'lsa, uchburchaklar teng.
\end{theorem}
2-alomat ham xuddi shunday ustma-ust qo'yish bilan isbotlanadi; 3-alomat isboti teng yonli uchburchak xossasiga tayanadi.`,
      steps: [
        {
          say: r`Avval ta'rif: ikki uchburchak teng, agar ularni ustma-ust qo'yganda mos tushsa. Shunda oltita elementning hammasi juft-juft teng. A B C teng A bir B bir C bir deb yozsak, uchlar tartibi muhim: A — A birga, B — B birga, C — C birga mos keladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-1, -3],
                [-5, 2],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [7, -3],
                [3, 2],
              ],
              labels: ['A₁', 'B₁', 'C₁'],
            },
            { type: 'write', text: r`$\triangle ABC = \triangle A_1B_1C_1$:`, color: BLUE },
            {
              type: 'write',
              text: r`$A \leftrightarrow A_1$, $\ B \leftrightarrow B_1$, $\ C \leftrightarrow C_1$`,
            },
          ],
        },
        {
          say: r`Birinchi alomat, qisqasi TBT — tomon, burchak, tomon: ikki tomon va ular orasidagi burchak teng bo'lsa, uchburchaklar teng. Isbot — ustma-ust qo'yish. A bir uchni A ga qo'yamiz, A bir B bir nurni A B nur bo'ylab yo'naltiramiz. Tomonlar teng — B bir aynan B ga tushadi. Burchaklar teng — A bir C bir nur A C bo'ylab ketadi, tomonlar teng — C bir C ga tushadi. Uchala uch mos tushdi!`,
          board: [
            { type: 'write', text: '1-alomat (TBT): tomon, burchak, tomon', color: RED },
            { type: 'write', text: r`$AB = A_1B_1$, $\ \angle A = \angle A_1$, $\ AC = A_1C_1$` },
            { type: 'write', text: r`$A_1 \to A$; $\ A_1B_1 = AB \Rightarrow B_1 \to B$` },
            {
              type: 'write',
              text: r`$\angle A_1 = \angle A$, $\ A_1C_1 = AC \Rightarrow C_1 \to C$`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi alomat — BTB, burchak, tomon, burchak: bir tomon va unga yopishgan ikki burchak teng bo'lsa, uchburchaklar teng. U ham ustma-ust qo'yish bilan isbotlanadi. Uchinchi alomat — TTT: uch tomon teng bo'lsa, uchburchaklar teng. Esda tuting: TBT da burchak tomonlar orasida, BTB da tomon burchaklar orasida yotadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '2-alomat (BTB): tomon va unga yopishgan 2 burchak',
              color: RED,
            },
            { type: 'write', text: '3-alomat (TTT): uch tomon', color: RED },
            { type: 'write', text: 'TBT: burchak — tomonlar orasida', color: BLUE },
            { type: 'write', text: 'BTB: tomon — burchaklar orasida', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. A B C va K L M uchburchaklarda A B teng K L, B burchak teng L burchak, B C teng L M. B burchak qayerda yotganiga qarang va alomatni aniqlang.`,
          board: [
            { type: 'write', text: r`$AB = KL$, $\ \angle B = \angle L$, $\ BC = LM$`, color: RED },
          ],
          check: {
            question: r`$AB = KL$, $\angle B = \angle L$, $BC = LM$. Uchburchaklar qaysi alomat bo'yicha teng?`,
            choices: [
              '1-alomat (TBT)',
              '2-alomat (BTB)',
              '3-alomat (TTT)',
              'Ma’lumot yetarli emas',
            ],
            answerIndex: 0,
            explanation: r`$\angle B$ — $AB$ va $BC$ tomonlar orasidagi burchak, $\angle L$ — $KL$ va $LM$ orasidagi. Ikki tomon va ular orasidagi burchak — 1-alomat.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[isbot sxemasi]
\begin{enumerate}
\item Kerakli kesma yoki burchakni o'z ichiga olgan ikki uchburchakni tanlang.
\item Uch juft teng elementni yozing va har birining \emph{sababini} ko'rsating: berilgan, umumiy tomon, vertikal burchaklar, avval isbotlangan…
\item Alomatni ayting.
\item Xulosa: mos elementlar teng (teng tomonlar qarshisida teng burchaklar yotadi).
\end{enumerate}
\end{rule}
\begin{example}
$AB$ va $CD$ kesmalar $O$ nuqtada kesishadi va har biri shu nuqtada teng ikkiga bo'linadi. $AC = BD$ ekanini isbotlang.
\end{example}
\begin{solution}
$\triangle AOC$ va $\triangle BOD$: $AO = BO$ (berilgan), $CO = DO$ (berilgan), $\angle AOC = \angle BOD$ (vertikal). 1-alomat bo'yicha $\triangle AOC = \triangle BOD$, demak $AC = BD$.
\end{solution}`,
      steps: [
        {
          say: r`Endi isbotni qanday yozishni o'rganamiz. To'rt qadam. Birinchi: kerakli kesma yoki burchak qaysi ikki uchburchakda yotganini toping. Ikkinchi: uch juft teng elementni yozing — har birining yoniga qavsda sababini. Uchinchi: alomatni ayting. To'rtinchi: mos elementlar tengligidan xulosa chiqaring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Isbot sxemasi', color: BLUE },
            { type: 'write', text: '1) Ikki uchburchakni tanlash' },
            { type: 'write', text: '2) Uch juft teng element + (sababi)', color: RED },
            { type: 'write', text: '3) Alomat  4) Mos elementlar teng' },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Misol: A B va C D kesmalar O nuqtada kesishadi va har biri shu nuqtada teng ikkiga bo'linadi. A C teng B D ekanini isbotlaymiz. A C va B D — A O C va B O D uchburchaklarda. A O teng B O, C O teng D O — berilgan. O dagi burchaklar — vertikal. Ikki tomon va ular orasidagi burchak — birinchi alomat. Demak, uchburchaklar teng va A C teng B D.`,
          board: [
            { type: 'line', from: [-5, 3], to: [5, -3] },
            { type: 'line', from: [-5, -2], to: [5, 2] },
            { type: 'line', from: [-5, 3], to: [-5, -2], color: RED },
            { type: 'line', from: [5, -3], to: [5, 2], color: RED },
            { type: 'point', at: [-5, 3], label: 'A' },
            { type: 'point', at: [-5, -2], label: 'C' },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [5, -3], label: 'B' },
            { type: 'point', at: [5, 2], label: 'D' },
            { type: 'write', text: r`$AO = BO$, $\ CO = DO$ (berilgan)` },
            { type: 'write', text: r`$\angle AOC = \angle BOD$ (?)` },
            {
              type: 'write',
              text: r`TBT $\Rightarrow \triangle AOC = \triangle BOD \Rightarrow AC = BD$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Bitta qadamning sababi so'roq belgisi bilan qoldi. O nuqtadagi ikki burchak nega teng? To'g'ri sababni tanlang.`,
          board: [{ type: 'write', text: r`$\angle AOC = \angle BOD$ — sababi?`, color: RED }],
          check: {
            question: r`Nega $\angle AOC = \angle BOD$?`,
            choices: [
              'Qo‘shni burchaklar',
              'Vertikal burchaklar',
              'Ikkalasi ham to‘g‘ri burchak',
              'Uchburchaklar teng bo‘lgani uchun',
            ],
            answerIndex: 1,
            explanation: r`$AB$ va $CD$ to'g'ri chiziqlar $O$ da kesishadi, $\angle AOC$ va $\angle BOD$ — vertikal burchaklar, ular teng. «Uchburchaklar teng bo'lgani uchun» deyish mumkin emas — biz aynan shuni isbotlayapmiz.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Darsning boshidagi hovuz: $CD = 45$ m o'lchandi. $AB$ ni toping.
\end{example}
\begin{solution}
$\triangle AOB = \triangle DOC$ (TBT: $AO = DO$, $BO = CO$, vertikal burchaklar), demak $AB = DC = 45$ m.
\end{solution}
\begin{example}
$ABCD$ to'rtburchakda $AB = AD$, $CB = CD$, $\angle B = 110^\circ$. $\angle D$ ni toping.
\end{example}
\begin{solution}
$\triangle ABC$ va $\triangle ADC$: $AB = AD$, $CB = CD$ (berilgan), $AC$ — umumiy. TTT bo'yicha teng, demak $\angle D = \angle B = 110^\circ$.
\end{solution}
\begin{example}
$\angle ABD = \angle CBD$, $\ \angle ADB = \angle CDB$, $AB = 7$, $AD = 5$. $ABCD$ to'rtburchak perimetrini toping.
\end{example}
\begin{solution}
$\triangle ABD$ va $\triangle CBD$: $BD$ umumiy tomon, unga yopishgan burchaklar teng — BTB. Demak $CB = AB = 7$, $CD = AD = 5$, $\ P = 7 + 7 + 5 + 5 = 24$.
\end{solution}
\begin{example}
Teng yonli $\triangle ABC$ da ($AB = BC$) $BM$ — mediana. $BM \perp AC$ ekanini isbotlang.
\end{example}
\begin{solution}
$\triangle ABM$ va $\triangle CBM$: $AB = CB$, $AM = CM$, $BM$ umumiy — TTT. Demak $\angle AMB = \angle CMB$; ularning yig'indisi $180^\circ$, shuning uchun har biri $90^\circ$.
\end{solution}
\begin{example}[imtihon darajasi]
$\triangle ABC$ va $\triangle A_1B_1C_1$ da $AB = A_1B_1 = 8$, $\angle A = \angle A_1 = 50^\circ$, $\angle C = \angle C_1 = 70^\circ$. Uchburchaklar tengmi?
\end{example}
\begin{solution}
$AB$ tomonga $\angle A$ va $\angle B$ yopishgan, $\angle C$ esa qarshisida. Burchaklar yig'indisidan: $\angle B = 180^\circ - 50^\circ - 70^\circ = 60^\circ = \angle B_1$. Endi $AB = A_1B_1$, $\angle A = \angle A_1$, $\angle B = \angle B_1$ — 2-alomat (BTB) bo'yicha teng.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi — darsning boshidagi hovuz. Endi bilamiz: A O B va D O C uchburchaklarda ikki tomon va ular orasidagi vertikal burchaklar teng — birinchi alomat. Demak, uchburchaklar teng, A B teng D C. Ustalar quruqlikda qirq besh metr o'lchagan bo'lsa, hovuz ham qirq besh metr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) TBT: $AO = DO$, $\ BO = CO$, vertikal burchaklar`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\triangle AOB = \triangle DOC \Rightarrow AB = DC = 45$ m`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: to'rtburchakda A B teng A D, C B teng C D — bunday shakl deltoid deyiladi. B burchak bir yuz o'n gradus. D burchakni toping. A C diagonalni o'tkazing: u ikkala uchburchak uchun umumiy tomon. Qaysi alomat ishlaydi va D burchak nechaga teng?`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [0, 3],
                [4, 0],
                [0, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, 0], to: [4, 0], color: RED },
            { type: 'angle', vertex: [0, 3], a: [-6, 0], b: [4, 0] },
            {
              type: 'write',
              text: r`2) $AB = AD$, $\ CB = CD$, $\ \angle B = 110^\circ$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$\angle D$ nechaga teng?`,
            choices: [r`$70^\circ$`, r`$110^\circ$`, r`$55^\circ$`, r`$140^\circ$`],
            answerIndex: 1,
            explanation: r`$AB = AD$, $CB = CD$, $AC$ — umumiy: TTT bo'yicha $\triangle ABC = \triangle ADC$. $\angle B$ va $\angle D$ — teng $AC$ tomon qarshisidagi mos burchaklar: $\angle D = 110^\circ$.`,
          },
        },
        {
          say: r`Uchinchisi: B D diagonal B va D burchaklarni teng ikkiga bo'ladi: A B D teng C B D, A D B teng C D B. A B yetti, A D besh. Perimetrni topamiz. A B D va C B D uchburchaklarda B D — umumiy tomon, unga yopishgan ikki burchak juft-juft teng — ikkinchi alomat. Demak, C B yetti, C D besh, perimetr — yigirma to'rt.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [0, 5.74],
                [4, 0],
                [0, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [0, 5.74], to: [0, -3], color: RED },
            {
              type: 'write',
              text: r`3) $BD$ — umumiy, $\ \angle ABD = \angle CBD$, $\ \angle ADB = \angle CDB$`,
              color: BLUE,
            },
            { type: 'write', text: r`BTB: $CB = AB = 7$, $\ CD = AD = 5$` },
            { type: 'write', text: r`$P = 7 + 7 + 5 + 5 = 24$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — muhim xossa. Teng yonli uchburchakda asosga o'tkazilgan mediana — ham balandlik. Isbot: A B M va C B M uchburchaklarda A B teng C B, A M teng C M, B M umumiy — uchinchi alomat. Demak, M dagi ikki burchak teng. Ular qo'shni — yig'indisi bir yuz sakson, shuning uchun har biri to'qson gradus.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [0, 4],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [0, 4], to: [0, -3], color: RED },
            { type: 'point', at: [0, -3], label: 'M' },
            { type: 'angle', vertex: [0, -3], a: [4, -3], b: [0, 4] },
            {
              type: 'write',
              text: r`4) TTT: $AB = CB$, $\ AM = CM$, $\ BM$ — umumiy`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\angle AMB = \angle CMB = 180^\circ : 2 = 90^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi savol. Ikki uchburchakda A B teng A bir B bir, sakkiz; A burchak teng A bir burchak, ellik gradus; C burchak teng C bir burchak, yetmish gradus. Diqqat: C burchak A B tomonga yopishmagan, u qarshisida. Lekin uchinchi burchakni hisoblash mumkin! Uchburchaklar tengmi va qaysi alomat bo'yicha?`,
          board: [
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-1, -3],
                [-3.45, 1.24],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -3],
                [7, -3],
                [4.55, 1.24],
              ],
              labels: ['A₁', 'B₁', 'C₁'],
            },
            {
              type: 'write',
              text: r`5) $AB = A_1B_1$, $\ \angle A = \angle A_1 = 50^\circ$, $\ \angle C = \angle C_1 = 70^\circ$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Uchburchaklar tengmi?`,
            choices: [
              r`Ha, 2-alomat (BTB) bo'yicha, chunki $\angle B = \angle B_1 = 60^\circ$`,
              r`Ha, 1-alomat (TBT) bo'yicha`,
              r`Yo'q, $\angle C$ tomonga yopishmagan`,
              r`Ha, 3-alomat (TTT) bo'yicha`,
            ],
            answerIndex: 0,
            explanation: r`$\angle B = 180^\circ - 50^\circ - 70^\circ = 60^\circ$, xuddi shunday $\angle B_1 = 60^\circ$. $AB$ tomon va unga yopishgan $\angle A$, $\angle B$ — BTB. Tomonlardan faqat bittasi ma'lum, shuning uchun TBT va TTT bo'lishi mumkin emas.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Burchak berilgan tomonlar \emph{orasida} emasligini sezmaslik. $AB = 6$, $BC = 4$, $\angle A = 30^\circ$ bo'lgan ikki xil uchburchak bor ($ABC_1$ va $ABC_2$): $\angle A$ — $AB$ va $AC$ orasida, $BC$ esa unga yopishmagan. «Ikki tomon va bir burchak» — har doim ham 1-alomat emas.
\end{remark}
\begin{remark}[2-xato]
Uch burchak tengligidan uchburchaklar tengligini chiqarish. Burchaklari teng uchburchaklar faqat \emph{o'xshash} bo'ladi.
\end{remark}
\begin{remark}[3-xato]
Noto'g'ri moslashtirish. $\triangle ABC = \triangle MNK$ yozuvida $A \leftrightarrow M$, $B \leftrightarrow N$, $C \leftrightarrow K$. Demak $AB = MN$, $BC = NK$, $AC = MK$, $\angle A = \angle M$ va hokazo — harflar tartibiga qarab.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng xavflisi — burchak tomonlar orasida emasligini sezmaslik. Chizmaga qarang: ikkala uchburchakda ham A B olti, B C to'rt, A burchak o'ttiz gradus. Lekin uchburchaklar har xil! Chunki A burchak A B va A C orasida, B C esa unga yopishmagan. Ikki tomon va orasida bo'lmagan burchak — alomat emas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [1.84, -2],
                [-0.8, 1],
              ],
              labels: ['A', 'C₂', 'B'],
            },
            { type: 'line', from: [-0.8, 1], to: [-3.45, -2], color: RED },
            { type: 'point', at: [-3.45, -2], label: 'C₁' },
            { type: 'angle', vertex: [-6, -2], a: [1.84, -2], b: [-0.8, 1] },
            {
              type: 'write',
              text: r`$AB = 6$, $\ BC_1 = BC_2 = 4$, $\ \angle A = 30^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\triangle ABC_1 \ne \triangle ABC_2$ — burchak orasida emas!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato — uch burchak teng bo'lsa, uchburchaklar teng deyish. Tajribada ko'rdik: burchaklari bir xil uchburchaklar har xil kattalikda bo'ladi. Ular faqat o'xshash. Uchinchi xato — moslashtirish. A B C teng M N K deb yozilsa, A — M ga, B — N ga, C — K ga mos. Tomonlar ham harflar tartibida: A B teng M N, A C teng M K.`,
          board: [
            { type: 'write', text: 'Uch burchak teng → uchburchaklar teng ✗', color: RED },
            {
              type: 'write',
              text: r`$\triangle ABC = \triangle MNK$: $\ A \leftrightarrow M$, $B \leftrightarrow N$, $C \leftrightarrow K$`,
              color: BLUE,
            },
            { type: 'write', text: r`$AB = MN$, $\ BC = NK$, $\ AC = MK$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. A B C uchburchak M N K uchburchakka teng. Quyidagi tengliklardan qaysi biri albatta to'g'ri? Harflar tartibiga qarang.`,
          board: [{ type: 'write', text: r`$\triangle ABC = \triangle MNK$`, color: RED }],
          check: {
            question: r`$\triangle ABC = \triangle MNK$ bo'lsa, qaysi tenglik albatta to'g'ri?`,
            choices: [r`$AB = NK$`, r`$\angle A = \angle K$`, r`$AC = MK$`, r`$BC = MN$`],
            answerIndex: 2,
            explanation: r`$A \leftrightarrow M$, $C \leftrightarrow K$, shuning uchun $AC = MK$. To'g'risi: $AB = MN$, $BC = NK$, $\angle A = \angle M$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item 1-alomat (TBT): ikki tomon va ular \emph{orasidagi} burchak.
\item 2-alomat (BTB): tomon va unga \emph{yopishgan} ikki burchak (kerak bo'lsa, uchinchi burchakni yig'indidan topamiz).
\item 3-alomat (TTT): uch tomon.
\item Uch burchak va «ikki tomon, orasida bo'lmagan burchak» — yetarli emas.
\item Teng uchburchaklarda mos elementlar teng; mosligi harflar tartibida.
\end{itemize}
\textbf{Keyingi mavzular:} teng yonli uchburchak xossalari, to'g'ri burchakli uchburchaklar tengligi, yasashga doir masalalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uchburchaklar tengligining uchta alomati bor: TBT — ikki tomon va orasidagi burchak; BTB — tomon va unga yopishgan ikki burchak; TTT — uch tomon. Uch burchak yoki orasida bo'lmagan burchak — yetarli emas. Uchburchaklar teng bo'lsa, ularning mos elementlari teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'TBT: 2 tomon + orasidagi burchak' },
            { type: 'write', text: 'BTB: tomon + yopishgan 2 burchak' },
            { type: 'write', text: 'TTT: 3 tomon' },
            { type: 'box', color: RED },
            { type: 'write', text: 'Uch burchak — yetarli emas ✗', color: GRAY },
          ],
        },
        {
          say: r`Bu alomatlar butun geometriyaning poydevori: teng yonli uchburchak, parallelogramm, aylana xossalari — hammasi shular orqali isbotlanadi. Isbot yozganda har bir tenglik yoniga sababini yozishni odat qiling. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: teng yonli uchburchak, yasashlar' },
            { type: 'write', text: 'Har tenglik yonida — sababi!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
