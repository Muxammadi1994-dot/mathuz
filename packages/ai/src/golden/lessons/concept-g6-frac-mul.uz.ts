import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 6-sinf. Tushuncha darsi: kasrlarni ko'paytirish va sonning qismini topish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s1',
  conceptId: 'g6-frac-mul',
  locale: 'uz',
  grade: 6,
  plan: {
    title: "Kasrlarni ko'paytirish va sonning qismi",
    objectives: [
      "Kasrni kasrga ko'paytirish qoidasini yuza modeli yordamida tushuntira oladi",
      "Ko'paytirishdan oldin «ustma-ust» qisqartira oladi",
      "Aralash sonlarni ko'paytira oladi",
      "Sonning kasr qismini topa oladi va buni matnli masalalarda qo'llay oladi",
    ],
    prerequisites: [
      'Kasrni qisqartirish',
      "Kasrni natural songa ko'paytirish",
      'Aralash son va noto‘g‘ri kasr',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: qisqartirish va natural songa ko‘paytirish',
        goal: "Kasrni qisqartirish va natural songa ko'paytirishni yangilash",
        keyPoints: ['12/18 = 2/3', '2/7 · 3 = 6/7', '2 1/3 = 7/3'],
        exampleIdeas: ['15/25 = 3/5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Pirogning qancha qismi yeyildi?',
        goal: "«Kasrning kasr qismi» savoli ko'paytirishga olib kelishini ko'rsatish",
        keyPoints: ['Pirogning 3/4 qismi qoldi, Ali qolganining 2/3 qismini yedi'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Yuza modeli',
        goal: 'Kvadratni bo‘laklarga bo‘lib, 3/4 ning 2/3 qismini sanash',
        keyPoints: [
          '12 katakdan 6 tasi: 1/2',
          '1/3 ning 1/2 qismi: 1/6',
          'Suratlar — suratga, maxrajlar — maxrajga',
        ],
        exampleIdeas: ['2/3 · 4/5 = 8/15'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: "Ko'paytirish qoidasi va uning asosi",
        goal: 'a/b · c/d = ac/bd qoidasini yuza orqali asoslash; qisqartirish',
        keyPoints: [
          'a/b · c/d = (a·c)/(b·d)',
          'Birlik kvadrat b·d katakka bo‘linadi, a·c katak olinadi',
          'Ustma-ust qisqartirish',
          '1 dan kichik kasrga ko‘paytirsak, son kichrayadi',
        ],
        exampleIdeas: ['3/8 · 4/9 = 1/6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Aralash sonlar va sonning qismi',
        goal: 'Ko‘paytirish algoritmi; sonning a/b qismini topish',
        keyPoints: [
          'Aralash son → noto‘g‘ri kasr',
          '2 1/4 · 1 1/3 = 3',
          'Sonning a/b qismi: N : b · a',
          '40 ning 3/5 qismi — 24',
        ],
        exampleIdeas: ['30 m ning 2/3 qismi — 20 m'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Qisqartirib ko‘paytirish → aralash sonlar → pirog → qismning qismi → ketma-ket qismlar',
        keyPoints: [
          '5/6 · 9/10',
          '1 3/5 · 2 1/2',
          'Pirog masalasi',
          '30 o‘quvchi: 2/5 qiz, qizlarning 3/4 qismi sportda',
          'Kitob 240 bet: 1/4, so‘ng qolganining 2/3 qismi',
        ],
        exampleIdeas: ['3/4', '4', '1/2', '9', '60 bet'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Maxrajni saqlab qolish, natural sonni maxrajga ham ko‘paytirish, aralash sonlarni qismlab ko‘paytirish',
        keyPoints: ['2/5 · 3/5 = 6/5 ✗', '3 · 2/7 = 6/21 ✗', '2 1/2 · 2 1/3 = 4 1/6 ✗'],
        exampleIdeas: ['1 1/2 · 1 1/2 = 2 1/4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Qoidalarni jamlash',
        keyPoints: [
          'a/b · c/d = ac/bd, avval qisqartiramiz.',
          'Aralash sonlar — noto‘g‘ri kasrga.',
          'Sonning a/b qismi = son · a/b.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Kasrning surati va maxrajini bir xil songa bo'lsak, teng kasr hosil bo'ladi — bu \textbf{qisqartirish}: $\frac{12}{18} = \frac{12 : 6}{18 : 6} = \frac{2}{3}$.

Kasrni natural songa ko'paytirishda suratni shu songa ko'paytiramiz, maxraj o'zgarmaydi: $\frac{2}{7} \cdot 3 = \frac{6}{7}$, chunki $\frac{2}{7} + \frac{2}{7} + \frac{2}{7} = \frac{6}{7}$.

Aralash sonni noto'g'ri kasrga aylantirish: $2\frac{1}{3} = \frac{2 \cdot 3 + 1}{3} = \frac{7}{3}$.`,
      steps: [
        {
          say: r`Salom! Bugun kasrlarni ko'paytirishni o'rganamiz. Avval ikkita eski ko'nikmani eslaylik. Birinchisi — qisqartirish: o'n ikki o'n sakkizdan birni surat va maxrajini oltiga bo'lsak, uchdan ikki chiqadi. Kasr qiymati o'zgarmaydi, faqat yozuvi soddalashadi.`,
          board: [
            { type: 'write', text: 'Qisqartirish', color: BLUE },
            { type: 'formula', latex: r`\frac{12}{18} = \frac{12 : 6}{18 : 6} = \frac{2}{3}` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Ikkinchisi — kasrni natural songa ko'paytirish. Yettidan ikkini uchga ko'paytirish — uchta yettidan ikkini qo'shish degani: yettidan olti. Suratni ko'paytiramiz, maxraj o'zgarmaydi. Aralash sonni esa noto'g'ri kasrga aylantiramiz: ikki butun uchdan bir — ikki karra uch qo'shuv bir, uchdan yetti.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{2}{7} \cdot 3 = \frac{2}{7} + \frac{2}{7} + \frac{2}{7} = \frac{6}{7}`,
            },
            { type: 'formula', latex: r`2\frac{1}{3} = \frac{2 \cdot 3 + 1}{3} = \frac{7}{3}` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yigirma beshdan o'n beshni qisqartiring. Surat va maxrajning eng katta umumiy bo'luvchisini toping.`,
          board: [{ type: 'formula', latex: r`\frac{15}{25} = \ ?` }],
          check: {
            question: r`$\frac{15}{25}$ ni qisqartiring:`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{5}{3}$`, r`$\frac{1}{5}$`, r`$\frac{3}{10}$`],
            answerIndex: 0,
            explanation: r`$\text{EKUB}(15; 25) = 5$: $\ \frac{15 : 5}{25 : 5} = \frac{3}{5}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bayramdan keyin pirogning $\frac{3}{4}$ qismi qoldi. Ertasi kuni Ali qolgan pirogning $\frac{2}{3}$ qismini yedi. Ali butun pirogning qancha qismini yedi?
\end{example}
Bu yerda «$\frac{3}{4}$ ning $\frac{2}{3}$ qismi» so'ralyapti. Natural sonning qismini topishni bilamiz ($12$ ning $\frac{2}{3}$ qismi — $8$), lekin kasrning qismini-chi? Bu kasrni kasrga ko'paytirishga olib keladi: $\frac{3}{4}$ ning $\frac{2}{3}$ qismi $= \frac{2}{3} \cdot \frac{3}{4}$.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Bayramdan keyin pirogning to'rtdan uch qismi qoldi. Ertasiga Ali qolgan pirogning uchdan ikki qismini yedi. Ali butun pirogning qancha qismini yedi? Qiziq savol: biz to'rtdan uchning uchdan ikki qismini topishimiz kerak — kasrning kasr qismini.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Qoldi: $\frac{3}{4}$ pirog`, color: BLUE },
            { type: 'write', text: r`Ali yedi: qolganining $\frac{2}{3}$ qismi` },
            { type: 'write', text: r`$\frac{3}{4}$ ning $\frac{2}{3}$ qismi $= \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Natural sonning qismini topa olamiz: o'n ikkining uchdan ikki qismi — o'n ikkini uchga bo'lamiz, to'rt, ikkiga ko'paytiramiz, sakkiz. Bu aslida o'n ikkini uchdan ikkiga ko'paytirish. Demak, to'rtdan uchning uchdan ikki qismi ham ko'paytirish bo'lishi kerak — kasrni kasrga. Buni qanday bajarishni bugun rasm chizib topamiz.`,
          board: [
            { type: 'write', text: r`$12$ ning $\frac{2}{3}$ qismi: $12 : 3 \cdot 2 = 8$` },
            { type: 'write', text: r`$= 12 \cdot \frac{2}{3}$`, color: GREEN },
            {
              type: 'write',
              text: r`$\frac{3}{4}$ ning $\frac{2}{3}$ qismi $= \frac{3}{4} \cdot \frac{2}{3}$ ?`,
              color: RED,
            },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Pirogni to'g'ri to'rtburchak deb chizamiz va uni tik chiziqlar bilan $4$ ta teng ustunga bo'lamiz: $3$ ustun — qolgan pirog ($\frac{3}{4}$). Endi gorizontal chiziqlar bilan $3$ ta teng qatorga bo'lamiz va qolgan qismning $2$ qatorini olamiz. Butun pirog $4 \cdot 3 = 12$ katakka bo'lindi, Ali yegan qism — $3 \cdot 2 = 6$ katak:
\[ \frac{2}{3} \cdot \frac{3}{4} = \frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12} = \frac{1}{2}. \]
Xuddi shunday, $\frac{1}{3}$ ning yarmi: $3 \cdot 2 = 6$ katakdan $1$ tasi, $\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6}$.`,
      steps: [
        {
          say: r`Pirogni to'g'ri to'rtburchak qilib chizamiz. Tik chiziqlar bilan to'rtta teng ustunga bo'lamiz — chapdagi uchtasi qolgan pirog, uni qizil chiziq bilan o'rab qo'yamiz. Endi gorizontal chiziqlar bilan uchta teng qatorga bo'lamiz va pastki ikki qatorni ko'k chiziq bilan o'raymiz. Ali yegan qism — qizil va ko'k o'ralgan qismlarning umumiy joyi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4.5],
                [6, -4.5],
                [6, 4.5],
                [-6, 4.5],
              ],
            },
            { type: 'line', from: [-3, -4.5], to: [-3, 4.5], color: GRAY },
            { type: 'line', from: [0, -4.5], to: [0, 4.5], color: GRAY },
            { type: 'line', from: [3, -4.5], to: [3, 4.5], color: GRAY },
            { type: 'line', from: [-6, -1.5], to: [6, -1.5], color: GRAY },
            { type: 'line', from: [-6, 1.5], to: [6, 1.5], color: GRAY },
            { type: 'line', from: [3, -4.5], to: [3, 4.5], color: RED },
            { type: 'line', from: [-6, 4.5], to: [3, 4.5], color: RED },
            { type: 'line', from: [-6, 1.5], to: [6, 1.5], color: BLUE },
            { type: 'point', at: [-4.5, -3], label: '✓' },
            { type: 'point', at: [-1.5, -3], label: '✓' },
            { type: 'point', at: [1.5, -3], label: '✓' },
            { type: 'point', at: [-4.5, 0], label: '✓' },
            { type: 'point', at: [-1.5, 0], label: '✓' },
            { type: 'point', at: [1.5, 0], label: '✓' },
            {
              type: 'write',
              text: r`Qizil: $\frac{3}{4}$ (3 ustun); ko'k: $\frac{2}{3}$ (2 qator)`,
            },
          ],
        },
        {
          say: r`Sanaymiz. Butun pirog to'rt karra uch — o'n ikki katakka bo'lindi. Ali yegan qismda uch karra ikki — olti katak, belgilab qo'ydik. Demak, Ali o'n ikkidan oltini, ya'ni pirogning yarmini yedi. Qarang: olti — suratlar ko'paytmasi, uch karra ikki; o'n ikki — maxrajlar ko'paytmasi, to'rt karra uch!`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{2}{3} \cdot \frac{3}{4} = \frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12} = \frac{1}{2}`,
            },
            { type: 'write', text: r`Katak: $4 \cdot 3 = 12$; olingani: $3 \cdot 2 = 6$` },
            { type: 'write', text: 'Suratlar × suratlar, maxrajlar × maxrajlar', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz model bo'yicha o'ylang. Kvadratni beshta ustunga bo'lib, to'rttasini oling, keyin uchta qatorga bo'lib, ikkitasini oling. Necha katakdan nechtasi olinadi? Uchdan ikkini beshdan to'rtga ko'paytiring.`,
          board: [{ type: 'formula', latex: r`\frac{2}{3} \cdot \frac{4}{5} = \ ?` }],
          check: {
            question: r`$\frac{2}{3} \cdot \frac{4}{5}$ nechaga teng?`,
            choices: [r`$\frac{6}{8}$`, r`$\frac{8}{15}$`, r`$\frac{10}{12}$`, r`$\frac{8}{5}$`],
            answerIndex: 1,
            explanation: r`Kvadrat $3 \cdot 5 = 15$ katakka bo'linadi, olinadi $2 \cdot 4 = 8$ katak: $\frac{2 \cdot 4}{3 \cdot 5} = \frac{8}{15}$.`,
          },
        },
      ],
    },
    /* 4. rule */
    {
      materialLatex: r`\begin{rule}[kasrlarni ko'paytirish]
Kasrni kasrga ko'paytirish uchun suratini suratiga, maxrajini maxrajiga ko'paytiramiz:
\[ \frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}. \]
\end{rule}
\textbf{Asoslash.} Birlik kvadratni tik chiziqlar bilan $b$ ta, gorizontal chiziqlar bilan $d$ ta teng bo'lakka bo'lamiz — u $b \cdot d$ ta teng katakka bo'linadi, har biri $\frac{1}{bd}$. «$\frac{a}{b}$ ning $\frac{c}{d}$ qismi» — $a$ ta ustun va $c$ ta qatorning umumiy qismi, unda $a \cdot c$ katak. Demak, natija $\frac{ac}{bd}$. Natural son $n = \frac{n}{1}$ bo'lgani uchun eski qoida ham shundan kelib chiqadi: $\frac{2}{7} \cdot 3 = \frac{2}{7} \cdot \frac{3}{1} = \frac{6}{7}$.

\textbf{Qisqartirish ko'paytirishdan oldin.} Ko'paytmani hisoblamasdan, istalgan suratni istalgan maxraj bilan qisqartirish mumkin: $\frac{3}{8} \cdot \frac{4}{9} = \frac{\cancel{3}^{1} \cdot \cancel{4}^{1}}{\cancel{8}_{2} \cdot \cancel{9}_{3}} = \frac{1}{6}$.

\textbf{Diqqat:} $1$ dan kichik kasrga ko'paytirganda son \emph{kichrayadi}: $12 \cdot \frac{2}{3} = 8 < 12$ — chunki biz sonning bir qismini olyapmiz.`,
      steps: [
        {
          say: r`Topgan qonuniyatimizni qoida qilib yozamiz. Kasrni kasrga ko'paytirish uchun suratni suratga, maxrajni maxrajga ko'paytiramiz. Kasrlarni qo'shishdan farqli o'laroq, bu yerda umumiy maxraj shart emas — ko'paytirish hatto osonroq!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Kasrlarni ko'paytirish", color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Nega bu har doim to'g'ri? Birlik kvadratni b ta ustunga va d ta qatorga bo'lamiz — b karra d ta teng katak hosil bo'ladi. a ta ustun bilan c ta qatorning umumiy qismida a karra c katak bor. Mana suratdagi a c va maxrajdagi b d. Natural son ham kasr: uch — birdan uch, shuning uchun eski qoida yangi qoidaning xususiy holi.`,
          board: [
            { type: 'write', text: r`Kvadrat: $b \cdot d$ ta katak; olingani: $a \cdot c$` },
            {
              type: 'formula',
              latex: r`\frac{2}{7} \cdot 3 = \frac{2}{7} \cdot \frac{3}{1} = \frac{6}{7}`,
            },
            {
              type: 'write',
              text: r`$1$ dan kichik kasrga ko'paytirsak — son kichrayadi:`,
              color: RED,
            },
            { type: 'write', text: r`$12 \cdot \frac{2}{3} = 8 < 12$`, color: RED },
          ],
        },
        {
          say: r`Endi bir hiyla. Ko'paytirishdan oldin qisqartirish mumkin — va kerak! Istalgan surat bilan istalgan maxrajni qisqartiramiz. Sakkizdan uch karra to'qqizdan to'rt: to'rt bilan sakkizni to'rtga qisqartiramiz — bir va ikki; uch bilan to'qqizni uchga — bir va uch. Natija: oltidan bir. Katta sonlarni ko'paytirib, keyin qisqartirishdan ancha tez.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{3}{8} \cdot \frac{4}{9} = \frac{\cancel{3}^{\,1} \cdot \cancel{4}^{\,1}}{\cancel{8}_{\,2} \cdot \cancel{9}_{\,3}} = \frac{1}{6}`,
            },
            { type: 'write', text: 'Avval qisqartir, keyin ko‘paytir!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Javoblar orasida xato usullar bilan olingan sonlar ham bor. To'g'risini tanlang.`,
          board: [{ type: 'formula', latex: r`\frac{3}{8} \cdot \frac{4}{9} = \ ?` }],
          check: {
            question: r`$\frac{3}{8} \cdot \frac{4}{9}$ nechaga teng?`,
            choices: [r`$\frac{7}{17}$`, r`$\frac{27}{32}$`, r`$\frac{1}{6}$`, r`$\frac{12}{17}$`],
            answerIndex: 2,
            explanation: r`$\frac{3 \cdot 4}{8 \cdot 9} = \frac{12}{72} = \frac{1}{6}$. ($\frac{7}{17}$ — surat va maxrajlarni qo'shish, $\frac{27}{32}$ — «ustma-ust» ko'paytirish: ikkalasi ham xato.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ko'paytirish algoritmi]
\begin{enumerate}
\item Aralash sonlarni noto'g'ri kasrga aylantiring.
\item Suratlarni va maxrajlarni bitta kasr chizig'i ostiga yozing.
\item Istalgan surat va istalgan maxrajni qisqartiring.
\item Ko'paytiring; kerak bo'lsa, butun qismini ajrating.
\end{enumerate}
\end{rule}
Masalan: $2\frac{1}{4} \cdot 1\frac{1}{3} = \frac{9}{4} \cdot \frac{4}{3} = \frac{9 \cdot 4}{4 \cdot 3} = 3$.
\begin{rule}[sonning qismi]
$N$ sonning $\frac{a}{b}$ qismini topish uchun $N$ ni $\frac{a}{b}$ ga ko'paytiramiz: $N \cdot \frac{a}{b} = N : b \cdot a$.
\end{rule}
Masalan, $40$ ning $\frac{3}{5}$ qismi: $40 \cdot \frac{3}{5} = 40 : 5 \cdot 3 = 24$.`,
      steps: [
        {
          say: r`Endi ish tartibi. Aralash son bilan uchrashsak, avval uni noto'g'ri kasrga aylantiramiz. Ikki butun to'rtdan bir — to'rtdan to'qqiz, bir butun uchdan bir — uchdan to'rt. Hamma suratlarni va maxrajlarni bitta kasr chizig'i ostiga yozamiz, to'rtlar qisqaradi, to'qqiz bilan uch — uchga. Javob: roppa-rosa uch.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) Aralash → noto‘g‘ri kasr  2) Qisqartir  3) Ko‘paytir',
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`2\frac{1}{4} \cdot 1\frac{1}{3} = \frac{9}{4} \cdot \frac{4}{3} = \frac{9 \cdot 4}{4 \cdot 3} = 3`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Darsning ikkinchi asosiy qoidasi — sonning qismi. Sonning beshdan uch qismini topish — uni beshdan uchga ko'paytirish: avval beshga bo'lamiz, keyin uchga ko'paytiramiz. Qirqning beshdan uch qismi: qirqni beshga bo'lsak sakkiz, uchga ko'paytirsak — yigirma to'rt. «Qismi» so'zini ko'rsangiz — ko'paytiring.`,
          board: [
            { type: 'write', text: 'Sonning qismi', color: BLUE },
            {
              type: 'formula',
              latex: r`N \text{ ning } \frac{a}{b} \text{ qismi} = N \cdot \frac{a}{b} = N : b \cdot a`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$40$ ning $\frac{3}{5}$ qismi: $40 : 5 \cdot 3 = 24$` },
          ],
        },
        {
          say: r`Endi siz. Arqonning uzunligi o'ttiz metr. Uning uchdan ikki qismi qirqib olindi. Necha metr qirqib olindi?`,
          board: [{ type: 'write', text: r`$30$ m ning $\frac{2}{3}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$30$ m ning $\frac{2}{3}$ qismi:`,
            choices: [r`$10$ m`, r`$20$ m`, r`$45$ m`, r`$15$ m`],
            answerIndex: 1,
            explanation: r`$30 \cdot \frac{2}{3} = 30 : 3 \cdot 2 = 20$ m. ($10$ m — faqat $\frac{1}{3}$ qismi, $45$ m — $30$ ni $\frac{2}{3}$ ga bo'lish natijasi.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\frac{5}{6} \cdot \frac{9}{10}$ ni hisoblang.
\end{example}
\begin{solution}
$\frac{5 \cdot 9}{6 \cdot 10}$: $5$ va $10$ ni $5$ ga, $9$ va $6$ ni $3$ ga qisqartiramiz: $\frac{1 \cdot 3}{2 \cdot 2} = \frac{3}{4}$.
\end{solution}
\begin{example}
$1\frac{3}{5} \cdot 2\frac{1}{2}$ ni hisoblang.
\end{example}
\begin{solution}
$\frac{8}{5} \cdot \frac{5}{2} = \frac{8 \cdot 5}{5 \cdot 2} = \frac{8}{2} = 4$.
\end{solution}
\begin{example}
Darsning boshidagi pirog: $\frac{3}{4}$ ning $\frac{2}{3}$ qismi.
\end{example}
\begin{solution}
$\frac{3}{4} \cdot \frac{2}{3} = \frac{3 \cdot 2}{4 \cdot 3} = \frac{2}{4} = \frac{1}{2}$ — Ali pirogning yarmini yedi.
\end{solution}
\begin{example}
Sinfda $30$ o'quvchi bor, ularning $\frac{2}{5}$ qismi — qizlar. Qizlarning $\frac{3}{4}$ qismi sport to'garagiga qatnashadi. Necha qiz sport to'garagida?
\end{example}
\begin{solution}
Qizlar: $30 \cdot \frac{2}{5} = 12$. Sportchi qizlar: $12 \cdot \frac{3}{4} = 9$. Yoki birdaniga: $30 \cdot \frac{2}{5} \cdot \frac{3}{4} = 30 \cdot \frac{3}{10} = 9$.
\end{solution}
\begin{example}[imtihon darajasi]
Kitob $240$ betdan iborat. Birinchi kuni Nodira kitobning $\frac{1}{4}$ qismini, ikkinchi kuni \emph{qolgan} qismining $\frac{2}{3}$ qismini o'qidi. Necha bet o'qilmay qoldi?
\end{example}
\begin{solution}
1-kun: $240 \cdot \frac{1}{4} = 60$ bet, qoldi $180$. 2-kun: $180 \cdot \frac{2}{3} = 120$ bet. Qoldi: $180 - 120 = 60$ bet.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: oltidan besh karra o'ndan to'qqiz. Avval qisqartiramiz: besh bilan o'n — beshga, bir va ikki; to'qqiz bilan olti — uchga, uch va ikki. Qolgani: uch karra bir — uch, ikki karra ikki — to'rt. Javob — to'rtdan uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1)', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{5}{6} \cdot \frac{9}{10} = \frac{\cancel{5}^{\,1} \cdot \cancel{9}^{\,3}}{\cancel{6}_{\,2} \cdot \cancel{10}_{\,2}} = \frac{3}{4}`,
            },
          ],
        },
        {
          say: r`Ikkinchisi — aralash sonlar. Bir butun beshdan uch — beshdan sakkiz, ikki butun ikkidan bir — ikkidan besh. Beshlar qisqaradi, sakkizni ikkiga bo'lamiz — to'rt. Qarang, ikkita kasr ko'paytmasi butun son chiqdi.`,
          board: [
            { type: 'write', text: '2)', color: BLUE },
            {
              type: 'formula',
              latex: r`1\frac{3}{5} \cdot 2\frac{1}{2} = \frac{8}{5} \cdot \frac{5}{2} = \frac{8}{2} = 4`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — darsning boshidagi pirog. To'rtdan uchning uchdan ikki qismi — to'rtdan uch karra uchdan ikki. Hisoblang va rasmdagi natija bilan solishtiring.`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{3}{4}$ ning $\frac{2}{3}$ qismi $= \frac{3}{4} \cdot \frac{2}{3}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Ali butun pirogning qancha qismini yedi ($\frac{3}{4}$ ning $\frac{2}{3}$ qismi)?`,
            choices: [r`$\frac{5}{7}$`, r`$\frac{1}{2}$`, r`$\frac{9}{8}$`, r`$\frac{1}{12}$`],
            answerIndex: 1,
            explanation: r`$\frac{3}{4} \cdot \frac{2}{3} = \frac{6}{12} = \frac{1}{2}$ — rasmdagi $12$ katakdan $6$ tasi. ($\frac{9}{8}$ — $\frac{3}{4}$ ni $\frac{2}{3}$ ga bo'lish natijasi; u $1$ dan katta, pirogdan ko'p bo'lib qoladi.)`,
          },
        },
        {
          say: r`To'rtinchisi — qismning qismi. Sinfda o'ttiz o'quvchi, beshdan ikki qismi qizlar: o'ttizni beshga bo'lamiz — olti, ikkiga ko'paytiramiz — o'n ikki qiz. Qizlarning to'rtdan uch qismi sportda: o'n ikkini to'rtga bo'lamiz — uch, uchga ko'paytiramiz — to'qqiz. Birdaniga ham bo'ladi: beshdan ikki karra to'rtdan uch — o'ndan uch, o'ttizning o'ndan uchi — to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Qizlar: $30 \cdot \frac{2}{5} = 12$`, color: BLUE },
            { type: 'write', text: r`Sportda: $12 \cdot \frac{3}{4} = 9$` },
            {
              type: 'formula',
              latex: r`30 \cdot \frac{2}{5} \cdot \frac{3}{4} = 30 \cdot \frac{3}{10} = 9`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Kitob ikki yuz qirq bet. Birinchi kuni Nodira kitobning to'rtdan birini o'qidi, ikkinchi kuni esa qolgan qismining uchdan ikkisini. Diqqat: «qolganining» degan so'zga e'tibor bering! Necha bet o'qilmay qoldi?`,
          board: [
            {
              type: 'write',
              text: r`5) $240$ bet: 1-kun $\frac{1}{4}$, 2-kun qolganining $\frac{2}{3}$`,
              color: BLUE,
            },
            { type: 'write', text: r`1-kun: $240 \cdot \frac{1}{4} = 60$; qoldi $180$` },
          ],
          check: {
            question: r`Necha bet o'qilmay qoldi?`,
            choices: ['$60$', '$20$', '$120$', '$80$'],
            answerIndex: 0,
            explanation: r`2-kun: $180 \cdot \frac{2}{3} = 120$ bet, qoldi $180 - 120 = 60$ bet. ($20$ chiqqan bo'lsa, $\frac{2}{3}$ qism butun kitobdan olingan: $240 - 60 - 160 = 20$ — bu xato.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Qo'shishdagi kabi maxrajni saqlab qolish: «$\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{5}$» \emph{noto'g'ri}. Maxrajlar ham ko'paytiriladi: $\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{25}$. Tekshiruv: $1$ dan kichik ikki kasr ko'paytmasi $1$ dan kichik bo'ladi, $\frac{6}{5}$ esa $1$ dan katta.
\end{remark}
\begin{remark}[2-xato]
Natural sonni ham suratga, ham maxrajga ko'paytirish: «$3 \cdot \frac{2}{7} = \frac{6}{21}$» \emph{noto'g'ri} — bu shunchaki $\frac{2}{7}$ ning o'zi. $3 = \frac{3}{1}$, shuning uchun $3 \cdot \frac{2}{7} = \frac{6}{7}$.
\end{remark}
\begin{remark}[3-xato]
Aralash sonlarni qismlab ko'paytirish: «$2\frac{1}{2} \cdot 2\frac{1}{3} = 4\frac{1}{6}$» \emph{noto'g'ri}. To'g'risi: $\frac{5}{2} \cdot \frac{7}{3} = \frac{35}{6} = 5\frac{5}{6}$. (Butun va kasr qismlarini alohida ko'paytirsak, «aralash» ko'paytmalar yo'qoladi.)
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — qo'shishdagi odat bo'yicha maxrajni saqlab qolish. Beshdan ikki karra beshdan uch — beshdan olti emas, yigirma beshdan olti! Oddiy tekshiruv: birdan kichik ikki kasrni ko'paytirsak, natija ham birdan kichik bo'ladi. Beshdan olti esa birdan katta — demak, xato.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{5}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{2}{5} \cdot \frac{3}{5} = \frac{6}{25}$ ✓`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — natural sonni ham suratga, ham maxrajga ko'paytirish. Uch karra yettidan ikki — yigirma birdan olti emas, chunki yigirma birdan olti yettidan ikkining o'zi, hech narsa o'zgarmadi. Uch — birdan uch. Uchinchi xato — aralash sonlarda butunni butunga, kasrni kasrga ko'paytirish. Ikki butun ikkidan bir karra ikki butun uchdan bir — to'rt butun oltidan bir emas, besh butun oltidan besh.`,
          board: [
            {
              type: 'write',
              text: r`$3 \cdot \frac{2}{7} = \frac{6}{21}$ ✗ $\quad$ $3 \cdot \frac{2}{7} = \frac{6}{7}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$2\frac{1}{2} \cdot 2\frac{1}{3} = 4\frac{1}{6}$ ✗`,
              color: RED,
            },
            {
              type: 'formula',
              latex: r`2\frac{1}{2} \cdot 2\frac{1}{3} = \frac{5}{2} \cdot \frac{7}{3} = \frac{35}{6} = 5\frac{5}{6}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Bir butun ikkidan birni o'ziga ko'paytiring. Aralash sonni avval noto'g'ri kasrga aylantirishni unutmang!`,
          board: [{ type: 'formula', latex: r`1\frac{1}{2} \cdot 1\frac{1}{2} = \ ?` }],
          check: {
            question: r`$1\frac{1}{2} \cdot 1\frac{1}{2}$ nechaga teng?`,
            choices: [r`$1\frac{1}{4}$`, '$3$', r`$2\frac{1}{4}$`, r`$1\frac{1}{2}$`],
            answerIndex: 2,
            explanation: r`$\frac{3}{2} \cdot \frac{3}{2} = \frac{9}{4} = 2\frac{1}{4}$. ($1\frac{1}{4}$ — qismlab ko'paytirish xatosi: $1 \cdot 1 + \frac{1}{2} \cdot \frac{1}{2}$; $3$ — qo'shish.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}$: suratlar — suratga, maxrajlar — maxrajga.
\item Ko'paytirishdan oldin istalgan surat va istalgan maxrajni qisqartiramiz.
\item Aralash sonlar avval noto'g'ri kasrga aylantiriladi.
\item $N$ ning $\frac{a}{b}$ qismi $= N \cdot \frac{a}{b} = N : b \cdot a$.
\item $1$ dan kichik kasrga ko'paytirsak, son kichrayadi.
\end{itemize}
\textbf{Keyingi mavzular:} kasrlarni bo'lish (teskari kasrga ko'paytirish), sonni uning qismiga ko'ra topish, foizlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kasrlarni ko'paytirishda suratni suratga, maxrajni maxrajga ko'paytiramiz — umumiy maxraj kerak emas. Ko'paytirishdan oldin qisqartirsak, hisob osonlashadi. Aralash sonni avval noto'g'ri kasrga aylantiramiz. Sonning qismini topish — sonni shu kasrga ko'paytirish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$N$ ning $\frac{a}{b}$ qismi $= N \cdot \frac{a}{b}$` },
            { type: 'write', text: 'Aralash son → noto‘g‘ri kasr; avval qisqartir' },
          ],
        },
        {
          say: r`Keyingi darsda kasrlarni bo'lishni o'rganamiz: u ham ko'paytirishga keltiriladi — teskari kasrga ko'paytiramiz. Foizlar ham aynan sonning qismi: yuzdan bir qism. Shuning uchun bugungi qoida ko'p joyda kerak bo'ladi. Omad!`,
          board: [
            {
              type: 'write',
              text: r`Keyin: bo'lish — $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$`,
            },
            { type: 'write', text: r`Foiz — sonning $\frac{1}{100}$ qismi`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
