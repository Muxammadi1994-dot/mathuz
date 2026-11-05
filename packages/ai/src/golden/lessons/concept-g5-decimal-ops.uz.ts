import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 5-sinf. Tushuncha darsi: o'nli kasrlar ustida to'rt amal — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s4',
  conceptId: 'g5-decimal-ops',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "O'nli kasrlar ustida amallar",
    objectives: [
      "O'nli kasrlarni vergulni vergul ostiga yozib qo'sha va ayira oladi",
      "Ko'paytmada verguldan keyingi raqamlar sonini to'g'ri aniqlaydi",
      "10, 100, 1000 ga ko'paytirish va bo'lishni vergulni surib bajaradi",
      "O'nli kasrga bo'lishni natural songa bo'lishga keltiradi",
      "Amallar tartibi va hayotiy masalalarda o'nli kasrlar bilan hisoblaydi",
    ],
    prerequisites: [
      "O'nli kasrning yozilishi va xonalari",
      "Natural sonlarni ustunlab qo'shish, ko'paytirish va bo'lish",
      "Maxraji 10, 100 bo'lgan oddiy kasrlar",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'nli kasr xonalari",
        goal: "Xonalar nomini va oxiriga nol yozish qiymatni o'zgartirmasligini yangilash",
        keyPoints: [
          '3,47 = 3 butun 47 yuzdan',
          "O'ndan, yuzdan, mingdan birlar",
          '4,7 = 4,70 = 4,700',
        ],
        exampleIdeas: ['2,08 da 8 — yuzdan birlar'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bozordagi hisob',
        goal: "Natural sonlar kabi «o'ng chetdan» hisoblash xatoga olib kelishini ko'rsatish",
        keyPoints: [
          '2,35 kg olma + 1,8 kg nok',
          "«2,53 kg» — bema'ni javob",
          "2,4 kg olma, 1 kg — 12,5 ming so'm",
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Nega vergul vergul ostida?',
        goal: "Qo'shishni yuzdan birlar orqali, ko'paytirishni oddiy kasrlar va yuza modeli orqali tushunish",
        keyPoints: [
          '2,35 + 1,8 = 235 yuzdan + 180 yuzdan = 415 yuzdan',
          '0,3 · 0,2 = 3/10 · 2/10 = 6/100',
          'Yuza modeli: 100 katakdan 6 tasi',
        ],
        exampleIdeas: ['0,4 · 0,3 = 0,12'],
      },
      {
        id: 'rules',
        kind: 'define',
        title: "To'rt amal qoidalari va ularning sababi",
        goal: "Qo'shish, ko'paytirish, 10 ga ko'paytirish va bo'lish qoidalarini asoslash",
        keyPoints: [
          "Qo'shish/ayirish: vergul vergul ostida, xonalarni nol bilan tenglash",
          "Ko'paytirish: raqamlar soni qo'shiladi",
          "10, 100 ga ko'paytirish — vergul o'ngga, bo'lish — chapga",
          "Bo'linuvchi va bo'luvchini 10 ga ko'paytirsak bo'linma o'zgarmaydi",
        ],
        exampleIdeas: ['3,7 · 100 = 370', '7,2 : 0,9 = 72 : 9 = 8'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "O'nli kasrga bo'lish",
        goal: "Bo'luvchini natural songa aylantirib bo'lish algoritmi",
        keyPoints: [
          "Bo'luvchidagi vergul ketguncha ikkala sonda vergulni o'ngga suramiz",
          "Natural songa bo'lishda vergul o'tganda bo'linmaga vergul qo'yamiz",
        ],
        exampleIdeas: ['1,56 : 0,12 = 13', '9,6 : 4 = 2,4', '4,8 : 0,06 = 80'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Ayirish → ko'paytirish → hayotiy masala → amallar tartibi → ko'p bosqichli masala",
        keyPoints: [
          '12,5 − 4,78',
          '2,4 · 1,25',
          "2,4 kg olma, 12,5 ming so'mdan",
          '(3,6 + 1,4) · 0,5 + 0,75 : 0,25',
          'Benzin: 100 km ga 8,5 l, 250 km, 1 l — 11,2 ming',
        ],
        exampleIdeas: ['7,72', '3', '30', '5,5', '238'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "O'ng chetdan tekislash, vergulni noto'g'ri qo'yish, bo'lishda vergulni bitta sonda surish",
        keyPoints: ['2,35 + 1,8 ≠ 2,53', '0,3 · 0,2 ≠ 0,6', '7,2 : 0,9 ≠ 0,8'],
        exampleIdeas: ['Qaysi hisob to‘g‘ri?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "To'rt qoidani jamlash",
        keyPoints: [
          "Qo'shish va ayirishda — vergul vergul ostida.",
          "Ko'paytirishda — verguldan keyingi raqamlar soni qo'shiladi.",
          "Bo'lishda — avval bo'luvchini natural songa aylantiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`O'nli kasrda vergul butun qismni kasr qismdan ajratadi. Verguldan keyingi birinchi raqam — \textbf{o'ndan birlar}, ikkinchisi — \textbf{yuzdan birlar}, uchinchisi — \textbf{mingdan birlar}:
\[ 3{,}47 = 3 + \frac{4}{10} + \frac{7}{100} = 3\frac{47}{100}. \]
O'nli kasrning oxiriga nol yozilsa yoki oxiridagi nol tashlansa, kasr o'zgarmaydi: $4{,}7 = 4{,}70 = 4{,}700$, chunki $\frac{7}{10} = \frac{70}{100} = \frac{700}{1000}$.`,
      steps: [
        {
          say: r`Salom! Bugun o'nli kasrlar bilan to'rt amalni — qo'shish, ayirish, ko'paytirish va bo'lishni puxta o'rganamiz. Avval eslaylik: uch butun yuzdan qirq yetti sonida vergul butun qismni kasr qismdan ajratadi. To'rt — o'ndan birlar xonasida, yetti — yuzdan birlar xonasida.`,
          board: [
            { type: 'write', text: "O'nli kasr xonalari", color: BLUE },
            { type: 'formula', latex: r`3{,}47 = 3 + \frac{4}{10} + \frac{7}{100}` },
            { type: 'write', text: r`$4$ — o'ndan birlar, $\ 7$ — yuzdan birlar` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Yana bir muhim narsa: o'nli kasrning oxiriga nol yozsak, u o'zgarmaydi. To'rt butun o'ndan yetti, to'rt butun yuzdan yetmish va to'rt butun mingdan yetti yuz — bir xil son. Chunki o'ndan yetti bilan yuzdan yetmish teng. Son o'qida ham ular bitta nuqta.`,
          board: [
            { type: 'formula', latex: r`4{,}7 = 4{,}70 = 4{,}700` },
            { type: 'box', color: GREEN },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'point', at: [-5, -3], label: '4' },
            { type: 'point', at: [5, -3], label: '5' },
            { type: 'point', at: [2, -3], label: '4,7' },
            { type: 'write', text: r`$\frac{7}{10} = \frac{70}{100}$ — qiymat bir xil` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki butun yuzdan sakkiz sonida sakkiz raqami qaysi xonada turibdi? Verguldan keyin nechanchi o'rinda ekaniga qarang.`,
          board: [{ type: 'write', text: r`$2{,}08$: $\ 8$ qaysi xonada?`, color: RED }],
          check: {
            question: r`$2{,}08$ sonida $8$ raqami qaysi xonada?`,
            choices: ["O'ndan birlar", 'Yuzdan birlar', 'Mingdan birlar', 'Birlar'],
            answerIndex: 1,
            explanation: r`Verguldan keyin birinchi o'rinda $0$ (o'ndan birlar), ikkinchi o'rinda $8$ — yuzdan birlar: $2{,}08 = 2\frac{8}{100}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Malika bozordan $2{,}35$ kg olma va $1{,}8$ kg nok oldi. U jami necha kilogramm meva oldi? $1$ kg olma $12{,}5$ ming so'm bo'lsa, $2{,}4$ kg olma necha so'm turadi?
\end{example}
Natural sonlardagi kabi raqamlarni o'ng chetidan tekislab qo'shsak, $235 + 18 = 253$, ya'ni «$2{,}53$ kg» chiqadi. Bu bema'ni: faqat olmaning o'zi $2{,}35$ kg, unga deyarli $2$ kg nok qo'shildi. Demak, o'nli kasrlar bilan hisoblashning o'z qoidalari bor.`,
      steps: [
        {
          say: r`Endi hayotiy vaziyat. Malika bozordan ikki butun yuzdan o'ttiz besh kilogramm olma va bir butun o'ndan sakkiz kilogramm nok oldi. Jami qancha? Ba'zilar raqamlarni o'ng chetidan tekislab yozadi va ikki butun yuzdan ellik uch chiqaradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Bozorda', color: BLUE },
            { type: 'write', text: r`Olma $2{,}35$ kg, nok $1{,}8$ kg. Jami?` },
            { type: 'write', text: r`$2{,}35 + 1{,}8 = 2{,}53$ ?`, color: RED },
          ],
        },
        {
          say: r`O'ylab ko'raylik: olmaning o'zi ikki kilogrammdan ko'p, ustiga deyarli ikki kilogramm nok qo'shildi. Jami to'rt kilogrammdan oshishi kerak! Demak, hisobda xato bor. Yana bir savol: bir kilogramm olma o'n ikki ming besh yuz so'm bo'lsa, ikki butun o'ndan to'rt kilogramm qancha turadi? Bugun bularni ishonch bilan hisoblaymiz.`,
          board: [
            { type: 'write', text: r`$2{,}53$ — bema'ni: jami $4$ kg dan ko'p!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$1$ kg — $12{,}5$ ming so'm. $\ 2{,}4$ kg — ?` },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`O'nli kasrlarni bir xil xona birliklarida ifodalaymiz:
\[ 2{,}35 + 1{,}8 = 2{,}35 + 1{,}80 = \frac{235}{100} + \frac{180}{100} = \frac{415}{100} = 4{,}15. \]
Yuzdan birlarni yuzdan birlarga, o'ndan birlarni o'ndan birlarga qo'shdik — shuning uchun vergul vergul ostida yoziladi.

Ko'paytirishni oddiy kasrlar orqali tushuntiramiz:
\[ 0{,}3 \cdot 0{,}2 = \frac{3}{10} \cdot \frac{2}{10} = \frac{6}{100} = 0{,}06. \]
Tomoni $1$ bo'lgan kvadratni $100$ ta katakka bo'lsak, o'lchamlari $0{,}3$ va $0{,}2$ bo'lgan to'g'ri to'rtburchak $6$ ta katakni, ya'ni kvadratning $\frac{6}{100}$ qismini egallaydi. Ko'paytuvchilarda jami ikkita kasr raqami bor — ko'paytmada ham ikkita.`,
      steps: [
        {
          say: r`Keling, sababini o'zimiz topamiz. Ikki butun yuzdan o'ttiz besh — bu ikki yuz o'ttiz besh yuzdan bir. Bir butun o'ndan sakkiz — bir yuz sakson yuzdan bir. Endi bir xil bo'laklarni qo'shamiz: to'rt yuz o'n besh yuzdan bir, ya'ni to'rt butun yuzdan o'n besh. Ana, nega vergul vergul ostida turishi kerak!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2{,}35 + 1{,}80 = \frac{235}{100} + \frac{180}{100} = \frac{415}{100}`,
            },
            { type: 'write', text: r`$= 4{,}15$ kg`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Yuzdan birlar — yuzdan birlar ostida' },
          ],
        },
        {
          say: r`Endi ko'paytirish. Nol butun o'ndan uchni nol butun o'ndan ikkiga ko'paytiramiz. Oddiy kasr qilib yozsak, o'ndan uch karra o'ndan ikki — yuzdan olti. Chizmaga qarang: katta kvadrat — bir butun, u yuzta katakka bo'lingan. Uch katakka ikki katak bo'lgan bo'lak — oltita katak, ya'ni yuzdan olti.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [5, 5],
                [-5, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [-2, -5],
                [-2, -3],
                [-5, -3],
              ],
            },
            { type: 'line', from: [-4, -5], to: [-4, -3], color: RED },
            { type: 'line', from: [-3, -5], to: [-3, -3], color: RED },
            { type: 'line', from: [-5, -4], to: [-2, -4], color: RED },
            { type: 'point', at: [-3.5, -5.8], label: '0,3' },
            { type: 'point', at: [-6, -4], label: '0,2' },
            {
              type: 'formula',
              latex: r`0{,}3 \cdot 0{,}2 = \frac{3}{10} \cdot \frac{2}{10} = \frac{6}{100} = 0{,}06`,
            },
            { type: 'write', text: r`$1 + 1 = 2$ ta kasr raqami`, color: BLUE },
          ],
        },
        {
          say: r`Endi o'zingiz. Nol butun o'ndan to'rtni nol butun o'ndan uchga ko'paytiring. Avval vergulsiz ko'paytiring, keyin ko'paytmada nechta kasr raqami bo'lishi kerakligini sanang.`,
          board: [{ type: 'write', text: r`$0{,}4 \cdot 0{,}3 = \ ?$`, color: RED }],
          check: {
            question: r`$0{,}4 \cdot 0{,}3$ nimaga teng?`,
            choices: [r`$1{,}2$`, r`$0{,}12$`, r`$0{,}012$`, '$12$'],
            answerIndex: 1,
            explanation: r`$4 \cdot 3 = 12$, ko'paytuvchilarda jami $2$ ta kasr raqami: $0{,}12$. Tekshiruv: $\frac{4}{10} \cdot \frac{3}{10} = \frac{12}{100}$.`,
          },
        },
      ],
    },
    /* 4. rules */
    {
      materialLatex: r`\begin{rule}[qo'shish va ayirish]
Sonlarni vergul vergul ostida turadigan qilib yozamiz, kasr raqamlari sonini oxiriga nol yozib tenglashtiramiz, natural sonlar kabi hisoblaymiz va javobda vergulni o'sha ustunga qo'yamiz.
\end{rule}
\begin{rule}[ko'paytirish]
Vergullarga qaramay ko'paytiramiz, so'ng ko'paytmada o'ngdan ko'paytuvchilardagi kasr raqamlari soni \emph{yig'indisicha} raqamni vergul bilan ajratamiz. Sababi: $\frac{1}{10^m} \cdot \frac{1}{10^n} = \frac{1}{10^{m+n}}$.
\end{rule}
\begin{rule}[$10$, $100$, $1000$ ga ko'paytirish va bo'lish]
$10$, $100$, $1000$ ga ko'paytirishda vergul o'ngga $1$, $2$, $3$ xonaga, bo'lishda chapga suriladi: $3{,}7 \cdot 100 = 370$, $\ 45{,}6 : 100 = 0{,}456$.
\end{rule}
\begin{property}[bo'linmaning xossasi]
Bo'linuvchi va bo'luvchini bir xil songa ko'paytirsak, bo'linma o'zgarmaydi: $7{,}2 : 0{,}9 = 72 : 9 = 8$. Tekshiruv: $0{,}9 \cdot 8 = 7{,}2$.
\end{property}`,
      steps: [
        {
          say: r`Topganlarimizni qoida qilib yozamiz. Qo'shish va ayirishda sonlarni vergul vergul ostida turadigan qilib yozamiz. Kasr raqamlari kam bo'lsa, oxiriga nol qo'shamiz. Keyin oddiy sonlardek hisoblaymiz va vergulni o'sha ustunga tushiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish va ayirish", color: BLUE },
            { type: 'write', text: r`$\ \ 2{,}35$` },
            { type: 'write', text: r`$+\,1{,}80$` },
            { type: 'write', text: r`$\ \ 4{,}15$`, color: GREEN },
            { type: 'write', text: 'Vergul vergul ostida!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ko'paytirishda esa vergullarni tekislash shart emas. Vergulga qaramay ko'paytiramiz, keyin ko'paytuvchilarda verguldan keyin jami nechta raqam bo'lsa, ko'paytmada ham o'ngdan shuncha raqamni ajratamiz. Sababi oddiy: o'ndan bir karra o'ndan bir — yuzdan bir.`,
          board: [
            { type: 'write', text: "Ko'paytirish", color: BLUE },
            { type: 'write', text: r`$2{,}5 \cdot 1{,}4$: $\ 25 \cdot 14 = 350$` },
            { type: 'write', text: r`$1 + 1 = 2$ raqam: $\ 3{,}50 = 3{,}5$`, color: GREEN },
            { type: 'formula', latex: r`\frac{1}{10} \cdot \frac{1}{10} = \frac{1}{100}` },
          ],
        },
        {
          say: r`O'nga ko'paytirsak, har bir raqam bir xona yuqoriga ko'tariladi — vergul bir xona o'ngga suriladi. Yuzga — ikki xona, mingga — uch xona. Bo'lishda esa vergul chapga yuradi. Va eng muhim xossa: bo'linuvchi va bo'luvchini bir xil songa ko'paytirsak, bo'linma o'zgarmaydi. Yetti butun o'ndan ikkini nol butun o'ndan to'qqizga bo'lish — yetmish ikkini to'qqizga bo'lish bilan bir xil, sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cdot 10,\ 100,\ 1000$ → vergul o'ngga $1, 2, 3$ xona` },
            { type: 'write', text: r`$: 10,\ 100,\ 1000$ → vergul chapga` },
            { type: 'write', text: r`$45{,}6 : 100 = 0{,}456$` },
            { type: 'formula', latex: r`7{,}2 : 0{,}9 = 72 : 9 = 8` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Tekshiruv: $0{,}9 \cdot 8 = 7{,}2$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Uch butun o'ndan yettini yuzga ko'paytiring. Vergul qaysi tomonga va necha xonaga suriladi? Yetmagan xonaga nol yozishni unutmang.`,
          board: [{ type: 'write', text: r`$3{,}7 \cdot 100 = \ ?$`, color: RED }],
          check: {
            question: r`$3{,}7 \cdot 100$ nimaga teng?`,
            choices: [r`$3{,}700$`, '$37$', '$370$', r`$0{,}037$`],
            answerIndex: 2,
            explanation: r`Yuzga ko'paytirishda vergul o'ngga $2$ xona suriladi: $3{,}7 = 3{,}70 \to 370$. $\ 3{,}700$ esa $3{,}7$ ning o'zi.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[o'nli kasrga bo'lish]
\begin{enumerate}
\item Bo'luvchida verguldan keyin nechta raqam bo'lsa, bo'linuvchida ham, bo'luvchida ham vergulni o'ngga shuncha xonaga suramiz (yetmasa, nol yozamiz).
\item Endi natural songa bo'lamiz: ustunlab bo'lishda bo'linuvchining verguliga yetganda bo'linmaga vergul qo'yamiz.
\item Javobni ko'paytirish bilan tekshiramiz.
\end{enumerate}
\end{rule}
Masalan: $1{,}56 : 0{,}12 = 156 : 12 = 13$; $\ 9{,}6 : 4 = 2{,}4$ (butun qism $9 : 4 = 2$, qoldiq $1$; vergul qo'yamiz, $16 : 4 = 4$); $\ 4{,}8 : 0{,}06 = 480 : 6 = 80$.`,
      steps: [
        {
          say: r`Endi eng qiyin amal — o'nli kasrga bo'lish. Usul shunday: bo'luvchini natural songa aylantiramiz. Bir butun yuzdan ellik oltini nol butun yuzdan o'n ikkiga bo'lamiz. Bo'luvchida verguldan keyin ikki raqam — ikkala sonda vergulni ikki xona o'ngga suramiz. Bir yuz ellik oltini o'n ikkiga bo'lamiz — o'n uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'nli kasrga bo'lish", color: BLUE },
            { type: 'write', text: "1) Bo'luvchini natural songa aylantiramiz" },
            { type: 'formula', latex: r`1{,}56 : 0{,}12 = 156 : 12 = 13` },
            { type: 'write', text: r`Tekshiruv: $0{,}12 \cdot 13 = 1{,}56$`, color: GREEN },
          ],
        },
        {
          say: r`Agar bo'luvchi natural son bo'lsa, oddiy ustunlab bo'lamiz. To'qqiz butun o'ndan oltini to'rtga bo'lamiz: to'qqizda to'rt ikki marta, qoldiq bir. Endi bo'linuvchining verguliga yetdik — bo'linmaga vergul qo'yamiz. O'n oltida to'rt to'rt marta. Javob — ikki butun o'ndan to'rt.`,
          board: [
            { type: 'write', text: "2) Natural songa bo'lish", color: BLUE },
            { type: 'write', text: r`$9{,}6 : 4$: $\ 9 : 4 = 2$ (qoldiq $1$)` },
            { type: 'write', text: r`vergul qo'yamiz, $\ 16 : 4 = 4$` },
            { type: 'write', text: r`$9{,}6 : 4 = 2{,}4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: to'rt butun o'ndan sakkizni nol butun yuzdan oltiga bo'ling. Bo'luvchida verguldan keyin nechta raqam bor? Bo'linuvchida raqam yetmasa, nol yozasiz.`,
          board: [{ type: 'write', text: r`$4{,}8 : 0{,}06 = \ ?$`, color: RED }],
          check: {
            question: r`$4{,}8 : 0{,}06$ nimaga teng?`,
            choices: ['$8$', '$80$', r`$0{,}8$`, '$800$'],
            answerIndex: 1,
            explanation: r`Vergulni ikkala sonda $2$ xona o'ngga suramiz: $480 : 6 = 80$. Tekshiruv: $0{,}06 \cdot 80 = 4{,}8$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$12{,}5 - 4{,}78$ ni hisoblang.
\end{example}
\begin{solution}
$12{,}50 - 4{,}78 = 7{,}72$. Tekshiruv: $7{,}72 + 4{,}78 = 12{,}50$.
\end{solution}
\begin{example}
$2{,}4 \cdot 1{,}25$ ni hisoblang.
\end{example}
\begin{solution}
$24 \cdot 125 = 3000$; kasr raqamlari $1 + 2 = 3$ ta: $3{,}000 = 3$.
\end{solution}
\begin{example}
$1$ kg olma $12{,}5$ ming so'm. $2{,}4$ kg olma necha so'm turadi?
\end{example}
\begin{solution}
$12{,}5 \cdot 2{,}4$: $\ 125 \cdot 24 = 3000$, kasr raqamlari $2$ ta: $30{,}00 = 30$ ming so'm.
\end{solution}
\begin{example}
$(3{,}6 + 1{,}4) \cdot 0{,}5 + 0{,}75 : 0{,}25$ ni hisoblang.
\end{example}
\begin{solution}
Qavs: $3{,}6 + 1{,}4 = 5$. Ko'paytirish: $5 \cdot 0{,}5 = 2{,}5$. Bo'lish: $0{,}75 : 0{,}25 = 75 : 25 = 3$. Qo'shish: $2{,}5 + 3 = 5{,}5$.
\end{solution}
\begin{example}[imtihon darajasi]
Avtomobil $100$ km yo'lga $8{,}5$ l benzin sarflaydi. $1$ l benzin $11{,}2$ ming so'm. $250$ km yo'l uchun benzinga necha so'm kerak?
\end{example}
\begin{solution}
$250$ km — bu $2{,}5$ marta $100$ km: $8{,}5 \cdot 2{,}5 = 21{,}25$ l. Narxi: $21{,}25 \cdot 11{,}2$: $\ 2125 \cdot 112 = 238000$, kasr raqamlari $2 + 1 = 3$ ta: $238{,}000 = 238$ ming so'm.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — ayirish: o'n ikki butun o'ndan besh ayiruv to'rt butun yuzdan yetmish sakkiz. Kamayuvchida kasr raqami bitta, ayriluvchida ikkita — oxiriga nol yozib tenglashtiramiz. Javob yetti butun yuzdan yetmish ikki. Qo'shib tekshiramiz — o'n ikki butun yuzdan ellik chiqdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $12{,}50 - 4{,}78 = 7{,}72$`, color: BLUE },
            { type: 'write', text: r`Tekshiruv: $7{,}72 + 4{,}78 = 12{,}50$`, color: GREEN },
            {
              type: 'write',
              text: r`2) $2{,}4 \cdot 1{,}25$: $\ 24 \cdot 125 = 3000$`,
              color: BLUE,
            },
            { type: 'write', text: r`$1 + 2 = 3$ raqam: $\ 3{,}000 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisini ham ko'rdingiz: ikki butun o'ndan to'rtni bir butun yuzdan yigirma beshga ko'paytirdik. Yigirma to'rt karra bir yuz yigirma besh — uch ming, kasr raqamlari jami uchta, demak uch butun mingdan nol, ya'ni uch. Endi darsning boshidagi olma: o'n ikki ming besh yuz so'mdan ikki butun o'ndan to'rt kilogramm. Hisoblang.`,
          board: [{ type: 'write', text: r`3) $12{,}5 \cdot 2{,}4 = \ ?$ ming so'm`, color: RED }],
          check: {
            question: r`$2{,}4$ kg olma necha ming so'm turadi ($1$ kg — $12{,}5$ ming so'm)?`,
            choices: ['$3$', '$30$', '$300$', r`$14{,}9$`],
            answerIndex: 1,
            explanation: r`$125 \cdot 24 = 3000$, kasr raqamlari $2$ ta: $30{,}00 = 30$ ming so'm. $14{,}9$ — qo'shib yuborilgan, $12{,}5 + 2{,}4$.`,
          },
        },
        {
          say: r`Malikaning mevasi ham endi to'g'ri hisoblanadi: to'rt butun yuzdan o'n besh kilogramm. To'rtinchi misol — amallar tartibi. Avval qavs: uch butun o'ndan olti qo'shuv bir butun o'ndan to'rt — besh. Keyin ko'paytirish va bo'lish: besh karra nol butun o'ndan besh — ikki butun o'ndan besh; nol butun yuzdan yetmish beshni nol butun yuzdan yigirma beshga bo'lsak — uch. Oxirida qo'shamiz: besh butun o'ndan besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $(3{,}6 + 1{,}4) \cdot 0{,}5 + 0{,}75 : 0{,}25$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 5 \cdot 0{,}5 + 75 : 25$` },
            { type: 'write', text: r`$= 2{,}5 + 3 = 5{,}5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Avtomobil yuz kilometrga sakkiz butun o'ndan besh litr benzin sarflaydi. Ikki yuz ellik kilometr — bu yuz kilometrning ikki yarim marta ko'pi. Demak, benzin sakkiz butun o'ndan besh karra ikki butun o'ndan besh — yigirma bir butun yuzdan yigirma besh litr.`,
          board: [
            { type: 'write', text: r`5) $100$ km — $8{,}5$ l; $\ 250$ km — ?`, color: BLUE },
            { type: 'write', text: r`$250 : 100 = 2{,}5$ marta` },
            { type: 'write', text: r`$8{,}5 \cdot 2{,}5 = 21{,}25$ l` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi narxini o'zingiz hisoblang: bir litr o'n bir ming ikki yuz so'm. Yigirma bir butun yuzdan yigirma beshni o'n bir butun o'ndan ikkiga ko'paytirasiz. Vergulsiz ko'paytirib, kasr raqamlarini sanashni unutmang.`,
          board: [{ type: 'write', text: r`$21{,}25 \cdot 11{,}2 = \ ?$ ming so'm`, color: RED }],
          check: {
            question: r`$250$ km yo'l uchun benzin necha ming so'm turadi?`,
            choices: ['$238$', r`$23{,}8$`, '$2380$', r`$212{,}5$`],
            answerIndex: 0,
            explanation: r`$2125 \cdot 112 = 238000$, kasr raqamlari $2 + 1 = 3$ ta: $238{,}000 = 238$ ming so'm.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Raqamlarni o'ng chetidan tekislash: «$2{,}35 + 1{,}8 = 2{,}53$» \emph{noto'g'ri}. To'g'risi: $2{,}35 + 1{,}80 = 4{,}15$. Qo'shish va ayirishda vergul vergul ostida bo'lishi shart.
\end{remark}
\begin{remark}[2-xato]
Ko'paytirishda vergulni qo'shishdagidek qo'yish: «$0{,}3 \cdot 0{,}2 = 0{,}6$» \emph{noto'g'ri}. Kasr raqamlari $1 + 1 = 2$ ta: $0{,}06$. Bir dan kichik ikki sonning ko'paytmasi ularning har biridan kichik bo'ladi.
\end{remark}
\begin{remark}[3-xato]
Bo'lishda vergulni faqat bo'luvchida surish: «$7{,}2 : 0{,}9 = 7{,}2 : 9 = 0{,}8$» \emph{noto'g'ri}. Vergul ikkala sonda suriladi: $72 : 9 = 8$. Tekshiruv doim yordam beradi: $0{,}9 \cdot 0{,}8 = 0{,}72 \ne 7{,}2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — darsning boshida ko'rganimiz: raqamlarni o'ng chetidan tekislash. Ikki butun yuzdan o'ttiz besh qo'shuv bir butun o'ndan sakkiz — to'rt butun yuzdan o'n besh, ikki butun yuzdan ellik uch emas. Ikkinchi xato — ko'paytirishda vergulni qo'shishdagidek qo'yish. Nol butun o'ndan uch karra nol butun o'ndan ikki — yuzdan olti, o'ndan olti emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2{,}35 + 1{,}8 = 2{,}53$ ✗`, color: RED },
            { type: 'write', text: r`$2{,}35 + 1{,}80 = 4{,}15$ ✓`, color: GREEN },
            { type: 'write', text: r`$0{,}3 \cdot 0{,}2 = 0{,}6$ ✗`, color: RED },
            { type: 'write', text: r`$0{,}3 \cdot 0{,}2 = 0{,}06$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — bo'lishda vergulni faqat bo'luvchida surish. Shunda bo'linma o'n marta kichik chiqib qoladi. Vergul ikkala sonda bir xil xonaga suriladi! Eng ishonchli himoya — tekshiruv: bo'luvchini javobga ko'paytiring, bo'linuvchi chiqishi kerak.`,
          board: [
            { type: 'write', text: r`$7{,}2 : 0{,}9 = 0{,}8$ ✗`, color: RED },
            { type: 'write', text: r`$7{,}2 : 0{,}9 = 72 : 9 = 8$ ✓`, color: GREEN },
            { type: 'write', text: "Tekshiruv: bo'luvchi · bo'linma = bo'linuvchi", color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'rtta hisobdan faqat bittasi to'g'ri. Har birini qoidalarimiz bilan tekshiring va to'g'risini tanlang.`,
          board: [{ type: 'write', text: 'Qaysi hisob to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi hisob to‘g‘ri?',
            choices: [
              r`$2{,}35 + 1{,}8 = 2{,}53$`,
              r`$0{,}3 \cdot 0{,}2 = 0{,}6$`,
              r`$7{,}2 : 0{,}9 = 8$`,
              r`$1{,}5 \cdot 4 = 0{,}6$`,
            ],
            answerIndex: 2,
            explanation: r`$72 : 9 = 8$ — to'g'ri. Qolganlari: $2{,}35 + 1{,}8 = 4{,}15$; $\ 0{,}3 \cdot 0{,}2 = 0{,}06$; $\ 1{,}5 \cdot 4 = 6$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qo'shish va ayirish: vergul vergul ostida, kasr raqamlarini nol bilan tenglashtiramiz.
\item Ko'paytirish: vergulsiz ko'paytiramiz, kasr raqamlari soni ko'paytuvchilardagi sonlar yig'indisiga teng.
\item $10$, $100$, $1000$ ga ko'paytirishda vergul o'ngga, bo'lishda chapga suriladi.
\item O'nli kasrga bo'lish: ikkala sonda vergulni surib, bo'luvchini natural songa aylantiramiz.
\item Har doim tekshiring: javob mantiqan to'g'ri o'lchamdami?
\end{itemize}
\textbf{Keyingi mavzular:} foizlar, o'rta arifmetik, oddiy va o'nli kasrlar bilan aralash hisoblar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qo'shish va ayirishda vergul vergul ostida. Ko'paytirishda vergulsiz ko'paytirib, kasr raqamlarini sanaymiz. O'nga, yuzga ko'paytirish — vergulni o'ngga surish. O'nli kasrga bo'lishda esa avval bo'luvchini natural songa aylantiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$+,\ -$: vergul vergul ostida` },
            { type: 'write', text: r`$\cdot$: kasr raqamlari soni qo'shiladi` },
            { type: 'write', text: r`$:$ bo'luvchini natural songa aylantiramiz` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`O'nli kasrlar har kuni kerak: do'kondagi narx, bozordagi tarozi, benzin va masofa. Keyingi darslarda foizlarni o'rganamiz — ular ham o'nli kasrlar bilan hisoblanadi. Mashqlarda har bir javobni bir soniya o'ylab tekshiring: u mantiqan to'g'ri o'lchamdami? Omad!`,
          board: [
            { type: 'write', text: "Keyin: foizlar, o'rta arifmetik" },
            { type: 'write', text: 'Javob mantiqan to‘g‘rimi? — tekshiring', color: GREEN },
          ],
        },
      ],
    },
  ],
};
