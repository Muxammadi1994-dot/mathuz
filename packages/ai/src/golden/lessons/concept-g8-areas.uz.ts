import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: parallelogramm, uchburchak va trapetsiya yuzlari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s3',
  conceptId: 'g8-areas',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Parallelogramm, uchburchak va trapetsiya yuzi',
    objectives: [
      'Yuzning asosiy xossalarini (qo‘shiluvchanlik, teng figuralar) qo‘llay oladi',
      "Parallelogramm, uchburchak va trapetsiya yuzi formulalarini kesib-ko'chirish orqali asoslay oladi",
      'Har bir formulada asos va unga tushirilgan balandlikni to‘g‘ri tanlay oladi (balandlik tashqariga tushganda ham)',
      'Yuzni ikki usulda yozib, noma‘lum balandlikni topa oladi',
      "Teng yonli trapetsiya kabi imtihon masalalarida Pifagor teoremasi bilan birga qo'llay oladi",
    ],
    prerequisites: [
      "To'g'ri to'rtburchak yuzi",
      'Parallelogramm va trapetsiya xossalari',
      'Pifagor teoremasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: to'g'ri to'rtburchak yuzi",
        goal: 'S = ab va yuzning xossalarini yangilash',
        keyPoints: ['S = ab', "Figura bo'laklarga bo'linsa, yuzlar qo'shiladi"],
        exampleIdeas: ['S = 48, a = 6 → b = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Tomonlar bir xil — yuzlar har xil',
        goal: 'Parallelogramm yuzi tomonlar ko‘paytmasi emasligini ko‘rsatish',
        keyPoints: ['Tomonlari 10 va 6 bo‘lgan «yassilanib boruvchi» parallelogramm'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Kesib, ko'chiramiz",
        goal: "Parallelogrammdan uchburchakni kesib, to'g'ri to'rtburchak hosil qilish",
        keyPoints: ['Asos 8, balandlik 5 → 40'],
        exampleIdeas: ['Asos 9, balandlik 4'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Uchta formula va ularning isboti',
        goal: 'S = ah, S = ah/2, S = (a + b)h/2 ni isbotlash',
        keyPoints: [
          'Parallelogramm: S = ah',
          'Uchburchak — parallelogrammning yarmi',
          'Trapetsiya — diagonal bilan ikki uchburchak',
        ],
        exampleIdeas: ['Trapetsiya 5 va 12, h = 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Asos va balandlikni tanlash',
        goal: 'Balandlik — asosga perpendikulyar; tashqariga tushishi mumkin; yuzni ikki usulda yozish',
        keyPoints: [
          'Balandlik asosga perpendikulyar',
          "O'tmas burchakli uchburchakda balandlik tashqarida",
          "To'g'ri burchakli uchburchak: S = ab/2",
        ],
        exampleIdeas: ['Katetlar 6 va 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Uchburchak → tashqi balandlik → trapetsiya → ikkinchi balandlik → teng yonli trapetsiya',
        keyPoints: [
          'a = 10, h = 7',
          "O'tmas burchakli: AC = 4, h = 5",
          'Asoslar 7 va 13, h = 6',
          'Tomonlar 12 va 8, h₁ = 6 → h₂',
          'Asoslar 6 va 16, yon tomon 13',
        ],
        exampleIdeas: ['35', '10', '60', 'h₂ = 9', '132'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Tomonlarni ko‘paytirish, 1/2 ni unutish, yon tomonni balandlik deb olish',
        keyPoints: [
          'Parallelogrammda S = ab deb hisoblash',
          'Uchburchakda ½ ni unutish',
          'Trapetsiyada yon tomonni balandlik deb olish',
        ],
        exampleIdeas: ['Tomonlar 10 va 6, burchak 30° → S = 30'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'S = ah, S = ah/2, S = (a + b)h/2.',
          'Balandlik — asosga perpendikulyar.',
          'Yuzni ikki usulda yozish — balandlikni topish usuli.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Tomonlari $a$ va $b$ bo'lgan to'g'ri to'rtburchakning yuzi $S = ab$, kvadratning yuzi $S = a^2$.

Yuzning xossalari: \textbf{1)} teng figuralarning yuzlari teng; \textbf{2)} figura bir nechta bo'lakka bo'linsa, uning yuzi bo'laklar yuzlarining yig'indisiga teng. Demak, figurani kesib, bo'laklarini boshqacha joylashtirsak, yuz o'zgarmaydi.
\begin{example}
To'g'ri to'rtburchakning yuzi $48$, bir tomoni $6$. Ikkinchi tomoni $48 : 6 = 8$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun parallelogramm, uchburchak va trapetsiya yuzini topishni o'rganamiz — va har bir formulani o'zimiz keltirib chiqaramiz. Avval eslaylik: to'g'ri to'rtburchak yuzi tomonlari ko'paytmasiga teng.`,
          board: [
            { type: 'write', text: "To'g'ri to'rtburchak", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -2],
                [4, -2],
                [4, 2],
                [-4, 2],
              ],
            },
            { type: 'point', at: [-0.3, -2.9], label: 'a' },
            { type: 'point', at: [4.3, 0], label: 'b' },
            { type: 'formula', latex: r`S = ab` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Yuzning ikkita muhim xossasi bor. Teng figuralarning yuzlari teng. Figurani bo'laklarga bo'lsak, yuzlar qo'shiladi. Demak, figurani qaychi bilan kesib, bo'laklarini boshqacha joylashtirsak, yuz o'zgarmaydi. Bugun shu g'oyadan foydalanamiz.`,
          board: [
            { type: 'write', text: 'Teng figuralar — teng yuzlar' },
            { type: 'write', text: r`$S = S_1 + S_2$ — yuzlar qo'shiladi` },
            { type: 'write', text: 'Kesib ko‘chirsak, yuz o‘zgarmaydi', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'g'ri to'rtburchakning yuzi qirq sakkiz, bir tomoni olti. Ikkinchi tomoni nechaga teng?`,
          board: [{ type: 'write', text: r`$S = 48$, $\ a = 6$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`Yuzi $48$, bir tomoni $6$ bo'lgan to'g'ri to'rtburchakning ikkinchi tomoni:`,
            choices: ['$42$', '$8$', '$18$', '$12$'],
            answerIndex: 1,
            explanation: r`$S = ab$: $\ 6b = 48$, $\ b = 8$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Tomonlari $10$ va $6$ bo'lgan parallelogramm shaklidagi ramkani tasavvur qiling. Uni yon tomondan bossak, tomonlar o'zgarmaydi, lekin parallelogramm «yassilanadi» va yuzi kichrayadi; oxirida yuz nolga yaqinlashadi. Demak, parallelogramm yuzi faqat tomonlarga bog'liq emas — $10 \cdot 6 = 60$ faqat to'g'ri to'rtburchak uchun to'g'ri. Yuz yana nimaga bog'liq?`,
      steps: [
        {
          say: r`Endi bir tajriba. Tomonlari o'n va olti bo'lgan to'rtta tayoqchani ramka qilib birlashtirdik. Avval u to'g'ri to'rtburchak — yuzi oltmish. Endi ramkani yon tomondan bosamiz: tomonlar o'sha-o'sha, lekin parallelogramm yassilanib bormoqda. Yuz-chi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, 0],
                [5, 0],
                [5, 6],
                [-5, 6],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-7, -7],
                [3, -7],
                [7.47, -3],
                [-2.53, -3],
              ],
            },
            { type: 'write', text: r`Tomonlar $10$ va $6$: $\ S = 60$ ?`, color: BLUE },
          ],
        },
        {
          say: r`Qarang, pastki figura ancha past — uning yuzi aniq kichik. Ramkani butunlay yotqizib qo'ysak, yuz deyarli nolga teng bo'ladi. Demak, parallelogramm yuzi tomonlar ko'paytmasi emas. Yuz yana nimaga bog'liq? Rasmga qarab taxmin qiling: «balandlik» so'zi xayolingizga keldimi?`,
          board: [
            { type: 'write', text: r`Tomonlar o'zgarmadi, yuz kichraydi` },
            { type: 'write', text: r`$S \ne 10 \cdot 6$`, color: RED },
            { type: 'write', text: 'Yuz yana nimaga bog‘liq?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Asosi $AD = 8$ bo'lgan parallelogrammda $B$ uchidan asosga perpendikulyar $BH$ tushiramiz, $BH = 5$. Chap tomondagi $ABH$ uchburchakni kesib, o'ng tomonga — $CD$ tomonga ko'chiramiz. Natijada asosi $8$, balandligi $5$ bo'lgan to'g'ri to'rtburchak hosil bo'ladi, uning yuzi $8 \cdot 5 = 40$. Yuz o'zgarmagani uchun parallelogramm yuzi ham $40$ — \textbf{asos} va \textbf{balandlik} ko'paytmasi.`,
      steps: [
        {
          say: r`Keling, javobni o'zimiz topamiz. Asosi sakkiz bo'lgan parallelogramm chizamiz. Yuqori B uchidan asosga perpendikulyar tushiramiz — bu balandlik, uning uzunligi besh. Endi chap tomondagi kichik uchburchakni qaychi bilan kesamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [5, 2],
                [-3, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [-3, 2], to: [-3, -3], color: RED },
            { type: 'point', at: [-3, -3], label: 'H' },
            { type: 'angle', vertex: [-3, -3], a: [3, -3], b: [-3, 2] },
            { type: 'write', text: r`$AD = 8$, $\ BH = 5$ — balandlik`, color: BLUE },
          ],
        },
        {
          say: r`Kesilgan uchburchakni o'ng tomonga, D C tomonga yopishtiramiz — u aniq joyiga tushadi. Qanday figura hosil bo'ldi? To'g'ri to'rtburchak! Uning asosi sakkiz, balandligi besh, yuzi qirq. Yuz o'zgarmadi, demak parallelogramm yuzi asos karra balandlik.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [5, -3],
                [5, 2],
                [-3, 2],
              ],
            },
            { type: 'line', from: [3, -3], to: [5, 2], color: RED },
            { type: 'write', text: r`$S = 8 \cdot 5 = 40$` },
            { type: 'write', text: r`$S = $ asos $\cdot$ balandlik`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: parallelogrammning asosi to'qqiz, unga tushirilgan balandlik to'rt, yon tomoni esa besh. Yuzi nechaga teng? Javoblardan birida tuzoq bor.`,
          board: [{ type: 'write', text: r`$a = 9$, $\ h = 4$, yon tomon $5$`, color: RED }],
          check: {
            question: r`Parallelogrammning yuzi nechaga teng?`,
            choices: ['$45$', '$36$', '$18$', '$20$'],
            answerIndex: 1,
            explanation: r`$S = a \cdot h = 9 \cdot 4 = 36$. Yon tomon $5$ yuzga kerak emas.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[parallelogramm yuzi]
Parallelogramm yuzi uning asosi bilan shu asosga tushirilgan balandligi ko'paytmasiga teng: $S = ah$.
\end{theorem}
\begin{proof}
$ABCD$ parallelogrammda $BH \perp AD$, $CK \perp AD$ (yoki uning davomiga). $\triangle ABH = \triangle DCK$ (gipotenuza va o'tkir burchak bo'yicha). $ABCD$ dan $\triangle ABH$ ni olib, $\triangle DCK$ ni qo'shsak, $HBCK$ to'g'ri to'rtburchak hosil bo'ladi: $S = HK \cdot BH = AD \cdot BH = ah$.
\end{proof}
\begin{theorem}[uchburchak yuzi]
$S = \frac{1}{2}ah$, bu yerda $h$ — $a$ tomonga tushirilgan balandlik.
\end{theorem}
\begin{proof}
$\triangle ABC$ ni $ABDC$ parallelogrammgacha to'ldiramiz. $BC$ diagonal uni ikkita teng uchburchakka bo'ladi, shuning uchun $S_{ABC} = \frac{1}{2}S_{ABDC} = \frac{1}{2}ah$.
\end{proof}
\begin{theorem}[trapetsiya yuzi]
Asoslari $a$, $b$ va balandligi $h$ bo'lgan trapetsiya yuzi $S = \frac{a + b}{2} \cdot h$.
\end{theorem}
\begin{proof}
$BD$ diagonal trapetsiyani $\triangle ABD$ va $\triangle BCD$ ga bo'ladi. Ikkalasining balandligi trapetsiya balandligi $h$ ga teng: $S = \frac{1}{2}ah + \frac{1}{2}bh = \frac{a + b}{2} \cdot h$.
\end{proof}`,
      steps: [
        {
          say: r`Topganimizni teorema qilib yozamiz: parallelogramm yuzi asos karra shu asosga tushirilgan balandlik. Isbot aynan biz qilgan kesish: chap uchburchak o'ng uchburchakka teng, ularni almashtirsak to'g'ri to'rtburchak chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Parallelogramm', color: BLUE },
            { type: 'formula', latex: r`S = a \cdot h` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\triangle ABH = \triangle DCK$ → $S = HK \cdot BH = ah$` },
          ],
        },
        {
          say: r`Endi uchburchak. Uchburchakni xuddi shunday ikkinchi uchburchak bilan parallelogrammgacha to'ldiramiz. Diagonal parallelogrammni ikkita teng uchburchakka bo'ladi. Demak, uchburchak yuzi parallelogramm yuzining yarmi: asos karra balandlikning yarmi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [3, -3], to: [7, 3], color: RED },
            { type: 'line', from: [7, 3], to: [-1, 3], color: RED },
            { type: 'point', at: [7, 3], label: 'D' },
            { type: 'line', from: [-1, 3], to: [-1, -3], color: BLUE },
            { type: 'formula', latex: r`S_{\triangle} = \frac{1}{2}\,a h` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va trapetsiya. B D diagonal uni ikki uchburchakka bo'ladi: birining asosi pastki asos a, ikkinchisiniki yuqori asos b. Ikkalasining balandligi bir xil — trapetsiya balandligi. Yuzlarni qo'shsak: yarim a h qo'shuv yarim b h, ya'ni asoslar yig'indisining yarmi karra balandlik.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [-3, 3],
                [2, 3],
                [6, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-3, 3], to: [6, -3], color: RED },
            { type: 'line', from: [-3, 3], to: [-3, -3], color: BLUE },
            {
              type: 'formula',
              latex: r`S = \frac{1}{2}ah + \frac{1}{2}bh = \frac{a + b}{2} \cdot h`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Chizmadagi trapetsiyaning asoslari o'n ikki va besh katak, balandligi olti katak. Uning yuzi necha katak?`,
          board: [{ type: 'write', text: r`$a = 12$, $\ b = 5$, $\ h = 6$`, color: RED }],
          check: {
            question: r`Asoslari $12$ va $5$, balandligi $6$ bo'lgan trapetsiya yuzi:`,
            choices: ['$102$', '$360$', '$51$', '$17$'],
            answerIndex: 2,
            explanation: r`$S = \frac{12 + 5}{2} \cdot 6 = \frac{17}{2} \cdot 6 = 51$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[yuzni topish]
\begin{enumerate}
\item Asosni tanlang va unga \emph{perpendikulyar} balandlikni toping (yon tomon balandlik emas!).
\item O'tmas burchakli uchburchakda o'tkir burchaklar uchidan tushirilgan balandlik tomonning \emph{davomiga} tushadi — u uchburchak tashqarisida yotadi.
\item To'g'ri burchakli uchburchakda katetlarning biri — asos, ikkinchisi — balandlik: $S = \frac{1}{2}ab$.
\item Noma'lum balandlikni topish uchun yuzni ikki usulda yozing: $a_1 h_1 = a_2 h_2$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi usul. Har bir formulada asos va shu asosga tushirilgan balandlik qatnashadi. Balandlik — asosga perpendikulyar kesma, yon tomon emas. Har qanday tomonni asos qilib olish mumkin, faqat balandlik aynan shu tomonga tushirilgan bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Asos va balandlik', color: BLUE },
            { type: 'write', text: r`$h \perp a$ — yon tomon emas!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`To'g'ri burchakli: $\ S = \frac{1}{2}ab$ (katetlar)` },
          ],
        },
        {
          say: r`O'tmas burchakli uchburchakda ehtiyot bo'ling: o'tkir burchak uchidan tushirilgan balandlik tomonning davomiga tushadi, uchburchakdan tashqarida. Formula baribir o'sha: asos karra balandlikning yarmi. Yana bir usul — yuzni ikki usulda yozish: bir tomon karra uning balandligi teng ikkinchi tomon karra uning balandligi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [3, -3],
                [-5, 2],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-5, -3], to: [-1, -3], color: RED },
            { type: 'line', from: [-5, 2], to: [-5, -3], color: RED },
            { type: 'point', at: [-5, -3], label: 'H' },
            { type: 'angle', vertex: [-5, -3], a: [-1, -3], b: [-5, 2] },
            { type: 'write', text: r`$S = \frac{1}{2}\,AC \cdot BH$` },
            { type: 'write', text: r`$a_1 h_1 = a_2 h_2$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz: to'g'ri burchakli uchburchakning katetlari olti va to'qqiz. Uning yuzi nechaga teng? Bu yerda balandlikni alohida izlash shart emas.`,
          board: [{ type: 'write', text: r`Katetlar $6$ va $9$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`Katetlari $6$ va $9$ bo'lgan to'g'ri burchakli uchburchakning yuzi:`,
            choices: ['$54$', '$27$', '$15$', r`$7{,}5$`],
            answerIndex: 1,
            explanation: r`Bir katet — asos, ikkinchisi — balandlik: $S = \frac{1}{2} \cdot 6 \cdot 9 = 27$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Uchburchakning asosi $10$, unga tushirilgan balandlik $7$. Yuzni toping.
\end{example}
\begin{solution}
$S = \frac{1}{2} \cdot 10 \cdot 7 = 35$.
\end{solution}
\begin{example}
$\triangle ABC$ da $\angle A$ o'tmas, $AC = 4$, $B$ uchidan $AC$ ning davomiga tushirilgan balandlik $BH = 5$. Yuzni toping.
\end{example}
\begin{solution}
$S = \frac{1}{2} \cdot AC \cdot BH = \frac{1}{2} \cdot 4 \cdot 5 = 10$.
\end{solution}
\begin{example}
Trapetsiyaning asoslari $7$ va $13$, balandligi $6$. Yuzni toping.
\end{example}
\begin{solution}
$S = \frac{7 + 13}{2} \cdot 6 = 10 \cdot 6 = 60$.
\end{solution}
\begin{example}
Parallelogrammning tomonlari $12$ va $8$, katta tomonga tushirilgan balandlik $6$. Kichik tomonga tushirilgan balandlikni toping.
\end{example}
\begin{solution}
$S = 12 \cdot 6 = 72$; $\ 8 \cdot h_2 = 72$, $\ h_2 = 9$.
\end{solution}
\begin{example}[imtihon darajasi]
Teng yonli trapetsiyaning asoslari $6$ va $16$, yon tomoni $13$. Yuzni toping.
\end{example}
\begin{solution}
Yuqori asos uchlaridan balandliklar tushiramiz: pastki asosdan chetlarida $\frac{16 - 6}{2} = 5$ dan kesma qoladi. $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$. $\ S = \frac{6 + 16}{2} \cdot 12 = 11 \cdot 12 = 132$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oddiy: uchburchak asosi o'n, balandligi yetti. O'n karra yetti — yetmish, yarmi — o'ttiz besh. Ikkinchisi — o'tmas burchakli uchburchak. A C asos to'rt, balandlik esa tashqariga, A C ning davomiga tushgan, besh. Formula o'zgarmaydi: to'rt karra beshning yarmi — o'n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S = \frac{1}{2} \cdot 10 \cdot 7 = 35$`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [3, -3],
                [-5, 2],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-5, -3], to: [-1, -3], color: RED },
            { type: 'line', from: [-5, 2], to: [-5, -3], color: RED },
            { type: 'point', at: [-5, -3], label: 'H' },
            { type: 'write', text: r`2) $AC = 4$, $\ BH = 5$`, color: BLUE },
            { type: 'write', text: r`$S = \frac{1}{2} \cdot 4 \cdot 5 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — trapetsiya: asoslar yetti va o'n uch, balandlik olti. Formulani qo'llang: asoslar yig'indisining yarmi karra balandlik.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6.5, -3],
                [-3.5, 3],
                [3.5, 3],
                [6.5, -3],
              ],
            },
            { type: 'line', from: [-3.5, 3], to: [-3.5, -3], color: RED },
            { type: 'write', text: r`3) $a = 13$, $\ b = 7$, $\ h = 6$`, color: BLUE },
            { type: 'formula', latex: r`S = \frac{a + b}{2} \cdot h = \ ?` },
          ],
          check: {
            question: r`Asoslari $7$ va $13$, balandligi $6$ bo'lgan trapetsiya yuzi:`,
            choices: ['$120$', '$60$', '$546$', '$26$'],
            answerIndex: 1,
            explanation: r`$S = \frac{7 + 13}{2} \cdot 6 = 10 \cdot 6 = 60$.`,
          },
        },
        {
          say: r`To'rtinchisi — yuzni ikki usulda yozish. Parallelogramm tomonlari o'n ikki va sakkiz, katta tomonga tushirilgan balandlik olti. Yuz — o'n ikki karra olti, yetmish ikki. Xuddi shu yuz kichik tomon karra uning balandligi: sakkiz karra h ikkinchi teng yetmish ikki, h ikkinchi — to'qqiz. Kichik tomonga tushirilgan balandlik kattaroq chiqdi — bu tabiiy.`,
          board: [
            { type: 'write', text: r`4) $S = 12 \cdot 6 = 72$`, color: BLUE },
            { type: 'write', text: r`$8 \cdot h_2 = 72$` },
            { type: 'write', text: r`$h_2 = 9$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Teng yonli trapetsiya: asoslar olti va o'n olti, yon tomon o'n uch. Balandlik berilmagan — uni o'zimiz topamiz. Yuqori asos uchlaridan balandlik tushiramiz: pastki asosning chetlarida o'n olti ayiruv oltining yarmi — beshdan kesma qoladi. Yon tomon, balandlik va shu kesma to'g'ri burchakli uchburchak hosil qiladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [-1.5, 3],
                [1.5, 3],
                [4, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-1.5, 3], to: [-1.5, -3], color: RED },
            { type: 'point', at: [-1.5, -3], label: 'H' },
            { type: 'write', text: r`5) $AD = 16$, $\ BC = 6$, $\ AB = 13$`, color: BLUE },
            { type: 'write', text: r`$AH = \frac{16 - 6}{2} = 5$` },
            { type: 'write', text: r`$BH = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$` },
          ],
        },
        {
          say: r`Balandlik o'n ikki chiqdi. Endi trapetsiya yuzi formulasini qo'llang: asoslar yig'indisining yarmi karra balandlik.`,
          board: [{ type: 'formula', latex: r`S = \frac{6 + 16}{2} \cdot 12 = \ ?` }],
          check: {
            question: r`Teng yonli trapetsiyaning yuzi:`,
            choices: ['$264$', '$143$', '$132$', '$110$'],
            answerIndex: 2,
            explanation: r`$S = \frac{6 + 16}{2} \cdot 12 = 11 \cdot 12 = 132$. ($143 = 11 \cdot 13$ — yon tomonni balandlik deb olish xatosi.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Parallelogramm yuzini tomonlar ko'paytmasi deb olish. Tomonlari $10$ va $6$, o'tkir burchagi $30^\circ$ bo'lgan parallelogrammda «$S = 60$» \emph{noto'g'ri}. Balandlik $30^\circ$ qarshisidagi katet: $h = \frac{6}{2} = 3$, $\ S = 10 \cdot 3 = 30$.
\end{remark}
\begin{remark}[2-xato]
Uchburchak yuzida $\frac{1}{2}$ ni unutish: asosi $10$, balandligi $7$ bo'lsa, $S = 35$, $70$ emas.
\end{remark}
\begin{remark}[3-xato]
Trapetsiyada yon tomonni balandlik deb olish: oldingi misolda «$S = 11 \cdot 13 = 143$» \emph{noto'g'ri}. Yon tomon faqat to'g'ri burchakli trapetsiyada balandlik bo'ladi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — parallelogrammda tomonlarni ko'paytirish. Masalan, tomonlar o'n va olti, o'tkir burchak o'ttiz gradus. Balandlik olti emas! U o'ttiz gradus qarshisidagi katet, ya'ni gipotenuzaning yarmi — uch. Yuz o'ttiz, oltmish emas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [3, -2],
                [7.16, 0.4],
                [-0.84, 0.4],
              ],
            },
            { type: 'line', from: [-0.84, 0.4], to: [-0.84, -2], color: RED },
            { type: 'angle', vertex: [-5, -2], a: [3, -2], b: [-0.84, 0.4] },
            { type: 'write', text: r`$10$ va $6$, $\ 30^\circ$: $\ S = 60$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$h = \frac{6}{2} = 3$, $\ S = 10 \cdot 3 = 30$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato — uchburchak yuzida yarmini unutish: uchburchak parallelogrammning yarmi ekanini eslang. Uchinchi xato — trapetsiyada yon tomonni balandlik deb olish. Oldingi misolda shunday qilsak, bir yuz qirq uch chiqadi — noto'g'ri. Yon tomon faqat to'g'ri burchakli trapetsiyada balandlik bo'ladi.`,
          board: [
            { type: 'write', text: r`$S_{\triangle} = ah$ ✗ $\qquad \frac{1}{2}ah$ ✓`, color: RED },
            {
              type: 'write',
              text: r`Trapetsiya: $11 \cdot 13 = 143$ ✗ $\quad 11 \cdot 12$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Balandlik — doim perpendikulyar!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Rombning tomoni sakkiz, o'tkir burchagi o'ttiz gradus. Romb ham parallelogramm. Uning yuzi nechaga teng?`,
          board: [{ type: 'write', text: r`Romb: $a = 8$, $\ 30^\circ$`, color: RED }],
          check: {
            question: r`Tomoni $8$, o'tkir burchagi $30^\circ$ bo'lgan rombning yuzi:`,
            choices: ['$64$', '$32$', '$16$', '$24$'],
            answerIndex: 1,
            explanation: r`Balandlik $30^\circ$ qarshisidagi katet: $h = \frac{8}{2} = 4$, $\ S = 8 \cdot 4 = 32$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Parallelogramm: $S = ah$.
\item Uchburchak: $S = \frac{1}{2}ah$; to'g'ri burchakli uchburchakda $S = \frac{1}{2}ab$ (katetlar).
\item Trapetsiya: $S = \frac{a + b}{2} \cdot h$.
\item Balandlik — asosga perpendikulyar; u figuradan tashqariga tushishi mumkin.
\item Noma'lum balandlik: yuzni ikki usulda yozamiz.
\end{itemize}
\textbf{Keyingi mavzular:} Pifagor teoremasi bilan yuz masalalari, o'xshash figuralar yuzlari nisbati, $S = \frac{1}{2}ab\sin C$ formulasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uchta formula bitta g'oyadan chiqdi: kesib, ko'chirib, to'g'ri to'rtburchakka keltirish. Parallelogramm — asos karra balandlik, uchburchak — uning yarmi, trapetsiya — ikki uchburchak yig'indisi. Har doim asosga perpendikulyar balandlikni oling.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`S_{\text{par}} = ah,\qquad S_{\triangle} = \frac{1}{2}ah` },
            { type: 'formula', latex: r`S_{\text{trap}} = \frac{a + b}{2} \cdot h` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$h \perp a$`, color: RED },
          ],
        },
        {
          say: r`Yuz masalalari Milliy sertifikatda deyarli har doim Pifagor teoremasi bilan birga keladi: balandlikni avval to'g'ri burchakli uchburchakdan topamiz. Mashqlarda chizmani albatta chizing va balandlikni belgilang. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: yuz + Pifagor, o‘xshash figuralar' },
            { type: 'write', text: 'Chizma chizing, balandlikni belgilang!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
