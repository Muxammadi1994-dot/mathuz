import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 4-sinf. Ko'p xonali sonlar, yozma ko'paytirish va bo'lish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s1',
  locale: 'uz',
  grade: 4,
  plan: {
    title: "Ko'p xonali sonlar",
    objectives: [
      "Ko'p xonali sonlarni sinflarga bo'lib o'qiy va yoza oladi",
      'Har bir raqam qaysi xonada turganini va nimani bildirishini ayta oladi',
      'Sonlarni minglargacha yaxlitlay oladi',
      "Ko'p xonali sonni bir va ikki xonali songa ustun shaklida ko'paytira oladi",
      "Burchak usulida bo'la oladi va javobni ko'paytirish bilan tekshira oladi",
    ],
    prerequisites: ["Ko'paytirish jadvali", "Birlik, o'nlik, yuzlik", "Qoldiqli bo'lish"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: uch xonali sonlar',
        goal: "Birlik, o'nlik, yuzlik xonalarini yangilash",
        keyPoints: [
          "472 = 4 yuzlik + 7 o'nlik + 2 birlik",
          "Raqamning qiymati uning xonasiga bog'liq",
        ],
        exampleIdeas: ['472 = 400 + 70 + 2', "583 da o'nliklar raqami 8"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Katta sonlar va ular ustida amallar hayotda uchrashini ko'rsatish",
        keyPoints: [
          "305 472 nafar o'quvchi — bu sonni qanday o'qiymiz?",
          '6 javonda 347 tadan kitob — jami nechta?',
        ],
        exampleIdeas: ['305 472', '347 · 6'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Xonalar jadvali',
        goal: "Sinflar (birlar va minglar) tuzilishini jadvalda ko'rish",
        keyPoints: [
          "O'ngdan uchta raqam — birlar sinfi, keyingi uchta — minglar sinfi",
          "Bo'sh xonaga 0 yoziladi",
        ],
        exampleIdeas: ["305 472 — uch yuz besh ming to'rt yuz yetmish ikki"],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'Sinflar va yaxlitlash',
        goal: 'Sinf, xona tushunchalari va yaxlitlash qoidasini aniq aytish',
        keyPoints: [
          "Birlar sinfi: birlik, o'nlik, yuzlik; minglar sinfi: ming, o'n ming, yuz ming",
          'Yaxlitlashda keyingi raqamga qaraymiz: 5 va undan katta — yuqoriga, kichik — pastga',
        ],
        exampleIdeas: ['47 620 ≈ 48 000', '63 480 ≈ 63 000'],
      },
      {
        id: 'mult',
        kind: 'method',
        title: "Yozma ko'paytirish",
        goal: "Bir va ikki xonali songa ustun shaklida ko'paytirish",
        keyPoints: [
          "Birliklardan boshlaymiz, o'tgan o'nliklarni keyingi xonaga qo'shamiz",
          "Ikki xonali songa: ikkita qisman ko'paytma, ikkinchisi bir xona chapga suriladi",
        ],
        exampleIdeas: ['347 · 6 = 2082', '34 · 25 = 680 + 170 = 850'],
      },
      {
        id: 'div',
        kind: 'method',
        title: "Burchak usulida bo'lish",
        goal: "Chapdan boshlab xonama-xona bo'lish va tekshirish",
        keyPoints: [
          "Bo'lishni chapdan, eng katta xonadan boshlaymiz",
          "Har qadamda: bo'lamiz, ko'paytiramiz, ayiramiz, keyingi raqamni tushiramiz",
          "Javobni ko'paytirish bilan tekshiramiz",
        ],
        exampleIdeas: ['936 : 4 = 234'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: ko'paytirish → ikki xonali songa → bo'linmada nol → masala → topishmoq",
        keyPoints: [
          "To'rt xonali sonni bir xonali songa ko'paytirish",
          "Ikki xonali songa ko'paytirish",
          "Bo'linmada nol chiqadigan bo'lish",
          'Daftar masalasi',
          'Eng katta besh xonali va eng kichik olti xonali son',
        ],
        exampleIdeas: [
          '2507 · 4 = 10 028',
          '46 · 32 = 1472',
          '824 : 4 = 206',
          '1728 : 8 = 216',
          '100 000 − 99 999 = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'risini topish",
        keyPoints: [
          "Bo'sh xonaga 0 qo'ymaslik",
          "Ikkinchi qisman ko'paytmani surmaslik",
          "Bo'linmada nolni tushirib qoldirish",
        ],
        exampleIdeas: ['35 472 ✗ (305 472)', '34 · 25 = 238 ✗', '824 : 4 = 26 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Ko'p xonali sonlarni o'ngdan uchtadan sinflarga bo'lib o'qiymiz, bo'sh xonaga esa albatta 0 yozamiz.",
          "Yozma ko'paytirishni birliklardan boshlaymiz va o'tgan o'nliklarni keyingi xonaga qo'shamiz; ikki xonali songa ko'paytirishda ikkinchi qisman ko'paytma bir xona chapga suriladi.",
          "Burchak usulida bo'lishni chapdan boshlaymiz, bo'linmadagi nollarni unutmaymiz va javobni ko'paytirish bilan tekshiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sonni yozishda raqamning qiymati u turgan \textbf{xonaga} bog'liq. $472$ sonida:
\begin{itemize}
\item $2$ — birliklar xonasida: $2$ ta birlik;
\item $7$ — o'nliklar xonasida: $7$ ta o'nlik, ya'ni $70$;
\item $4$ — yuzliklar xonasida: $4$ ta yuzlik, ya'ni $400$.
\end{itemize}
\[ 472 = 400 + 70 + 2. \]`,
      steps: [
        {
          say: r`Salom! Bugun katta sonlar olamiga sayohat qilamiz: yuz minglab sonlarni o'qiymiz, ko'paytiramiz va bo'lamiz. Avval eslaymiz: to'rt yuz yetmish ikki sonida har bir raqam o'z xonasida turibdi. Ikki — birliklar, yetti — o'nliklar, to'rt — yuzliklar.`,
          board: [
            { type: 'write', text: 'Uch xonali son', color: BLUE },
            { type: 'write', text: r`$472 = 400 + 70 + 2$` },
            { type: 'write', text: "4 yuzlik, 7 o'nlik, 2 birlik", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qarang: bitta yetti raqami birliklar xonasida yetti, o'nliklar xonasida esa yetmish degani. Raqamning qiymati uning joyiga bog'liq. Endi siz ayting: besh yuz sakson uchda o'nliklar xonasida qaysi raqam turibdi?`,
          board: [{ type: 'write', text: r`$583$: o'nliklar raqami $= \ ?$`, color: RED }],
          check: {
            question: r`$583$ sonida o'nliklar xonasida qaysi raqam turibdi?`,
            choices: ['$8$', '$5$', '$3$', '$58$'],
            answerIndex: 0,
            explanation: r`O'ngdan birinchi raqam — birliklar ($3$), ikkinchisi — o'nliklar ($8$), uchinchisi — yuzliklar ($5$).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[o'quvchilar]
Viloyat maktablarida $305\,472$ nafar o'quvchi o'qiydi. Bu son qanday o'qiladi? Uning har bir raqami nimani bildiradi?
\end{example}
\begin{example}[kutubxona]
Maktab kutubxonasida $6$ ta javon bor, har bir javonda $347$ tadan kitob. Jami nechta kitob bor?
\end{example}
Bunday sonlarni ko'paytirish jadvalidan topib bo'lmaydi — \textbf{yozma ko'paytirish} va \textbf{yozma bo'lish} kerak.`,
      steps: [
        {
          say: r`Hayotda katta sonlar ko'p uchraydi. Masalan, viloyat maktablarida uch yuz besh ming to'rt yuz yetmish ikki nafar o'quvchi o'qiydi. Bunday sonni qanday o'qish va yozishni bilasizmi? Bugun o'rganamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Viloyatda 305 472 o'quvchi", color: BLUE },
            { type: 'write', text: "Qanday o'qiymiz?" },
          ],
        },
        {
          say: r`Ikkinchi savol. Kutubxonada oltita javon, har birida uch yuz qirq yettitadan kitob. Jami nechta kitob? Bu ko'paytirish jadvalida yo'q! Uni ustun shaklida yozib ko'paytirishni o'rganamiz.`,
          board: [
            { type: 'write', text: '6 javon, har birida 347 kitob', color: BLUE },
            { type: 'write', text: r`$347\cdot 6 = \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Katta sonni o'qish oson bo'lishi uchun raqamlarni \textbf{o'ngdan uchtadan} guruhlaymiz. Har bir guruh — \textbf{sinf}.
\begin{itemize}
\item O'ngdagi uchta raqam — \textbf{birlar sinfi}: birlik, o'nlik, yuzlik.
\item Keyingi uchta raqam — \textbf{minglar sinfi}: ming, o'n ming, yuz ming.
\end{itemize}
$305\,472$: minglar sinfida $305$, birlar sinfida $472$. O'qiymiz: \emph{uch yuz besh ming to'rt yuz yetmish ikki}. O'n minglar xonasida hech narsa yo'q — u yerga $0$ yoziladi.`,
      steps: [
        {
          say: r`Keling, xonalar jadvalini chizamiz. O'ngdan uchta katak — birlar sinfi: birlik, o'nlik, yuzlik. Chapdagi uchta katak — minglar sinfi: ming, o'n ming, yuz ming. Qizil chiziq ikki sinfni ajratib turibdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Minglar sinfi | Birlar sinfi', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [6, 0],
                [-6, 0],
              ],
            },
            { type: 'line', from: [-4, -4], to: [-4, 0] },
            { type: 'line', from: [-2, -4], to: [-2, 0] },
            { type: 'line', from: [0, -4], to: [0, 0], color: RED },
            { type: 'line', from: [2, -4], to: [2, 0] },
            { type: 'line', from: [4, -4], to: [4, 0] },
            { type: 'point', at: [-5, -2], label: '3' },
            { type: 'point', at: [-3, -2], label: '0' },
            { type: 'point', at: [-1, -2], label: '5' },
            { type: 'point', at: [1, -2], label: '4' },
            { type: 'point', at: [3, -2], label: '7' },
            { type: 'point', at: [5, -2], label: '2' },
          ],
        },
        {
          say: r`Endi raqamlarni joylaymiz: uch, nol, besh — minglar sinfida, to'rt, yetti, ikki — birlar sinfida. Avval minglar sinfini o'qib, «ming» so'zini qo'shamiz, keyin birlar sinfini o'qiymiz. Uch yuz besh ming to'rt yuz yetmish ikki!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$305\,472$`, color: BLUE },
            { type: 'write', text: '305 ming | 472' },
            { type: 'write', text: "Uch yuz besh ming to'rt yuz yetmish ikki", color: GREEN },
            { type: 'write', text: "O'n minglar xonasi bo'sh — 0 yozamiz!", color: RED },
          ],
        },
        {
          say: r`Endi siz yozing. Qirq ming olti yuz sakkiz — raqamlar bilan qanday yoziladi? Bo'sh xonalarga nol qo'yishni unutmang: yuzliklar bor, o'nliklar esa yo'q.`,
          board: [{ type: 'write', text: 'Qirq ming olti yuz sakkiz = ?', color: RED }],
          check: {
            question: r`«Qirq ming olti yuz sakkiz» sonini raqamlar bilan yozing.`,
            choices: [r`$40\,608$`, r`$4\,068$`, r`$40\,680$`, r`$46\,008$`],
            answerIndex: 0,
            explanation: r`Minglar sinfi: $40$, birlar sinfi: $608$ (olti yuz, nol o'nlik, sakkiz birlik). Javob: $40\,608$.`,
          },
        },
      ],
    },
    /* 4. rule (define) */
    {
      materialLatex: r`\begin{definition}
Raqamlar o'ngdan uchtadan \textbf{sinflarga} bo'linadi: birlar sinfi (birlik, o'nlik, yuzlik) va minglar sinfi (ming, o'n ming, yuz ming). Bo'sh xonaga $0$ yoziladi.
\end{definition}
\begin{rule}[yaxlitlash]
Sonni biror xonagacha yaxlitlash uchun undan keyingi (o'ngdagi) raqamga qaraymiz:
\begin{itemize}
\item u $5, 6, 7, 8, 9$ bo'lsa — yaxlitlanayotgan raqamni $1$ ga oshiramiz;
\item u $0, 1, 2, 3, 4$ bo'lsa — yaxlitlanayotgan raqam o'zgarmaydi.
\end{itemize}
O'ngdagi barcha raqamlar $0$ ga almashtiriladi.
\end{rule}
\begin{example}
Minglargacha: $47\,620 \approx 48\,000$ (yuzliklar raqami $6 \ge 5$), $\ 63\,480 \approx 63\,000$ (yuzliklar raqami $4 < 5$).
\end{example}`,
      steps: [
        {
          say: r`Endi qoidani yozamiz. Raqamlarni o'ngdan uchtadan guruhlaymiz — bu sinflar. Bo'sh xonaga albatta nol yoziladi, aks holda son butunlay o'zgarib ketadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Sinflar: o'ngdan uchtadan", color: BLUE },
            { type: 'write', text: "Birlar: birlik, o'nlik, yuzlik" },
            { type: 'write', text: "Minglar: ming, o'n ming, yuz ming" },
            { type: 'write', text: "Bo'sh xona — 0", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Katta sonlarni ko'pincha yaxlitlab aytamiz. Qirq yetti ming olti yuz yigirmani minglargacha yaxlitlaymiz. Minglardan keyingi raqamga qaraymiz — olti. Olti beshdan katta, demak yuqoriga: qirq sakkiz ming.`,
          board: [
            { type: 'write', text: 'Yaxlitlash: keyingi raqamga qaraymiz', color: BLUE },
            { type: 'write', text: r`$5$ va katta — yuqoriga, kichik — pastga` },
            { type: 'write', text: r`$47\,620 \approx 48\,000$ ($6 \ge 5$)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz yaxlitlang. Oltmish uch ming to'rt yuz saksonni minglargacha. Yuzliklar raqamiga qarang!`,
          board: [{ type: 'write', text: r`$63\,480 \approx \ ?$ (minglargacha)`, color: RED }],
          check: {
            question: r`$63\,480$ ni minglargacha yaxlitlang.`,
            choices: [r`$63\,000$`, r`$64\,000$`, r`$63\,500$`, r`$60\,000$`],
            answerIndex: 0,
            explanation: r`Yuzliklar raqami $4 < 5$, shuning uchun minglar raqami o'zgarmaydi: $63\,480 \approx 63\,000$.`,
          },
        },
      ],
    },
    /* 5. mult (method) */
    {
      materialLatex: r`\begin{rule}[bir xonali songa ko'paytirish]
Birliklardan boshlab har bir xonani ko'paytiramiz; ko'paytmaning o'nliklarini «yodda tutib», keyingi xonaga qo'shamiz.
\end{rule}
\begin{example}
$347\cdot 6$: $\ 7\cdot 6 = 42$ — $2$ ni yozamiz, $4$ yodda; $\ 4\cdot 6 + 4 = 28$ — $8$ ni yozamiz, $2$ yodda; $\ 3\cdot 6 + 2 = 20$. Javob: $2082$.
\[ \begin{array}{r} 347 \\ \times\ \ 6 \\ \hline 2082 \end{array} \]
\end{example}
\begin{rule}[ikki xonali songa ko'paytirish]
Avval birliklarga, keyin o'nliklarga ko'paytiramiz va ikki \textbf{qisman ko'paytmani} qo'shamiz. Ikkinchi qisman ko'paytma bir xona chapga suriladi, chunki u o'nliklarga ko'paytma.
\[ 34\cdot 25 = 34\cdot 5 + 34\cdot 20 = 170 + 680 = 850. \]
\end{rule}`,
      steps: [
        {
          say: r`Endi kutubxona masalasini yechamiz: uch yuz qirq yettini oltiga. Ustun shaklida yozamiz va birliklardan boshlaymiz. Yetti karra olti — qirq ikki: ikkini yozamiz, to'rtni yodda tutamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\begin{array}{r} 347 \\ \times\ \ 6 \\ \hline 2082 \end{array}`,
            },
            { type: 'write', text: r`$7\cdot 6 = 42$: $2$ yozamiz, $4$ yodda` },
          ],
        },
        {
          say: r`O'nliklar: to'rt karra olti — yigirma to'rt, yoddagi to'rtni qo'shamiz — yigirma sakkiz, sakkizni yozamiz, ikki yodda. Yuzliklar: uch karra olti — o'n sakkiz, qo'shuv ikki — yigirma. Javob: ikki ming sakson ikki kitob!`,
          board: [
            { type: 'write', text: r`$4\cdot 6 + 4 = 28$: $8$ yozamiz, $2$ yodda` },
            { type: 'write', text: r`$3\cdot 6 + 2 = 20$` },
            { type: 'write', text: r`$347\cdot 6 = 2082$ ta kitob`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi ikki xonali songa: o'ttiz to'rtni yigirma beshga. Avval beshga — bir yuz yetmish, keyin yigirmaga — olti yuz sakson. Qarang, ikkinchi son bir xona chapga surilgan, chunki biz o'nliklarga ko'paytirdik. Qo'shsak — sakkiz yuz ellik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$34\cdot 25$`, color: BLUE },
            { type: 'write', text: r`$34\cdot 5 = 170$` },
            { type: 'write', text: r`$34\cdot 20 = 680$ — bir xona chapga!`, color: RED },
            { type: 'write', text: r`$170 + 680 = 850$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz ko'paytiring: ellik sakkizni uchga. Birliklardan boshlang va yoddagi sonni unutmang.`,
          board: [{ type: 'write', text: r`$58\cdot 3 = \ ?$`, color: RED }],
          check: {
            question: r`$58\cdot 3$ nimaga teng?`,
            choices: ['$174$', '$154$', '$1524$', '$164$'],
            answerIndex: 0,
            explanation: r`$8\cdot 3 = 24$: $4$ yozamiz, $2$ yodda; $\ 5\cdot 3 + 2 = 17$. Javob: $174$.`,
          },
        },
      ],
    },
    /* 6. div (method) */
    {
      materialLatex: r`\begin{rule}[burchak usulida bo'lish]
Bo'lishni \textbf{chapdan}, eng katta xonadan boshlaymiz. Har bir qadamda:
\begin{enumerate}
\item bo'lamiz (bo'linmaning navbatdagi raqami);
\item ko'paytiramiz va ayiramiz (qoldiq bo'luvchidan kichik bo'lishi kerak);
\item keyingi raqamni qoldiq yoniga tushiramiz.
\end{enumerate}
\end{rule}
\begin{example}
$936 : 4$: $\ 9 : 4 = 2$ (qoldiq $1$); $\ 13 : 4 = 3$ (qoldiq $1$); $\ 16 : 4 = 4$. Javob: $234$.

Tekshirish: $234\cdot 4 = 936$.
\end{example}`,
      steps: [
        {
          say: r`Endi bo'lish. To'qqiz yuz o'ttiz oltini to'rtga bo'lamiz. Ko'paytirishdan farqli, bo'lishni chapdan boshlaymiz. To'qqizda nechta to'rt bor? Ikkita, qoldiq bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$936 : 4$`, color: BLUE },
            { type: 'write', text: r`$9 : 4 = 2$ (qoldiq $1$)` },
          ],
        },
        {
          say: r`Qoldiq bir yoniga keyingi raqam uchni tushiramiz — o'n uch, unda to'rt uch marta bor, qoldiq bir. Yana oltini tushiramiz — o'n olti, bu to'rt karra to'rt. Javob — ikki yuz o'ttiz to'rt, tekshirsak: ikki yuz o'ttiz to'rt karra to'rt — to'qqiz yuz o'ttiz olti!`,
          board: [
            { type: 'write', text: r`$13 : 4 = 3$ (qoldiq $1$)` },
            { type: 'write', text: r`$16 : 4 = 4$` },
            { type: 'write', text: r`$936 : 4 = 234$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $234\cdot 4 = 936$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qani, o'zingiz bo'ling: olti yuz o'n beshni beshga. Chapdan boshlang va har qadamda qoldiqni keyingi raqam bilan birlashtiring.`,
          board: [{ type: 'write', text: r`$615 : 5 = \ ?$`, color: RED }],
          check: {
            question: r`$615 : 5$ nimaga teng?`,
            choices: ['$123$', '$103$', '$113$', '$1203$'],
            answerIndex: 0,
            explanation: r`$6 : 5 = 1$ (qoldiq $1$); $\ 11 : 5 = 2$ (qoldiq $1$); $\ 15 : 5 = 3$. Tekshirish: $123\cdot 5 = 615$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $2507\cdot 4$.
\end{example}
\begin{solution}
$7\cdot 4 = 28$ — $8$ yozamiz, $2$ yodda; $\ 0\cdot 4 + 2 = 2$; $\ 5\cdot 4 = 20$ — $0$ yozamiz, $2$ yodda; $\ 2\cdot 4 + 2 = 10$. Javob: $10\,028$.
\end{solution}
\begin{example}
Hisoblang: $46\cdot 32$.
\end{example}
\begin{solution}
$46\cdot 2 = 92$, $\ 46\cdot 30 = 1380$, $\ 92 + 1380 = 1472$.
\end{solution}
\begin{example}
Bo'ling: $824 : 4$.
\end{example}
\begin{solution}
$8 : 4 = 2$; $\ 2 < 4$ — bo'linmaga $0$ yozamiz; $\ 24 : 4 = 6$. Javob: $206$. Tekshirish: $206\cdot 4 = 824$.
\end{solution}
\begin{example}[daftarlar]
$1728$ ta daftar $8$ ta sinfga teng tarqatildi. Har bir sinfga nechta daftar tegdi?
\end{example}
\begin{solution}
$17 : 8 = 2$ (qoldiq $1$); $\ 12 : 8 = 1$ (qoldiq $4$); $\ 48 : 8 = 6$. Javob: $216$ ta daftar.
\end{solution}
\begin{example}[topishmoq]
Eng kichik olti xonali son eng katta besh xonali sondan qanchaga katta?
\end{example}
\begin{solution}
Eng kichik olti xonali son — $100\,000$, eng katta besh xonali son — $99\,999$. Ayirma: $100\,000 - 99\,999 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi, birinchisi: ikki ming besh yuz yettini to'rtga. Yetti karra to'rt — yigirma sakkiz, sakkiz yozamiz, ikki yodda; nol karra to'rt qo'shuv ikki — ikki. Besh karra to'rt — yigirma, nol yozamiz, ikki yodda; ikki karra to'rt qo'shuv ikki — o'n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2507\cdot 4$`, color: BLUE },
            { type: 'write', text: r`$7\cdot 4 = 28$; $\ 0\cdot 4 + 2 = 2$` },
            { type: 'write', text: r`$5\cdot 4 = 20$; $\ 2\cdot 4 + 2 = 10$` },
            { type: 'write', text: r`$= 10\,028$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: qirq oltini o'ttiz ikkiga. Avval ikkiga — to'qson ikki. Keyin o'ttizga — bir ming uch yuz sakson. Qo'shamiz: bir ming to'rt yuz yetmish ikki. Endi siz shunga o'xshashini bajaring!`,
          board: [
            { type: 'write', text: r`2) $46\cdot 32$`, color: BLUE },
            { type: 'write', text: r`$46\cdot 2 = 92$, $\ 46\cdot 30 = 1380$` },
            { type: 'write', text: r`$92 + 1380 = 1472$`, color: GREEN },
          ],
          check: {
            question: r`$23\cdot 14$ nimaga teng?`,
            choices: ['$322$', '$115$', '$312$', '$332$'],
            answerIndex: 0,
            explanation: r`$23\cdot 4 = 92$, $\ 23\cdot 10 = 230$, $\ 92 + 230 = 322$. $115$ — ikkinchi qisman ko'paytmani surmaslik xatosi ($92 + 23$).`,
          },
        },
        {
          say: r`Uchinchisi — hiylali bo'lish: sakkiz yuz yigirma to'rtni to'rtga. Sakkiz bo'lingan to'rt — ikki. Keyingi raqam ikki, u to'rtdan kichik — bo'linmaga nol yozamiz! Keyin yigirma to'rt bo'lingan to'rt — olti. Javob: ikki yuz olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $824 : 4$`, color: BLUE },
            { type: 'write', text: r`$8 : 4 = 2$` },
            { type: 'write', text: r`$2 < 4$ — bo'linmaga $0$ yozamiz`, color: RED },
            { type: 'write', text: r`$24 : 4 = 6$` },
            { type: 'write', text: r`$824 : 4 = 206$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — daftar masalasi: bir ming yetti yuz yigirma sakkiz daftar sakkiz sinfga teng tarqatildi. Birda sakkiz yo'q, shuning uchun o'n yettidan boshlaymiz: ikki, qoldiq bir. O'n ikkida bitta sakkiz, qoldiq to'rt, qirq sakkizda esa olti. Har bir sinfga ikki yuz o'n olti daftar tegadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $1728 : 8$`, color: BLUE },
            { type: 'write', text: r`$17 : 8 = 2$ (qoldiq $1$)` },
            { type: 'write', text: r`$12 : 8 = 1$ (qoldiq $4$)` },
            { type: 'write', text: r`$48 : 8 = 6$` },
            { type: 'write', text: r`$216$ ta daftar`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va topishmoq. Eng kichik olti xonali son — yuz ming, eng katta besh xonali son — to'qson to'qqiz ming to'qqiz yuz to'qson to'qqiz. Ular orasidagi farq atigi bir! Qani, shunga o'xshash savolga javob bering.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) Eng kichik 6 xonali − eng katta 5 xonali', color: BLUE },
            { type: 'write', text: r`$100\,000 - 99\,999 = 1$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Eng kichik to'rt xonali son va eng katta uch xonali son yig'indisi nechaga teng?`,
            choices: [r`$1999$`, r`$1000$`, r`$1099$`, r`$9999$`],
            answerIndex: 0,
            explanation: r`Eng kichik to'rt xonali son — $1000$, eng katta uch xonali son — $999$. $1000 + 999 = 1999$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Bo'sh xonaga $0$ qo'ymaslik: «uch yuz besh ming to'rt yuz yetmish ikki» ni $35\,472$ deb yozish \emph{noto'g'ri}. To'g'risi: $305\,472$.
\end{remark}
\begin{remark}[2-xato]
Ikkinchi qisman ko'paytmani surmaslik: $34\cdot 25 = 170 + 68 = 238$ \emph{noto'g'ri}. $2$ — o'nliklar raqami, shuning uchun $34\cdot 20 = 680$: $170 + 680 = 850$.
\end{remark}
\begin{remark}[3-xato]
Bo'linmada nolni tushirib qoldirish: $824 : 4 = 26$ \emph{noto'g'ri}. Tekshiramiz: $26\cdot 4 = 104 \ne 824$. To'g'risi: $206$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: uch yuz besh mingni yozganda o'n minglar xonasiga nol qo'ymaslik. O'ttiz besh ming chiqib qoladi — bu butunlay boshqa son! Bo'sh xonaga doim nol yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$35\,472$ ✗`, color: RED },
            { type: 'write', text: r`$305\,472$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: o'ttiz to'rtni yigirma beshga ko'paytirganda ikkinchi qatorni surmaslik. Bu yerda ikki — ikki o'nlik, ya'ni yigirma! Shuning uchun oltmish sakkiz emas, olti yuz sakson qo'shiladi.`,
          board: [
            { type: 'write', text: r`$34\cdot 25 = 170 + 68 = 238$ ✗`, color: RED },
            { type: 'write', text: r`$34\cdot 25 = 170 + 680 = 850$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: bo'linmada nolni yo'qotish — sakkiz yuz yigirma to'rt bo'lingan to'rt yigirma olti emas! Tekshirsak, yigirma olti karra to'rt — bir yuz to'rt. Har doim ko'paytirib tekshiring, qani, endi o'zingiz bo'ling.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$824 : 4 = 26$ ✗, chunki $26\cdot 4 = 104$`, color: RED },
            { type: 'write', text: r`$824 : 4 = 206$ ✓`, color: GREEN },
            { type: 'write', text: "Ko'paytirib tekshiring!", color: RED },
          ],
          check: {
            question: r`$618 : 3$ nimaga teng?`,
            choices: ['$206$', '$26$', '$216$', '$260$'],
            answerIndex: 0,
            explanation: r`$6 : 3 = 2$; $\ 1 < 3$ — bo'linmaga $0$; $\ 18 : 3 = 6$. Tekshirish: $206\cdot 3 = 618$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'p xonali sonlar o'ngdan uchtadan sinflarga bo'linadi; bo'sh xonaga $0$ yoziladi.
\item Yaxlitlashda keyingi raqamga qaraymiz: $5$ va undan katta — yuqoriga.
\item Yozma ko'paytirish birliklardan boshlanadi; ikki xonali songa ko'paytirishda ikkinchi qisman ko'paytma bir xona chapga suriladi.
\item Burchak usulida bo'lish chapdan boshlanadi; javob ko'paytirish bilan tekshiriladi.
\end{itemize}
\textbf{Keyingi mavzular:} tezlik, vaqt va masofa masalalari, tenglamalar, sonning ulushini topish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Katta sonlarni o'ngdan uchtadan sinflarga bo'lib o'qiymiz, bo'sh xonaga nol yozamiz. Ko'paytirishni birliklardan, bo'lishni esa chapdan boshlaymiz. Javobni doim teskari amal bilan tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$305\,472$: sinflar, bo'sh xona — $0$` },
            { type: 'write', text: r`$347\cdot 6 = 2082$ (birliklardan)` },
            { type: 'write', text: r`$936 : 4 = 234$ (chapdan)` },
            { type: 'write', text: 'Teskari amal bilan tekshiramiz!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun kitoblar va daftarlarni sanadik, katta sonlarni o'qidik. Keyingi darsda bu bilimlar bilan tezlik va masofa masalalarini yechamiz. Barakalla, siz bugun ajoyib ishladingiz!`,
          board: [
            { type: 'write', text: 'Keyin: tezlik, tenglama, ulush' },
            { type: 'write', text: r`$1728 : 8 = 216$ — daftarlar`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
