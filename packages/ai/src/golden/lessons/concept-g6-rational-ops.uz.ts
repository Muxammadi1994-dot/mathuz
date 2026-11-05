import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Tushuncha darsi: musbat va manfiy sonlar ustida amallar, ishoralar qoidasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s3',
  conceptId: 'g6-rational-ops',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Musbat va manfiy sonlar ustida amallar',
    objectives: [
      "Bir xil va har xil ishorali sonlarni qo'sha oladi",
      "Ayirishni qarama-qarshi sonni qo'shishga keltiradi",
      "Ko'paytirish va bo'lishda ishoralar qoidasini asoslaydi va qo'llaydi",
      'Manfiy sonli ifodalarni amallar tartibi bilan hisoblaydi, −3² va (−3)² ni farqlaydi',
    ],
    prerequisites: [
      "Koordinata to'g'ri chizig'i",
      'Sonning moduli, qarama-qarshi sonlar',
      'Amallar tartibi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: son o'qi va modul",
        goal: "Manfiy sonlarning son o'qidagi o'rnini, modul va qarama-qarshi sonlarni yangilash",
        keyPoints: ['|−5| = 5', '5 va −5 — qarama-qarshi', '−3 > −7'],
        exampleIdeas: ['|−8| = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Harorat va qarz',
        goal: "Manfiy sonlar bilan hisoblash hayotda zarurligini ko'rsatish",
        keyPoints: ['Ertalab −6°, 9° ga isidi', "5 000 so'm qarz, yana 3 000 so'm qarz"],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Son o'qida yuramiz",
        goal: "Qo'shishni son o'qida harakat sifatida kashf qilish",
        keyPoints: [
          "+ musbat — o'ngga, + manfiy — chapga",
          '−2 + 5 = 3',
          '3 + (−7) = −4',
          '−2 + (−3) = −5',
        ],
        exampleIdeas: ['−4 + 9 = 5'],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Ishoralar qoidalari va ularning sababi',
        goal: "Qo'shish, ayirish, ko'paytirish va bo'lish qoidalari; (−)·(−) = + ni asoslash",
        keyPoints: [
          "Bir xil ishora: modullar qo'shiladi",
          'Har xil ishora: katta moduldan kichigi ayiriladi',
          'a − b = a + (−b)',
          'Ko‘paytma qatori: 3·(−2), 2·(−2), …, (−1)·(−2) = 2',
        ],
        exampleIdeas: ['−8 − (−3) = −5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ishorani birinchi aniqlaymiz',
        goal: "Ko'paytma ishorasini manfiy ko'paytuvchilar soni bo'yicha aniqlash",
        keyPoints: ['Avval ishora, keyin modul', 'Manfiylar soni juft → +, toq → −'],
        exampleIdeas: ['(−2)·(−3)·(−5) = −30', '(−1)·(−2)·(−3)·(−4) = 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Qo'shish-ayirish → aralash amallar → kasrlar → harorat → darajali ifoda",
        keyPoints: [
          '−15 + 8 − (−4)',
          '(−36) : (−4) + (−5) · 3',
          '−3/4 + 1/6',
          "Tog': +12°, har km da −6°, 3,5 km",
          '(−2)³ − (−3)² : (−1)⁵',
        ],
        exampleIdeas: ['−3', '−6', '−7/12', '−9°', '1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ayirishda ishora, ko‘paytmada ishora, −3² va (−3)² farqi',
        keyPoints: ['−8 − (−3) ≠ −11', '(−2)·(−3) ≠ −6', '−3² = −9, (−3)² = 9', '−5 + 3 ≠ −8'],
        exampleIdeas: ['−4² + (−4)² = 0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Ishoralar qoidalarini jamlash',
        keyPoints: [
          "Qo'shish — son o'qida yurish.",
          "Ayirish — qarama-qarshi sonni qo'shish.",
          "Ko'paytirish va bo'lish: bir xil ishora → +, har xil → −.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Koordinata to'g'ri chizig'ida noldan o'ngda musbat, chapda manfiy sonlar joylashadi. Ikki sondan o'ngda turgani katta: $-3 > -7$.

Sonning \textbf{moduli} — son o'qida shu sondan nolgacha bo'lgan masofa: $|5| = 5$, $\ |-5| = 5$, $\ |0| = 0$. Faqat ishorasi bilan farq qiladigan sonlar \textbf{qarama-qarshi} sonlar deyiladi: $5$ va $-5$. Qarama-qarshi sonlar yig'indisi nolga teng: $5 + (-5) = 0$.`,
      steps: [
        {
          say: r`Salom! Bugun manfiy sonlar bilan hisoblashni o'rganamiz — algebraning eng ko'p ishlatiladigan ko'nikmasi. Avval son o'qini eslaylik. Noldan o'ngda musbat sonlar, chapda manfiy sonlar. O'ngda turgan son katta, shuning uchun minus uch minus yettidan katta.`,
          board: [
            { type: 'write', text: "Son o'qi", color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'point', at: [-7, 0], label: '−7' },
            { type: 'point', at: [-3, 0], label: '−3' },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'point', at: [5, 0], label: '5' },
            { type: 'write', text: r`$-3 > -7$: $\ -3$ o'ngroqda` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Sonning moduli — son o'qida shu sondan nolgacha masofa. Minus beshning moduli besh, beshning moduli ham besh: ikkalasi noldan besh birlik uzoqda. Besh va minus besh — qarama-qarshi sonlar, ularning yig'indisi nol.`,
          board: [
            { type: 'line', from: [-5, -2], to: [0, -2], color: RED },
            { type: 'line', from: [0, -2], to: [5, -2], color: GREEN },
            { type: 'point', at: [-5, -2], label: '−5' },
            { type: 'point', at: [5, -2], label: '5' },
            { type: 'write', text: r`$|-5| = |5| = 5$` },
            { type: 'write', text: r`$5 + (-5) = 0$ — qarama-qarshi sonlar`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Minus sakkizning moduli nechaga teng? Modul — bu masofa ekanini eslang.`,
          board: [{ type: 'write', text: r`$|-8| = \ ?$`, color: RED }],
          check: {
            question: r`$|-8|$ nimaga teng?`,
            choices: ['$-8$', '$8$', '$0$', r`$\frac{1}{8}$`],
            answerIndex: 1,
            explanation: r`$-8$ noldan $8$ birlik uzoqda: $|-8| = 8$. Modul — masofa, u manfiy bo'lmaydi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ertalab havo harorati $-6^\circ$ edi, tushgacha $9^\circ$ ga isidi. Tushda harorat necha gradus bo'ldi?
\end{example}
\begin{example}
Sardor do'stidan $5000$ so'm qarz oldi, keyin yana $3000$ so'm qarz oldi. Uning hisobi qanday?
\end{example}
Qarzni manfiy son bilan belgilasak, $-5000 + (-3000) = -8000$. Haroratda esa $-6 + 9 = 3$. Bunday hisoblarni ishonch bilan bajarish uchun musbat va manfiy sonlar ustida amallar qoidalari kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savollar. Ertalab havo minus olti gradus edi, tushgacha to'qqiz gradusga isidi. Tushda necha gradus? Yana biri: Sardor besh ming so'm qarz oldi, keyin yana uch ming so'm qarz oldi. Uning hisobida nima bor?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Harorat: $-6^\circ$, keyin $+9^\circ$ → ?`, color: BLUE },
            { type: 'write', text: r`Qarz: $-5000$, yana $-3000$ → ?`, color: BLUE },
          ],
        },
        {
          say: r`Qarzni sezgi bilan hisoblaymiz: qarz ko'paydi, sakkiz ming so'm qarz, ya'ni minus sakkiz ming. Harorat esa nolgacha olti gradus ko'tarildi, yana uch gradus — plyus uch. Lekin minus uch ayiruv minus yetti kabi hisoblarda sezgi yetmaydi. Bugun qat'iy qoidalarni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$-6 + 9 = 3^\circ$`, color: GREEN },
            { type: 'write', text: r`$-5000 + (-3000) = -8000$`, color: GREEN },
            { type: 'write', text: r`$-3 - (-7) = \ ?$ — qoida kerak!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Qo'shishni son o'qida harakat deb tasavvur qilamiz: musbat son qo'shilsa — o'ngga, manfiy son qo'shilsa — chapga yuramiz.
\begin{itemize}
\item $-2 + 5$: $\ -2$ dan $5$ birlik o'ngga — $3$.
\item $3 + (-7)$: $\ 3$ dan $7$ birlik chapga — $-4$.
\item $-2 + (-3)$: $\ -2$ dan $3$ birlik chapga — $-5$.
\end{itemize}
Kuzatuv: ishoralar bir xil bo'lsa, modullar qo'shiladi va umumiy ishora qo'yiladi ($-2 + (-3) = -5$); ishoralar har xil bo'lsa, katta moduldan kichigi ayiriladi va moduli katta sonning ishorasi qo'yiladi ($3 + (-7) = -4$).`,
      steps: [
        {
          say: r`Keling, qoidani o'zimiz topamiz. Qo'shishni son o'qida yurish deb tasavvur qilamiz: musbat son qo'shsak o'ngga, manfiy son qo'shsak chapga yuramiz. Minus ikkidan besh qadam o'ngga yursak — uchga kelamiz. Uchdan yetti qadam chapga yursak — minus to'rtga kelamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'line', from: [-2, 1], to: [3, 1], color: GREEN },
            { type: 'point', at: [-2, 1], label: '−2' },
            { type: 'point', at: [3, 1], label: '3' },
            { type: 'line', from: [3, -1], to: [-4, -1], color: RED },
            { type: 'point', at: [-4, -1], label: '−4' },
            { type: 'write', text: r`$-2 + 5 = 3$ — o'ngga $5$`, color: GREEN },
            { type: 'write', text: r`$3 + (-7) = -4$ — chapga $7$`, color: RED },
          ],
        },
        {
          say: r`Yana bittasi: minus ikkiga minus uchni qo'shamiz — minus ikkidan uch qadam chapga, minus beshga keldik. Qonuniyatni payqadingizmi? Ishoralar bir xil bo'lsa, modullar qo'shiladi, ishora saqlanadi. Ishoralar har xil bo'lsa, katta moduldan kichigini ayiramiz va moduli katta sonning ishorasini qo'yamiz.`,
          board: [
            { type: 'write', text: r`$-2 + (-3) = -5$ — chapga $3$` },
            { type: 'write', text: "Bir xil ishora: modullar qo'shiladi", color: BLUE },
            { type: 'write', text: 'Har xil: katta moduldan kichigi ayiriladi', color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz. Minus to'rtga to'qqizni qo'shing. Son o'qida minus to'rtdan qaysi tomonga va necha qadam yurasiz?`,
          board: [{ type: 'write', text: r`$-4 + 9 = \ ?$`, color: RED }],
          check: {
            question: r`$-4 + 9$ nimaga teng?`,
            choices: ['$-13$', '$13$', '$5$', '$-5$'],
            answerIndex: 2,
            explanation: r`Ishoralar har xil: $9 - 4 = 5$, moduli katta son $9$ musbat — javob $5$. Son o'qida: $-4$ dan $9$ qadam o'ngga.`,
          },
        },
      ],
    },
    /* 4. rules */
    {
      materialLatex: r`\begin{rule}[qo'shish]
Bir xil ishorali sonlarni qo'shishda modullar qo'shiladi va umumiy ishora qo'yiladi: $-8 + (-3) = -11$. Har xil ishorali sonlarni qo'shishda katta moduldan kichigi ayiriladi va moduli katta sonning ishorasi qo'yiladi: $-8 + 3 = -5$.
\end{rule}
\begin{rule}[ayirish]
Ayirish qarama-qarshi sonni qo'shishga almashtiriladi: $a - b = a + (-b)$. Sababi: $(a + (-b)) + b = a + 0 = a$, ya'ni $a + (-b)$ ga $b$ ni qo'shsak, $a$ chiqadi — ayirmaning ta'rifi aynan shu. Masalan, $-8 - (-3) = -8 + 3 = -5$.
\end{rule}
\begin{rule}[ko'paytirish va bo'lish]
Modullar ko'paytiriladi (bo'linadi); ishoralar bir xil bo'lsa natija musbat, har xil bo'lsa manfiy: $(-6) \cdot (-4) = 24$, $\ (-24) : 3 = -8$.
\end{rule}
Nega $(-1) \cdot (-2) = 2$? Ko'paytmalar qatoriga qaraymiz: $3 \cdot (-2) = -6$, $2 \cdot (-2) = -4$, $1 \cdot (-2) = -2$, $0 \cdot (-2) = 0$. Birinchi ko'paytuvchi $1$ ga kamayganda natija har safar $2$ ga ortadi. Qonuniyat davom etsa, $(-1) \cdot (-2) = 2$, $\ (-2) \cdot (-2) = 4$. Bo'lish ko'paytirishga teskari amal bo'lgani uchun uning ishoralar qoidasi ham xuddi shunday: $(-24) : 3 = -8$, chunki $3 \cdot (-8) = -24$.`,
      steps: [
        {
          say: r`Kashf qilganimizni qoida qilib yozamiz. Bir xil ishorali sonlarni qo'shishda modullar qo'shiladi: minus sakkiz qo'shuv minus uch — minus o'n bir. Har xil ishorali sonlarda katta moduldan kichigi ayiriladi: minus sakkiz qo'shuv uch — minus besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish", color: BLUE },
            { type: 'write', text: r`$-8 + (-3) = -11$ — bir xil ishora` },
            { type: 'write', text: r`$-8 + 3 = -5$ — har xil ishora` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ayirish esa qo'shishga aylanadi: a ayiruv b — bu a qo'shuv minus b. Nega? Agar a qo'shuv minus b ga b ni qo'shsak, a chiqadi — ayirma aynan shunday son bo'lishi kerak. Demak, minus sakkiz ayiruv minus uch — minus sakkiz qo'shuv uch.`,
          board: [
            { type: 'write', text: 'Ayirish', color: BLUE },
            { type: 'formula', latex: r`a - b = a + (-b)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Sabab: $(a + (-b)) + b = a$` },
          ],
        },
        {
          say: r`Endi ko'paytirish. Nega minus karra minus plyus? Qatorga qarang: uch karra minus ikki — minus olti, ikki karra minus ikki — minus to'rt, bir karra — minus ikki, nol karra — nol. Har safar natija ikkiga ortyapti. Qonuniyat davom etsa, minus bir karra minus ikki — plyus ikki! Shunday qilib, ishoralar bir xil bo'lsa plyus, har xil bo'lsa minus. Bo'lishda ham xuddi shunday.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3 \cdot (-2) = -6$` },
            { type: 'write', text: r`$2 \cdot (-2) = -4$` },
            { type: 'write', text: r`$1 \cdot (-2) = -2$` },
            { type: 'write', text: r`$0 \cdot (-2) = 0$` },
            { type: 'write', text: r`$(-1) \cdot (-2) = 2$ — har safar $+2$`, color: GREEN },
            { type: 'write', text: r`$(-)\cdot(-) = +$, $\ (-)\cdot(+) = -$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz: minus sakkiz ayiruv minus uchni hisoblang. Avval ayirishni qo'shishga aylantiring, keyin qo'shish qoidasini qo'llang.`,
          board: [{ type: 'write', text: r`$-8 - (-3) = \ ?$`, color: RED }],
          check: {
            question: r`$-8 - (-3)$ nimaga teng?`,
            choices: ['$-11$', '$-5$', '$5$', '$11$'],
            answerIndex: 1,
            explanation: r`$-8 - (-3) = -8 + 3 = -5$. $\ -11$ — ayirishni qo'shishga aylantirmay, ishorani yo'qotish natijasi.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ko'paytmaning ishorasi]
Avval ishorani, keyin modulni topamiz. Bir nechta sonning ko'paytmasida (noldan farqli ko'paytuvchilarda) manfiy ko'paytuvchilar soni \emph{juft} bo'lsa natija musbat, \emph{toq} bo'lsa manfiy.
\end{rule}
Masalan: $(-2) \cdot (-3) \cdot (-5)$ — uchta manfiy, toq: natija manfiy, modul $2 \cdot 3 \cdot 5 = 30$, javob $-30$. $\ (-1) \cdot (-2) \cdot (-3) \cdot (-4)$ — to'rtta manfiy, juft: javob $24$. Manfiy sonning juft darajasi musbat, toq darajasi manfiy: $(-2)^4 = 16$, $\ (-2)^3 = -8$.`,
      steps: [
        {
          say: r`Endi usul. Ko'p ko'paytuvchili ifodada avval ishorani, keyin modulni topamiz. Har ikki minus bir-birini plyusga aylantiradi. Shuning uchun manfiy ko'paytuvchilar soni juft bo'lsa — plyus, toq bo'lsa — minus. Minus ikki, minus uch, minus besh: uchta minus — natija manfiy, modul o'ttiz, javob minus o'ttiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Avval ishora, keyin modul', color: BLUE },
            { type: 'write', text: r`Manfiylar soni juft → $+$, toq → $-$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(-2) \cdot (-3) \cdot (-5)$: $3$ ta minus → $-30$` },
          ],
        },
        {
          say: r`Darajada ham shu qoida: minus ikkining to'rtinchi darajasi — to'rtta minus ikkining ko'paytmasi, juft, demak o'n olti. Minus ikkining kubi — uchta, toq, minus sakkiz. Ko'p minusli ifodada adashmaslikning siri — minuslarni sanash.`,
          board: [
            { type: 'write', text: r`$(-2)^4 = 16$ — juft daraja`, color: GREEN },
            { type: 'write', text: r`$(-2)^3 = -8$ — toq daraja`, color: RED },
          ],
        },
        {
          say: r`Endi siz: minus bir, minus ikki, minus uch va minus to'rtning ko'paytmasini toping. Avval minuslarni sanang.`,
          board: [{ type: 'write', text: r`$(-1)\cdot(-2)\cdot(-3)\cdot(-4) = \ ?$`, color: RED }],
          check: {
            question: r`$(-1)\cdot(-2)\cdot(-3)\cdot(-4)$ nimaga teng?`,
            choices: ['$-24$', '$24$', '$-10$', '$10$'],
            answerIndex: 1,
            explanation: r`To'rtta manfiy ko'paytuvchi — juft, natija musbat: $1 \cdot 2 \cdot 3 \cdot 4 = 24$. $\ -10$ va $10$ — ko'paytirish o'rniga qo'shish.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$-15 + 8 - (-4)$ ni hisoblang.
\end{example}
\begin{solution}
$-15 + 8 + 4 = -7 + 4 = -3$.
\end{solution}
\begin{example}
$(-36) : (-4) + (-5) \cdot 3$ ni hisoblang.
\end{example}
\begin{solution}
Avval bo'lish va ko'paytirish: $(-36) : (-4) = 9$, $\ (-5) \cdot 3 = -15$. So'ng $9 + (-15) = -6$.
\end{solution}
\begin{example}
$-\frac{3}{4} + \frac{1}{6}$ ni hisoblang.
\end{example}
\begin{solution}
Umumiy maxraj EKUK$(4;\ 6) = 12$: $\ -\frac{9}{12} + \frac{2}{12} = -\frac{7}{12}$.
\end{solution}
\begin{example}
Tog' etagida harorat $+12^\circ$. Har $1$ km ko'tarilganda harorat $6^\circ$ ga pasayadi. $3{,}5$ km balandlikda harorat qancha?
\end{example}
\begin{solution}
$12 + (-6) \cdot 3{,}5 = 12 - 21 = -9^\circ$.
\end{solution}
\begin{example}[imtihon darajasi]
$(-2)^3 - (-3)^2 : (-1)^5$ ni hisoblang.
\end{example}
\begin{solution}
$(-2)^3 = -8$, $\ (-3)^2 = 9$, $\ (-1)^5 = -1$. $\ 9 : (-1) = -9$. $\ -8 - (-9) = -8 + 9 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: minus o'n besh qo'shuv sakkiz ayiruv minus to'rt. Ayirishni qo'shishga aylantiramiz: plyus to'rt. Chapdan o'ngga: minus o'n besh qo'shuv sakkiz — minus yetti, qo'shuv to'rt — minus uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $-15 + 8 - (-4)$`, color: BLUE },
            { type: 'write', text: r`$= -15 + 8 + 4 = -7 + 4 = -3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — aralash amallar. Amallar tartibi o'zgarmaydi: avval bo'lish va ko'paytirish, keyin qo'shish. Minus o'ttiz oltini minus to'rtga bo'ling, minus beshni uchga ko'paytiring va natijalarni qo'shing.`,
          board: [{ type: 'write', text: r`2) $(-36) : (-4) + (-5) \cdot 3 = \ ?$`, color: RED }],
          check: {
            question: r`$(-36) : (-4) + (-5) \cdot 3$ nimaga teng?`,
            choices: ['$-6$', '$24$', '$-24$', '$6$'],
            answerIndex: 0,
            explanation: r`$(-36) : (-4) = 9$ (ishoralar bir xil), $\ (-5) \cdot 3 = -15$; $\ 9 + (-15) = -6$.`,
          },
        },
        {
          say: r`Uchinchisi — kasrlar. Qoidalar kasrlarda ham xuddi shunday ishlaydi. To'rtdan minus uch qo'shuv oltidan bir: umumiy maxraj o'n ikki. O'n ikkidan minus to'qqiz qo'shuv o'n ikkidan ikki — ishoralar har xil, to'qqizdan ikkini ayiramiz, ishora minus: o'n ikkidan minus yetti.`,
          board: [
            { type: 'write', text: r`3) EKUK$(4;\ 6) = 12$`, color: BLUE },
            {
              type: 'formula',
              latex: r`-\frac{3}{4} + \frac{1}{6} = -\frac{9}{12} + \frac{2}{12} = -\frac{7}{12}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — tog'dagi harorat. Etakda plyus o'n ikki gradus, har kilometrda olti gradus pasayadi. Uch yarim kilometrda o'zgarish — minus olti karra uch butun o'ndan besh, ya'ni minus yigirma bir. O'n ikki qo'shuv minus yigirma bir — minus to'qqiz gradus. Tog' cho'qqisida qor bejiz turmaydi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $12 + (-6) \cdot 3{,}5$`, color: BLUE },
            { type: 'write', text: r`$= 12 - 21 = -9^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`5) $(-2)^3 - (-3)^2 : (-1)^5$`, color: BLUE },
            { type: 'write', text: r`$(-2)^3 = -8$, $\ (-3)^2 = 9$, $\ (-1)^5 = -1$` },
          ],
        },
        {
          say: r`Va imtihon darajasidagi misol. Darajalarni hisobladik: minus sakkiz, to'qqiz va minus bir. Endi amallar tartibi: avval bo'lish, keyin ayirish. Har bir minusga e'tibor bering!`,
          board: [{ type: 'write', text: r`$-8 - 9 : (-1) = \ ?$`, color: RED }],
          check: {
            question: r`$(-2)^3 - (-3)^2 : (-1)^5$ nimaga teng?`,
            choices: ['$1$', '$-17$', '$17$', '$-1$'],
            answerIndex: 0,
            explanation: r`$9 : (-1) = -9$; $\ -8 - (-9) = -8 + 9 = 1$. $\ -17$ — bo'lishdagi ishorani yo'qotish ($-8 - 9$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ayirishda ishorani yo'qotish: «$-8 - (-3) = -11$» \emph{noto'g'ri}. $-8 - (-3) = -8 + 3 = -5$.
\end{remark}
\begin{remark}[2-xato]
Ko'paytmada ishorani qo'shishdagidek qo'yish: «$(-2) \cdot (-3) = -6$» \emph{noto'g'ri}. Ishoralar bir xil — natija musbat: $6$.
\end{remark}
\begin{remark}[3-xato]
$-3^2$ va $(-3)^2$ ni adashtirish. $-3^2 = -(3 \cdot 3) = -9$: daraja faqat $3$ ga tegishli. $(-3)^2 = (-3) \cdot (-3) = 9$: qavs ichidagi butun son darajaga ko'tariladi.
\end{remark}
\begin{remark}[4-xato]
Har xil ishorali sonlarda modullarni qo'shish: «$-5 + 3 = -8$» \emph{noto'g'ri}. Katta moduldan kichigi ayiriladi: $-5 + 3 = -2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ayirishda ishorani yo'qotish: minus sakkiz ayiruv minus uch minus o'n bir emas, minus besh. Ikkinchisi — ko'paytmada ishora: minus ikki karra minus uch — plyus olti. Uchinchisi — har xil ishorali sonlarda modullarni qo'shish: minus besh qo'shuv uch — minus ikki, minus sakkiz emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-8 - (-3) = -11$ ✗ $\quad -5$ ✓`, color: RED },
            { type: 'write', text: r`$(-2)\cdot(-3) = -6$ ✗ $\quad 6$ ✓`, color: RED },
            { type: 'write', text: r`$-5 + 3 = -8$ ✗ $\quad -2$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Eng ayyor xato — minus uch kvadrat va qavsdagi minus uchning kvadrati. Qavssiz yozilsa, daraja faqat uchga tegishli: uch kvadrat to'qqiz, oldidagi minus qoladi — minus to'qqiz. Qavs bilan yozilsa, butun minus uch kvadratga ko'tariladi — plyus to'qqiz.`,
          board: [
            { type: 'write', text: r`$-3^2 = -(3 \cdot 3) = -9$`, color: BLUE },
            { type: 'write', text: r`$(-3)^2 = (-3)\cdot(-3) = 9$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Minus to'rt kvadrat qo'shuv qavs ichidagi minus to'rtning kvadratini hisoblang. Qavslarga diqqat bilan qarang!`,
          board: [{ type: 'write', text: r`$-4^2 + (-4)^2 = \ ?$`, color: RED }],
          check: {
            question: r`$-4^2 + (-4)^2$ nimaga teng?`,
            choices: ['$32$', '$0$', '$-32$', '$16$'],
            answerIndex: 1,
            explanation: r`$-4^2 = -16$, $\ (-4)^2 = 16$; $\ -16 + 16 = 0$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qo'shish: bir xil ishorada modullar qo'shiladi; har xil ishorada katta moduldan kichigi ayiriladi, ishora — moduli kattaniki.
\item Ayirish: $a - b = a + (-b)$.
\item Ko'paytirish va bo'lish: bir xil ishora → $+$, har xil ishora → $-$.
\item Ko'p ko'paytuvchida: manfiylar soni juft → $+$, toq → $-$.
\item $-a^2 = -(a^2)$, $\ (-a)^2 = a^2$.
\end{itemize}
\textbf{Keyingi mavzular:} tenglamalar yechish, harfli ifodalarni soddalashtirish, koordinata tekisligi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qo'shish — son o'qida yurish: bir xil ishorada modullar qo'shiladi, har xil ishorada ayiriladi. Ayirish — qarama-qarshi sonni qo'shish. Ko'paytirish va bo'lishda: ishoralar bir xil bo'lsa plyus, har xil bo'lsa minus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a - b = a + (-b)` },
            { type: 'write', text: r`$(-)\cdot(-) = +$, $\ (-)\cdot(+) = -$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-3^2 = -9$, $\ (-3)^2 = 9$` },
          ],
        },
        {
          say: r`Bu qoidalar algebraning poydevori: tenglama, ifoda, funksiya — hamma joyda manfiy sonlar bor. Har bir misolda avval ishorani aniqlang, keyin modul bilan hisoblang. Shoshmasangiz, minuslar sizni aldolmaydi. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: tenglamalar, ifodalarni soddalashtirish' },
            { type: 'write', text: 'Avval ishora, keyin modul!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
