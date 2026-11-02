import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 5-sinf. O'nli kasrlar, ular ustida amallar va foiz — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s4',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "O'nli kasrlar va foiz",
    objectives: [
      "Maxraji 10, 100, 1000 bo'lgan kasrni o'nli kasr ko'rinishida yoza oladi va xonalarini o'qiy oladi",
      "O'nli kasrlarni taqqoslay va yaxlitlay oladi",
      "O'nli kasrlarni qo'shish, ayirish, ko'paytirish va bo'lishni bajara oladi",
      'Foiz — yuzdan bir ekanini tushunadi va sonning foizini topa oladi',
      "Chegirma va narx o'zgarishi masalalarini o'nli kasrlar yordamida yecha oladi",
    ],
    prerequisites: [
      'Oddiy kasr: surat va maxraj',
      'Kasrni qisqartirish va yangi maxrajga keltirish',
      "Natural sonlarni ustun usulida qo'shish, ko'paytirish va bo'lish",
      'Uzunlik birliklari: m, dm, sm',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: maxraji 10, 100 bo‘lgan kasrlar',
        goal: 'Kasr, surat, maxraj va kasrni yangi maxrajga keltirishni yangilash',
        keyPoints: [
          "Kasr — butunning teng bo'laklaridan nechtasi olingani",
          "Kasrni maxraji 10 yoki 100 bo'lgan kasrga keltirish mumkin",
          '1/2 = 5/10 = 50/100',
        ],
        exampleIdeas: ['3/10', '1/2 = 5/10', '4/5 = 8/10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Kundalik hayotdagi o'nli kasr va foizlarni ko'rsatish",
        keyPoints: [
          "Bo'y 1,45 m, non 0,5 kg — o'nli kasrlar hamma joyda",
          "Do'konda «20% chegirma» — qancha tejaymiz?",
        ],
        exampleIdeas: ['1,45 m', "50 000 so'm, 20% chegirma"],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Metr ichida o‘ndan birlar',
        goal: "Metrni 10 va 100 bo'lakka bo'lib, o'nli kasr xonalarini o'quvchi o'zi payqashi",
        keyPoints: [
          '1 dm = 1/10 m = 0,1 m',
          '1 sm = 1/100 m = 0,01 m',
          '3 m 25 sm = 3,25 m: verguldan keyin o‘ndan birlar, yuzdan birlar',
        ],
        exampleIdeas: ['0,3 m', '3,25 m', '1 m 7 sm = 1,07 m'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "O'nli kasr: yozish, taqqoslash, yaxlitlash",
        goal: "O'nli kasr ta'rifi, xona birliklari, oxiriga nol yozish, taqqoslash va yaxlitlash qoidalari",
        keyPoints: [
          'Verguldan keyin nechta raqam bo‘lsa, maxrajda shuncha nol',
          "Oxiriga nol yozish qiymatni o'zgartirmaydi: 0,5 = 0,50",
          'Taqqoslash: avval butun qism, keyin xonama-xona',
          "Yaxlitlash: keyingi raqam 5 yoki undan katta bo'lsa, oshiramiz",
        ],
        exampleIdeas: ['23/100 = 0,23', '3 5/1000 = 3,005', '0,7 > 0,65', '2,347 ≈ 2,35'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "O'nli kasrlar ustida amallar",
        goal: "To'rt amalning bajarilish tartibi",
        keyPoints: [
          "Qo'shish/ayirish: vergul vergul ostida, xonalarni nol bilan tenglashtiramiz",
          "Ko'paytirish: vergulsiz ko'paytirib, raqamlar sonini sanaymiz",
          "Bo'lish: bo'luvchi natural son bo'lguncha vergullarni suramiz",
          "10, 100 ga ko'paytirish — vergulni o'ngga surish",
        ],
        exampleIdeas: ['4,7 + 2,35 = 7,05', '2,5 · 1,4 = 3,5', '7,2 : 0,9 = 8', '3,14 · 100 = 314'],
      },
      {
        id: 'percent',
        kind: 'define',
        title: 'Foiz — yuzdan bir',
        goal: 'Foizni yuzdan bir sifatida tushunish va sonning foizini topish',
        keyPoints: [
          '1% = 1/100 = 0,01',
          '50% = 1/2, 25% = 1/4, 10% = 1/10',
          'Sonning p% ini topish: sonni p/100 ga ko‘paytirish',
          "p% ga oshirish — (1 + p/100) ga ko'paytirish",
        ],
        exampleIdeas: ['25% = 0,25', '60 ning 25% i = 15', '200 ning 15% i = 30'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: qo'shish/ayirish → ko'paytirish → bo'lish → chegirma → ketma-ket o'zgarish",
        keyPoints: [
          'Xarid summasi va qaytim',
          "Ko'paytirish va bo'lish",
          'Chegirma masalasi',
          'Narx avval oshib, keyin kamaysa',
        ],
        exampleIdeas: [
          '4,7 + 2,35 = 7,05; 10 − 7,05 = 2,95',
          '2,5 · 1,4 = 3,5',
          '7,2 : 0,9 = 8',
          "80 000 so'm, 15% chegirma → 68 000 so'm",
          "40 000 so'm, +10%, keyin −10% → 39 600 so'm",
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '0,2 · 0,3 = 0,6 deb yozish',
          "0,7 < 0,65 deb o'ylash",
          "Qo'shishda sonlarni o'ng chetidan tekislash",
          '5% ni 0,5 deb yozish',
        ],
        exampleIdeas: ['0,2 · 0,3 = 0,06', '0,70 > 0,65', '3,5 + 1,25 = 4,75', '5% = 0,05'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy qoidalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "O'nli kasrda verguldan keyingi xonalar o'ndan birlar, yuzdan birlar, mingdan birlarni bildiradi, oxiridagi nollar esa qiymatni o'zgartirmaydi.",
          "Qo'shish va ayirishda vergul vergul ostida yoziladi, ko'paytirishda verguldan keyingi raqamlar sanaladi, bo'lishda esa bo'luvchi natural son bo'lguncha vergul suriladi.",
          "Foiz — sonning yuzdan bir qismi: sonning p foizini topish uchun uni p/100 ga ko'paytiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Kasr} butunning teng bo'laklaridan nechtasi olinganini ko'rsatadi: $\frac{3}{10}$ — butun $10$ ta teng bo'lakka bo'lingan va $3$ tasi olingan.
\begin{rule}
Kasrning surat va maxrajini bir xil natural songa ko'paytirsak, kasr o'zgarmaydi:
\[ \frac{1}{2} = \frac{5}{10} = \frac{50}{100}, \qquad \frac{4}{5} = \frac{8}{10}. \]
\end{rule}
Bugun aynan maxraji $10, 100, 1000, \dots$ bo'lgan kasrlar bilan ishlaymiz — ularni juda qulay, qisqa yozish usuli bor.`,
      steps: [
        {
          say: r`Salom! Bugun juda kerakli mavzu — o'nli kasrlar va foizlarni o'rganamiz. Avval eslaylik: o'ndan uch degani nima? Butunni o'nta teng bo'lakka bo'ldik va uchtasini oldik. Qarang, doskadagi tasmada uchta bo'lak qizil bilan belgilangan.`,
          board: [
            { type: 'write', text: r`$\frac{3}{10}$: 10 ta teng bo'lakdan 3 tasi`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [5, -1],
                [-5, -1],
              ],
            },
            { type: 'line', from: [-4, -3], to: [-4, -1] },
            { type: 'line', from: [-3, -3], to: [-3, -1] },
            { type: 'line', from: [-2, -3], to: [-2, -1] },
            { type: 'line', from: [-1, -3], to: [-1, -1] },
            { type: 'line', from: [0, -3], to: [0, -1] },
            { type: 'line', from: [1, -3], to: [1, -1] },
            { type: 'line', from: [2, -3], to: [2, -1] },
            { type: 'line', from: [3, -3], to: [3, -1] },
            { type: 'line', from: [4, -3], to: [4, -1] },
            { type: 'line', from: [-5, -3], to: [-2, -3], color: RED },
          ],
        },
        {
          say: r`Yana bir narsani eslaymiz: surat va maxrajni bir xil songa ko'paytirsak, kasr o'zgarmaydi. Masalan, ikkidan bir — bu o'ndan besh, yuzdan ellik. Qani, sinab ko'ring: beshdan to'rtni maxraji o'n bo'lgan kasrga keltiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yangi maxrajga keltirish', color: BLUE },
            { type: 'formula', latex: r`\frac{1}{2} = \frac{5}{10} = \frac{50}{100}` },
            { type: 'write', text: r`$\frac{4}{5} = \frac{?}{10}$`, color: RED },
          ],
          check: {
            question: r`$\frac{4}{5}$ ni maxraji $10$ bo'lgan kasr ko'rinishida yozing.`,
            choices: [r`$\frac{8}{10}$`, r`$\frac{4}{10}$`, r`$\frac{5}{10}$`, r`$\frac{9}{10}$`],
            answerIndex: 0,
            explanation: r`Surat va maxrajni $2$ ga ko'paytiramiz: $\frac{4\cdot 2}{5\cdot 2} = \frac{8}{10}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Atrofimizga qarang: bo'yingiz $1{,}45$ m, bir bo'lak non $0{,}5$ kg, benzin narxi litrlab, tezlik $0{,}8$ m/s... Bular — \textbf{o'nli kasrlar}.
\begin{example}[chegirma]
Ko'ylak $50\,000$ so'm turadi. Do'konda yozuv: «$20\%$ chegirma». Ko'ylak endi qancha turadi?
\end{example}
Bu savolga javob berish uchun o'nli kasrlar va \textbf{foiz} nima ekanini bilishimiz kerak.`,
      steps: [
        {
          say: r`Endi atrofimizga qaraylik. Shifokor bo'yingizni o'lchab, bir butun yuzdan qirq besh metr deydi. Do'konda yarim kilogramm non olamiz va tarozida nol butun beshdan deb yoziladi. Bu vergulli sonlar — o'nli kasrlar, ular hamma joyda!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Hayotdagi vergulli sonlar', color: BLUE },
            { type: 'write', text: r`Bo'y: $1{,}45$ m` },
            { type: 'write', text: r`Non: $0{,}5$ kg` },
            { type: 'write', text: r`Benzin: $10{,}5$ litr` },
          ],
        },
        {
          say: r`Endi bir savol. Ko'ylak ellik ming so'm turadi, do'konda esa yigirma foiz chegirma deb yozilgan. Siz qancha pul to'laysiz? O'ylab ko'ring — darsning oxirida bunday masalalarni bemalol yechasiz.`,
          board: [
            { type: 'write', text: r`Ko'ylak: $50\,000$ so'm` },
            { type: 'write', text: r`Chegirma: $20\%$. Narx qancha?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Bir metrli chizg'ichni $10$ ta teng bo'lakka bo'lsak, har bir bo'lak $1$ dm bo'ladi:
\[ 1\ \text{dm} = \frac{1}{10}\ \text{m} = 0{,}1\ \text{m}. \]
Har bir detsimetrni yana $10$ ga bo'lsak, metr $100$ ta santimetrga bo'linadi:
\[ 1\ \text{sm} = \frac{1}{100}\ \text{m} = 0{,}01\ \text{m}. \]
Demak, $3$ m $25$ sm $= 3 + \frac{2}{10} + \frac{5}{100} = 3\frac{25}{100}$ m $= 3{,}25$ m. Verguldan keyingi birinchi raqam — \textbf{o'ndan birlar}, ikkinchisi — \textbf{yuzdan birlar}.`,
      steps: [
        {
          say: r`Keling, o'nli kasrni o'zimiz kashf qilamiz. Doskada bir metr uzunlikdagi tasma, men uni o'nta teng bo'lakka bo'ldim — har bir bo'lak bir detsimetr. Bir bo'lak metrning o'ndan biri, qisqacha nol butun o'ndan bir deb yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1 m = 10 dm`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -1],
                [5, -1],
                [5, 1],
                [-5, 1],
              ],
            },
            { type: 'line', from: [-4, -1], to: [-4, 1] },
            { type: 'line', from: [-3, -1], to: [-3, 1] },
            { type: 'line', from: [-2, -1], to: [-2, 1] },
            { type: 'line', from: [-1, -1], to: [-1, 1] },
            { type: 'line', from: [0, -1], to: [0, 1] },
            { type: 'line', from: [1, -1], to: [1, 1] },
            { type: 'line', from: [2, -1], to: [2, 1] },
            { type: 'line', from: [3, -1], to: [3, 1] },
            { type: 'line', from: [4, -1], to: [4, 1] },
            { type: 'line', from: [-5, -1], to: [-4, -1], color: RED },
            { type: 'write', text: r`$1$ dm $= \frac{1}{10}$ m $= 0{,}1$ m`, color: GREEN },
          ],
        },
        {
          say: r`Endi har bir detsimetrni yana o'nta bo'lakka bo'lamiz — santimetr hosil bo'ladi. Bir metrda yuzta santimetr bor, demak bir santimetr — metrning yuzdan biri, ya'ni nol butun yuzdan bir. Qarang: verguldan keyin endi ikkita raqam.`,
          board: [
            { type: 'write', text: r`$1$ sm $= \frac{1}{100}$ m $= 0{,}01$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$3$ m $25$ sm $= 3 + \frac{2}{10} + \frac{5}{100}$` },
            { type: 'write', text: r`$= 3\frac{25}{100}$ m $= 3{,}25$ m`, color: GREEN },
          ],
        },
        {
          say: r`Qoidani payqadingizmi? Verguldan keyingi birinchi raqam o'ndan birlarni, ikkinchisi yuzdan birlarni bildiradi. Endi siz ayting: bir metr yetti santimetr necha metr bo'ladi? Ehtiyot bo'ling, yetti santimetr — bu yuzdan yetti!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xonalar', color: BLUE },
            { type: 'write', text: r`$3{,}25$: $3$ — butun, $2$ — o'ndan bir, $5$ — yuzdan bir` },
            { type: 'write', text: r`$1$ m $7$ sm $= \ ?$ m`, color: RED },
          ],
          check: {
            question: r`$1$ m $7$ sm ni metrlarda yozing.`,
            choices: [r`$1{,}07$ m`, r`$1{,}7$ m`, r`$1{,}007$ m`, r`$17$ m`],
            answerIndex: 0,
            explanation: r`$7$ sm $= \frac{7}{100}$ m — yuzdan birlar xonasi, o'ndan birlar xonasida $0$: $1{,}07$ m.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Maxraji $10, 100, 1000, \dots$ bo'lgan kasrni vergul yordamida yozish \textbf{o'nli kasr} deyiladi. Vergulgacha — butun qism, verguldan keyin — kasr qism.
\end{definition}
\[ \frac{7}{10} = 0{,}7, \qquad \frac{23}{100} = 0{,}23, \qquad 3\frac{5}{1000} = 3{,}005. \]
\begin{rule}
Verguldan keyin nechta raqam bo'lsa, maxrajda shuncha nol bo'ladi. Raqam yetmasa, vergul ortidan nollar yoziladi: $\frac{5}{1000} = 0{,}005$.
\end{rule}
\begin{property}
O'nli kasr oxiriga nol yozish yoki oxiridagi nolni o'chirish uning qiymatini o'zgartirmaydi: $0{,}5 = 0{,}50 = 0{,}500$.
\end{property}
\begin{rule}[taqqoslash]
Avval butun qismlar solishtiriladi; ular teng bo'lsa, raqamlar sonini nol yozib tenglashtiramiz va xonama-xona solishtiramiz: $0{,}7 = 0{,}70 > 0{,}65$.
\end{rule}
\begin{rule}[yaxlitlash]
Qoldiriladigan xonadan keyingi raqam $5$ yoki undan katta bo'lsa, oxirgi qoldirilgan raqam $1$ ga oshiriladi, aks holda o'zgarmaydi: $2{,}347 \approx 2{,}35$, $\ 4{,}82 \approx 4{,}8$.
\end{rule}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Maxraji o'n, yuz, mingta bo'lgan kasrni vergul bilan yozsak, o'nli kasr hosil bo'ladi. Asosiy qoida: verguldan keyin nechta raqam bo'lsa, maxrajda shuncha nol. Uch butun mingdan beshda maxrajda uchta nol, demak verguldan keyin uchta raqam: uch butun mingdan besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'nli kasr", color: BLUE },
            { type: 'formula', latex: r`\frac{7}{10} = 0{,}7 \qquad \frac{23}{100} = 0{,}23` },
            { type: 'formula', latex: r`3\frac{5}{1000} = 3{,}005` },
            {
              type: 'write',
              text: 'Verguldan keyin nechta raqam — maxrajda shuncha nol',
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Muhim xossa: o'nli kasr oxiriga nol yozsak, qiymati o'zgarmaydi. Nol butun beshdan — bu ellik yuzdan, ya'ni xuddi o'sha yarim. Bu xossa taqqoslashda juda yordam beradi: raqamlar sonini tenglashtirib, oddiy sonlar kabi solishtiramiz.`,
          board: [
            { type: 'write', text: r`$0{,}5 = 0{,}50 = 0{,}500$`, color: GREEN },
            { type: 'write', text: 'Taqqoslash: avval butun qism, keyin xonalar', color: BLUE },
            { type: 'write', text: r`$0{,}7 \ \text{va}\ 0{,}65$: $\ 0{,}70 > 0{,}65$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi yaxlitlash. Ikki butun mingdan uch yuz qirq yettini yuzdan birlargacha yaxlitlaymiz: keyingi raqam yetti, u beshdan katta, shuning uchun to'rtni beshga oshiramiz. Qani, sizga savol: qaysi taqqoslash to'g'ri?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yaxlitlash', color: BLUE },
            { type: 'write', text: r`$2{,}34\underline{7} \approx 2{,}35$ ($7 \ge 5$, oshiramiz)` },
            { type: 'write', text: r`$4{,}8\underline{2} \approx 4{,}8$ ($2 < 5$, o'zgarmaydi)` },
            { type: 'write', text: r`$0{,}8 \ ? \ 0{,}79$`, color: RED },
          ],
          check: {
            question: r`Qaysi yozuv to'g'ri?`,
            choices: [r`$0{,}8 > 0{,}79$`, r`$0{,}8 < 0{,}79$`, r`$0{,}8 = 0{,}79$`],
            answerIndex: 0,
            explanation: r`Nol yozib tenglashtiramiz: $0{,}80$ va $0{,}79$. O'ndan birlarda $8 > 7$, demak $0{,}8 > 0{,}79$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[qo'shish va ayirish]
Sonlarni \textbf{vergul vergul ostida} turadigan qilib yozamiz, raqamlar sonini nol bilan tenglashtiramiz, natural sonlar kabi hisoblaymiz va javobda vergulni o'sha ustunga qo'yamiz:
\[ 4{,}7 + 2{,}35 = 4{,}70 + 2{,}35 = 7{,}05. \]
\end{rule}
\begin{rule}[ko'paytirish]
Vergullarga e'tibor bermay ko'paytiramiz, so'ng ko'paytuvchilarda verguldan keyin jami nechta raqam bo'lsa, javobda o'ngdan shuncha raqamni vergul bilan ajratamiz:
\[ 2{,}5\cdot 1{,}4:\quad 25\cdot 14 = 350 \ \Rightarrow\ 3{,}50 = 3{,}5. \]
\end{rule}
\begin{rule}[bo'lish]
Bo'luvchi natural son bo'lguncha bo'linuvchi va bo'luvchidagi vergulni o'ngga bir xil xonaga suramiz:
\[ 7{,}2 : 0{,}9 = 72 : 9 = 8. \]
\end{rule}
\begin{remark}
$10, 100, 1000$ ga ko'paytirishda vergul o'ngga $1, 2, 3$ xona, bo'lishda chapga suriladi: $3{,}14\cdot 100 = 314$, $\ 5{,}6 : 10 = 0{,}56$.
\end{remark}`,
      steps: [
        {
          say: r`Endi amallar. Qo'shishda eng muhim qoida: vergul vergul ostida turishi kerak! To'rt butun o'ndan yettiga ikki butun yuzdan o'ttiz beshni qo'shamiz. Yettining oldiga nol yozamiz, keyin oddiy sonlardek qo'shamiz: yetti butun yuzdan besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish: vergul vergul ostida", color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{r} 4{,}70 \\ +\,2{,}35 \\ \hline 7{,}05 \end{array}`,
            },
            { type: 'write', text: r`$4{,}7 + 2{,}35 = 7{,}05$`, color: GREEN },
          ],
        },
        {
          say: r`Ko'paytirishda esa vergulni avval unutamiz. Yigirma beshni o'n to'rtga ko'paytiramiz — uch yuz ellik. Endi sanaymiz: ikki butun o'ndan beshda bitta, bir butun o'ndan to'rtda bitta, jami ikkita raqam. O'ngdan ikkita raqamni ajratamiz: uch butun o'ndan besh.`,
          board: [
            { type: 'write', text: r`$2{,}5\cdot 1{,}4$`, color: BLUE },
            { type: 'write', text: r`$25\cdot 14 = 350$` },
            { type: 'write', text: r`$1 + 1 = 2$ ta raqam: $3{,}50 = 3{,}5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Bo'lishda bo'luvchini natural songa aylantiramiz: ikkala sonda vergulni bir xonaga o'ngga suramiz. Yetti butun o'ndan ikkini nol butun o'ndan to'qqizga bo'lish — bu yetmish ikkini to'qqizga bo'lish, ya'ni sakkiz. Endi o'zingiz: nol butun o'ndan ikkini nol butun o'ndan uchga ko'paytiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$7{,}2 : 0{,}9 = 72 : 9 = 8$`, color: GREEN },
            { type: 'write', text: r`$3{,}14\cdot 100 = 314$, $\ 5{,}6 : 10 = 0{,}56$` },
            { type: 'write', text: r`$0{,}2\cdot 0{,}3 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$0{,}2\cdot 0{,}3$ nimaga teng?`,
            choices: [r`$0{,}06$`, r`$0{,}6$`, r`$6$`, r`$0{,}006$`],
            answerIndex: 0,
            explanation: r`$2\cdot 3 = 6$, ko'paytuvchilarda verguldan keyin jami $2$ ta raqam: $0{,}06$.`,
          },
        },
      ],
    },
    /* 6. percent */
    {
      materialLatex: r`\begin{definition}
Sonning yuzdan bir qismi \textbf{foiz} deyiladi va $\%$ belgisi bilan yoziladi:
\[ 1\% = \frac{1}{100} = 0{,}01, \qquad p\% = \frac{p}{100}. \]
\end{definition}
Ko'p uchraydigan foizlar: $50\% = \frac{1}{2}$, $\ 25\% = \frac{1}{4}$, $\ 10\% = \frac{1}{10}$, $\ 100\%$ — butun son.
\begin{rule}
Sonning $p\%$ ini topish uchun uni $\frac{p}{100}$ ga (o'nli kasrga) ko'paytiramiz: $60$ ning $25\%$ i $= 60\cdot 0{,}25 = 15$.
\end{rule}
\begin{rule}[o'zgarish]
Narx $p\%$ ga oshsa, yangi narx $= $ eski narx $\cdot \left(1 + \frac{p}{100}\right)$; $p\%$ ga kamaysa, $\cdot \left(1 - \frac{p}{100}\right)$.
\end{rule}`,
      steps: [
        {
          say: r`Endi foiz. Foiz — bu yuzdan bir degani. Doskadagi kvadratni yuzta katakchaga bo'ldim; bitta katakcha — bir foiz. Qizil ramka ichida yigirma beshta katakcha — bu yigirma besh foiz, ya'ni kvadratning to'rtdan biri.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1\% = \frac{1}{100} = 0{,}01$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -6],
                [4, -6],
                [4, 2],
                [-4, 2],
              ],
            },
            { type: 'line', from: [-3.2, -6], to: [-3.2, 2] },
            { type: 'line', from: [-2.4, -6], to: [-2.4, 2] },
            { type: 'line', from: [-1.6, -6], to: [-1.6, 2] },
            { type: 'line', from: [-0.8, -6], to: [-0.8, 2] },
            { type: 'line', from: [0, -6], to: [0, 2] },
            { type: 'line', from: [0.8, -6], to: [0.8, 2] },
            { type: 'line', from: [1.6, -6], to: [1.6, 2] },
            { type: 'line', from: [2.4, -6], to: [2.4, 2] },
            { type: 'line', from: [3.2, -6], to: [3.2, 2] },
            { type: 'line', from: [-4, -5.2], to: [4, -5.2] },
            { type: 'line', from: [-4, -4.4], to: [4, -4.4] },
            { type: 'line', from: [-4, -3.6], to: [4, -3.6] },
            { type: 'line', from: [-4, -2.8], to: [4, -2.8] },
            { type: 'line', from: [-4, -2], to: [4, -2] },
            { type: 'line', from: [-4, -1.2], to: [4, -1.2] },
            { type: 'line', from: [-4, -0.4], to: [4, -0.4] },
            { type: 'line', from: [-4, 0.4], to: [4, 0.4] },
            { type: 'line', from: [-4, 1.2], to: [4, 1.2] },
            { type: 'line', from: [-4, -2], to: [0, -2], color: RED },
            { type: 'line', from: [0, -2], to: [0, 2], color: RED },
            { type: 'line', from: [0, 2], to: [-4, 2], color: RED },
            { type: 'line', from: [-4, 2], to: [-4, -2], color: RED },
            {
              type: 'write',
              text: r`$25\% = \frac{25}{100} = \frac{1}{4} = 0{,}25$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Demak, sonning foizini topish uchun uni o'nli kasrga ko'paytiramiz. Oltmishning yigirma besh foizi — oltmishni nol butun yuzdan yigirma beshga ko'paytiramiz, o'n besh chiqadi. Tekshiring: oltmishning to'rtdan biri ham o'n besh!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Sonning $p\%$ i $= $ son $\cdot \frac{p}{100}$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$60$ ning $25\%$ i: $60\cdot 0{,}25 = 15$` },
            { type: 'write', text: r`$50\% = \frac{1}{2}$, $\ 10\% = \frac{1}{10}$` },
          ],
        },
        {
          say: r`Endi chegirma masalasiga qaytamiz. Ellik ming so'mning yigirma foizi — o'n ming so'm, demak ko'ylak qirq ming so'm turadi. Qisqa yo'li ham bor: narx yigirma foizga kamaysa, sakson foizi qoladi. Endi siz hisoblang!`,
          board: [
            { type: 'write', text: r`$50\,000\cdot 0{,}2 = 10\,000$ so'm chegirma` },
            { type: 'write', text: r`$50\,000 - 10\,000 = 40\,000$ so'm`, color: GREEN },
            { type: 'write', text: r`Qisqasi: $50\,000\cdot 0{,}8 = 40\,000$`, color: GREEN },
            { type: 'write', text: r`$200$ ning $15\%$ i $= \ ?$`, color: RED },
          ],
          check: {
            question: r`$200$ ning $15\%$ ini toping.`,
            choices: ['$30$', '$15$', '$3$', '$300$'],
            answerIndex: 0,
            explanation: r`$15\% = 0{,}15$; $\ 200\cdot 0{,}15 = 30$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[xarid]
Daftar $4{,}7$ ming so'm, ruchka $2{,}35$ ming so'm. Sotuvchiga $10$ ming so'm berdik. Qancha qaytim olamiz?
\end{example}
\begin{solution}
$4{,}70 + 2{,}35 = 7{,}05$ ming so'm; $\ 10{,}00 - 7{,}05 = 2{,}95$ ming so'm qaytim.
\end{solution}
\begin{example}
Uzunligi $2{,}5$ m, eni $1{,}4$ m bo'lgan gilam yuzi qancha? $7{,}2$ kg olma $0{,}9$ kg li paketlarga solindi. Nechta paket?
\end{example}
\begin{solution}
$2{,}5\cdot 1{,}4 = 3{,}5$ m$^2$. $\ 7{,}2 : 0{,}9 = 72 : 9 = 8$ ta paket.
\end{solution}
\begin{example}[chegirma]
Krossovka $80\,000$ so'm. Chegirma $15\%$. Yangi narxni toping.
\end{example}
\begin{solution}
Chegirma: $80\,000\cdot 0{,}15 = 12\,000$ so'm. Yangi narx: $80\,000 - 12\,000 = 68\,000$ so'm.
\end{solution}
\begin{example}[imtihon darajasi]
Kitob $40\,000$ so'm edi. Avval narx $10\%$ ga oshdi, keyin $10\%$ ga kamaydi. Kitob endi qancha turadi?
\end{example}
\begin{solution}
Oshgandan keyin: $40\,000\cdot 1{,}1 = 44\,000$. Kamaygandan keyin: $44\,000\cdot 0{,}9 = 39\,600$ so'm. Narx avvalgisiga qaytmadi, chunki ikkinchi $10\%$ kattaroq sondan olindi.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi — osondan qiyinga. Birinchisi: daftar to'rt butun o'ndan yetti ming, ruchka ikki butun yuzdan o'ttiz besh ming so'm. Vergul ostida vergul qo'shamiz — yetti butun yuzdan besh. O'n mingdan ayirsak, qaytim ikki butun yuzdan to'qson besh ming so'm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Xarid va qaytim', color: BLUE },
            { type: 'write', text: r`$4{,}70 + 2{,}35 = 7{,}05$ ming so'm` },
            { type: 'write', text: r`$10{,}00 - 7{,}05 = 2{,}95$ ming so'm`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi va uchinchi misol. Gilam yuzi — uzunlikni enga ko'paytiramiz: uch butun o'ndan besh kvadrat metr. Olmani paketlarga bo'lamiz: vergulni suramiz, yetmish ikkini to'qqizga bo'lsak, sakkizta paket.`,
          board: [
            { type: 'write', text: r`2) $2{,}5\cdot 1{,}4 = 3{,}5$ m$^2$`, color: GREEN },
            { type: 'write', text: r`3) $7{,}2 : 0{,}9 = 72 : 9 = 8$ ta paket`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — chegirma. Krossovka sakson ming so'm, chegirma o'n besh foiz. Avval chegirmani topamiz: o'n ikki ming so'm. Keyin narxdan ayiramiz — oltmish sakkiz ming so'm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $80\,000$ so'm, chegirma $15\%$`, color: BLUE },
            { type: 'write', text: r`$80\,000\cdot 0{,}15 = 12\,000$ so'm` },
            { type: 'write', text: r`$80\,000 - 12\,000 = 68\,000$ so'm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi imtihon darajasidagi savol. Kitob qirq ming so'm edi, narx avval o'n foizga oshdi, keyin o'n foizga kamaydi. Ko'pchilik narx qaytadi deb o'ylaydi. Qarang: oshgandan keyin qirq to'rt ming, kamaygandan keyin esa o'ttiz to'qqiz ming olti yuz so'm!`,
          board: [
            { type: 'write', text: r`5) $40\,000$; $+10\%$, keyin $-10\%$`, color: BLUE },
            { type: 'write', text: r`$40\,000\cdot 1{,}1 = 44\,000$` },
            { type: 'write', text: r`$44\,000\cdot 0{,}9 = 39\,600$ so'm`, color: GREEN },
            { type: 'write', text: 'Ikkinchi 10% kattaroq sondan olinadi!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Sizning navbatingiz. Bir butun o'ndan ikkini nol butun yuzdan to'rtga bo'ling. Maslahat: bo'luvchi natural son bo'lishi uchun vergulni nechta xonaga surish kerak?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1{,}2 : 0{,}04 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$1{,}2 : 0{,}04$ nimaga teng?`,
            choices: ['$30$', '$3$', r`$0{,}3$`, '$300$'],
            answerIndex: 0,
            explanation: r`Vergulni $2$ xona o'ngga suramiz: $1{,}2 : 0{,}04 = 120 : 4 = 30$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$0{,}2\cdot 0{,}3 = 0{,}6$ \emph{noto'g'ri}. Ko'paytuvchilarda verguldan keyin jami $2$ ta raqam bor: $0{,}2\cdot 0{,}3 = 0{,}06$. Tekshirish: $\frac{2}{10}\cdot\frac{3}{10} = \frac{6}{100}$.
\end{remark}
\begin{remark}[2-xato]
$0{,}7 < 0{,}65$, «chunki $7 < 65$» — \emph{noto'g'ri}. Raqamlar sonini tenglashtiramiz: $0{,}70 > 0{,}65$.
\end{remark}
\begin{remark}[3-xato]
Qo'shishda sonlarni natural sonlar kabi o'ng chetidan tekislash: $3{,}5 + 1{,}25 = 1{,}60$ \emph{noto'g'ri}. Vergul vergul ostida: $3{,}50 + 1{,}25 = 4{,}75$.
\end{remark}
\begin{remark}[4-xato]
$5\% = 0{,}5$ \emph{noto'g'ri}: $0{,}5 = 50\%$. To'g'risi: $5\% = \frac{5}{100} = 0{,}05$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: nol butun o'ndan ikkini nol butun o'ndan uchga ko'paytirib, nol butun o'ndan olti deb yozish. Kasrlar orqali tekshiramiz: o'ndan ikki karra o'ndan uch — yuzdan olti! Demak to'g'ri javob nol butun yuzdan olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$0{,}2\cdot 0{,}3 = 0{,}6$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{2}{10}\cdot\frac{3}{10} = \frac{6}{100} = 0{,}06$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`$0{,}7 < 0{,}65$ ✗ $\quad 0{,}70 > 0{,}65$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: foizni o'nli kasrga noto'g'ri aylantirish. Besh foiz — bu yuzdan besh, ya'ni nol butun yuzdan besh. Nol butun o'ndan besh esa ellik foiz, yarmi! Bu farq juda katta.`,
          board: [
            { type: 'write', text: r`$5\% = 0{,}5$ ✗`, color: RED },
            { type: 'write', text: r`$5\% = \frac{5}{100} = 0{,}05$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: qo'shishda sonlarni o'ng chetidan tekislab yozish, xuddi natural sonlardek. Unda uch butun o'ndan beshga bir butun yuzdan yigirma beshni qo'shib, bir butun o'ndan olti chiqarib qo'yishadi. Qani, to'g'ri javobni o'zingiz toping!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3{,}5 + 1{,}25 = 1{,}60$ ✗`, color: RED },
            { type: 'write', text: 'Vergul vergul ostida bo‘lishi shart!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$3{,}5 + 1{,}25$ nimaga teng?`,
            choices: [r`$4{,}75$`, r`$1{,}60$`, r`$4{,}30$`, r`$47{,}5$`],
            answerIndex: 0,
            explanation: r`$3{,}50 + 1{,}25 = 4{,}75$. $1{,}60$ — sonlarni o'ng chetidan tekislash xatosi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item O'nli kasr: verguldan keyin o'ndan birlar, yuzdan birlar, mingdan birlar; oxiridagi nollar qiymatni o'zgartirmaydi.
\item Qo'shish/ayirish: vergul vergul ostida. Ko'paytirish: verguldan keyingi raqamlarni sanaymiz. Bo'lish: bo'luvchi natural son bo'lguncha vergulni suramiz.
\item Foiz: $p\% = \frac{p}{100}$; sonning $p\%$ i $=$ son $\cdot \frac{p}{100}$.
\item Ketma-ket foiz o'zgarishlari ko'paytiriladi: $+10\%$ va $-10\%$ narxni qaytarmaydi.
\end{itemize}
\textbf{Keyingi mavzular:} nisbat va proporsiya, foizga doir murakkab masalalar, ratsional sonlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. O'nli kasrda verguldan keyingi xonalar o'ndan birlar va yuzdan birlarni bildiradi. Qo'shishda vergul vergul ostida, ko'paytirishda raqamlarni sanaymiz, bo'lishda vergulni suramiz. Foiz esa yuzdan bir: sonning foizini topish uchun o'nli kasrga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$0{,}5 = 0{,}50$; $\ 0{,}2\cdot 0{,}3 = 0{,}06$` },
            { type: 'write', text: r`$7{,}2 : 0{,}9 = 72 : 9 = 8$` },
            { type: 'formula', latex: r`p\% = \frac{p}{100}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun xarid, chegirma va narx o'zgarishi masalalarini yechdik — bular har kuni kerak bo'ladigan bilimlar. Keyingi darslarda nisbat va proporsiyani o'rganamiz, u yerda foizlar yana yordam beradi. Barakalla, endi uy vazifasini bajaring!`,
          board: [
            { type: 'write', text: 'Keyin: nisbat, proporsiya, foiz masalalari' },
            { type: 'write', text: r`$50\,000\cdot 0{,}8 = 40\,000$ — chegirma`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
