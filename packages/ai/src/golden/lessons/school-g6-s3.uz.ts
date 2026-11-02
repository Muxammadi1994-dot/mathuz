import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Musbat va manfiy sonlar, modul, ratsional sonlar ustida amallar, tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s3',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Ratsional sonlar: ishoralar qoidasi va tenglamalar',
    objectives: [
      "Musbat va manfiy sonlarni koordinata to'g'ri chizig'ida tasvirlay va taqqoslay oladi",
      'Sonning modulini masofa sifatida tushunadi va hisoblay oladi',
      "Ratsional sonlarni qo'shish, ayirish, ko'paytirish va bo'lishda ishoralar qoidasini qo'llay oladi",
      "Hadlarni o'tkazish yordamida chiziqli tenglamalarni yecha va javobni tekshira oladi",
    ],
    prerequisites: [
      'Koordinata nuri',
      "Kasrlarni qo'shish, ayirish, ko'paytirish va bo'lish",
      'Amallar tartibi',
      'Oddiy tenglamalar (x + a = b, ax = b)',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: koordinata nuri va kasrlar',
        goal: 'Koordinata nuri, unda sonlarni joylashtirish va kasrlar ustida amallarni yangilash',
        keyPoints: ['Nurda o‘ngdagi son katta', "Kasrlarni qo'shish/ayirish: umumiy maxraj"],
        exampleIdeas: ['0, 1, 2, 3 nurda', '3/4 − 1/2 = 1/4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Natural sonlar yetmaydigan hayotiy vaziyatlar: harorat, qarz',
        keyPoints: ['Harorat −5° dan 8° ga ko‘tarildi', '3 dan 7 ni ayirib bo‘ladimi?'],
        exampleIdeas: ['−5 + 8 = 3', '3 − 7 = −4'],
      },
      {
        id: 'integers',
        kind: 'define',
        title: 'Musbat va manfiy sonlar',
        goal: "Koordinata to'g'ri chizig'i, qarama-qarshi sonlar, butun va ratsional sonlar, taqqoslash",
        keyPoints: [
          'Noldan o‘ngda musbat, chapda manfiy sonlar',
          'Qarama-qarshi sonlar: 5 va −5',
          "Ratsional son — a/b ko'rinishidagi son",
          'O‘ngdagi son katta: −3 > −7',
        ],
        exampleIdeas: ['−3 > −7', '−2/3 ratsional'],
      },
      {
        id: 'absolute',
        kind: 'define',
        title: 'Sonning moduli',
        goal: 'Modulni noldan masofa sifatida ta’riflash va hisoblash',
        keyPoints: [
          '|a| — a dan 0 gacha masofa',
          '|7| = |−7| = 7, |0| = 0',
          '|a − b| — nuqtalar orasidagi masofa',
          '|x| = 4 → x = 4 yoki x = −4',
        ],
        exampleIdeas: ['|−3 − 5| = 8', '|x − 2| = 5 → 7 yoki −3'],
      },
      {
        id: 'ops',
        kind: 'method',
        title: 'Amallar: ishoralar qoidasi',
        goal: "Qo'shishni son o'qida harakat sifatida ko'rib, qo'shish, ayirish, ko'paytirish va bo'lish qoidalarini chiqarish",
        keyPoints: [
          "Bir xil ishora: modullar qo'shiladi, umumiy ishora",
          'Har xil ishora: katta moduldan kichigi ayiriladi, kattasining ishorasi',
          'Ayirish: a − b = a + (−b)',
          "Ko'paytirish/bo'lish: ishoralar bir xil → +, har xil → −",
        ],
        exampleIdeas: ['−8 + 3 = −5', '−8 + (−3) = −11', '−8 − (−3) = −5', '(−6)·(−4) = 24'],
      },
      {
        id: 'equations',
        kind: 'method',
        title: 'Tenglamalar yechish',
        goal: "Hadni qarama-qarshi ishora bilan o'tkazish va ikkala qismni bir songa bo'lish",
        keyPoints: [
          "Qo'shiluvchini boshqa qismga qarama-qarshi ishora bilan o'tkazamiz",
          "Ikkala qismni noldan farqli bir xil songa bo'lamiz",
          'Javobni tenglamaga qo‘yib tekshiramiz',
        ],
        exampleIdeas: ['3x + 7 = −8 → x = −5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: ayirish → amallar tartibi → kasrlar → tenglama → qavsli tenglama',
        keyPoints: [
          'Manfiy sonni ayirish',
          'Ifodada ishoralar va amallar tartibi',
          'Manfiy kasrlar',
          "Noma'lum ikki tomonda",
          'Qavsli tenglama',
        ],
        exampleIdeas: [
          '−8 − (−3) = −5',
          '(−6)·(−4) − 30 : (−5) = 30',
          '−3/4 + 1/2 = −1/4; (−2/3)·9/4 = −3/2',
          '5x − 4 = 2x + 11 → x = 5',
          '2(x − 3) − 3(x + 1) = −4 → x = −5',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '−8 − (−3) = −11 deb yozish',
          '(−2)·(−3) = −6 deb yozish',
          "Hadni o'tkazganda ishorani o'zgartirmaslik",
          '|x| = 4 ning bitta ildizini yozish',
        ],
        exampleIdeas: ['3x + 7 = −8 → 3x = −1 ✗', '|−3 + 1| = 4 ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy qoidalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Koordinata to'g'ri chizig'ida o'ngdagi son katta, sonning moduli esa undan nolgacha bo'lgan masofa bo'lib, hech qachon manfiy bo'lmaydi.",
          "Ayirishni qarama-qarshi sonni qo'shishga almashtiramiz, ko'paytirish va bo'lishda esa bir xil ishorali sonlardan musbat, har xil ishoralilardan manfiy natija chiqadi.",
          "Tenglamada hadni boshqa qismga qarama-qarshi ishora bilan o'tkazamiz, ikkala qismni bir xil songa bo'lamiz va javobni tenglamaga qo'yib tekshiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Koordinata nuri} — boshlang'ich nuqtasi $O$ (son $0$), birlik kesmasi va yo'nalishi berilgan nur. Nurda o'ngroqda turgan son kattaroq: $1 < 2 < 3$.
\begin{rule}
Kasrlarni qo'shish va ayirish uchun ularni umumiy maxrajga keltiramiz:
\[ \frac{3}{4} - \frac{1}{2} = \frac{3}{4} - \frac{2}{4} = \frac{1}{4}. \]
\end{rule}
Bugun bu bilimlarni \textbf{manfiy sonlar}ga ham tatbiq qilamiz.`,
      steps: [
        {
          say: r`Salom! Bugun sonlar olamini kengaytiramiz — noldan kichik sonlar bilan tanishamiz. Avval eslaylik: koordinata nurida sonlar noldan boshlab o'ngga qarab joylashadi. Qarang, o'ngroqdagi son har doim katta.`,
          board: [
            { type: 'write', text: 'Koordinata nuri', color: BLUE },
            { type: 'line', from: [0, -3], to: [8, -3] },
            { type: 'point', at: [0, -3], label: '0' },
            { type: 'point', at: [2, -3], label: '1' },
            { type: 'point', at: [4, -3], label: '2' },
            { type: 'point', at: [6, -3], label: '3' },
            { type: 'write', text: r`$1 < 2 < 3$: o'ngdagi katta` },
          ],
        },
        {
          say: r`Kasrlar ham kerak bo'ladi. Qo'shish va ayirishda kasrlarni umumiy maxrajga keltiramiz. Qani, to'rtdan uchdan ikkidan birni ayiring!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Umumiy maxraj', color: BLUE },
            { type: 'write', text: r`$\frac{3}{4} - \frac{1}{2} = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\frac{3}{4} - \frac{1}{2}$ nimaga teng?`,
            choices: [r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$\frac{2}{6}$`, r`$\frac{3}{8}$`],
            answerIndex: 0,
            explanation: r`$\frac{1}{2} = \frac{2}{4}$, demak $\frac{3}{4} - \frac{2}{4} = \frac{1}{4}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[harorat]
Ertalab termometr $5^\circ$ sovuqni ko'rsatdi, kunduzi havo $8^\circ$ ga isidi. Kunduzi harorat qancha bo'ldi?
\end{example}
\begin{example}[hisob]
Kartangizda $3$ ming so'm bor, siz $7$ ming so'mlik narsa oldingiz (bank qarz berdi). Hisobingizda qancha qoldi?
\end{example}
Natural sonlarda $3 - 7$ ni hisoblab bo'lmaydi. Bunday holatlar uchun \textbf{manfiy sonlar} kerak: $3 - 7 = -4$.`,
      steps: [
        {
          say: r`Qishda termometr nol darajadan pastni ko'rsatadi — masalan, besh daraja sovuq. Buni minus besh deb yozamiz. Kunduzi havo sakkiz darajaga isisa, harorat qancha bo'ladi? Termometrda yuqoriga sanaymiz: plyus uch daraja.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Termometr', color: BLUE },
            { type: 'line', from: [0, -7], to: [0, 5] },
            { type: 'point', at: [0, 0], label: '0°' },
            { type: 'point', at: [0, -5], label: '−5°' },
            { type: 'point', at: [0, 3], label: '+3°' },
            { type: 'line', from: [1, -5], to: [1, 3], color: RED },
            { type: 'write', text: r`$-5 + 8 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Yana bir misol: kartada uch ming so'm bor, siz yetti ming so'mlik narsa oldingiz. Uchdan yettini ayirib bo'ladimi? Natural sonlar bilan — yo'q! Lekin hayotda bunday bo'ladi: siz to'rt ming so'm qarzdorsiz, ya'ni minus to'rt.`,
          board: [
            { type: 'write', text: r`$3 - 7 = \ ?$`, color: RED },
            { type: 'write', text: r`Qarz $4$ ming: $3 - 7 = -4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. integers */
    {
      materialLatex: r`\begin{definition}
Koordinata to'g'ri chizig'ida noldan o'ngda \textbf{musbat}, chapda \textbf{manfiy} sonlar joylashadi. $-3$ «minus uch» deb o'qiladi. Nol musbat ham, manfiy ham emas.
\end{definition}
\begin{definition}
Faqat ishorasi bilan farq qiladigan sonlar \textbf{qarama-qarshi sonlar} deyiladi: $5$ va $-5$, $\ \frac{2}{3}$ va $-\frac{2}{3}$. Nolning qarama-qarshisi — o'zi.
\end{definition}
\textbf{Butun sonlar}: $\dots, -2, -1, 0, 1, 2, \dots$ \textbf{Ratsional son} — $\frac{a}{b}$ ko'rinishida yozish mumkin bo'lgan son ($a$ butun, $b$ natural): $-\frac{2}{3}$, $\ 0{,}5$, $\ -4$.
\begin{rule}[taqqoslash]
Ikki sondan koordinata to'g'ri chizig'ida o'ngda turgani katta. Har qanday manfiy son noldan kichik, nol har qanday musbat sondan kichik. Shuning uchun $-3 > -7$: $-3$ nolga yaqinroq.
\end{rule}`,
      steps: [
        {
          say: r`Endi nurni chapga davom ettiramiz va koordinata to'g'ri chizig'i hosil bo'ladi. Noldan o'ngda musbat, chapda manfiy sonlar. Qarang: uch va minus uch noldan bir xil uzoqlikda, faqat qarama-qarshi tomonda — ular qarama-qarshi sonlar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Koordinata to'g'ri chizig'i", color: BLUE },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [3, -2], label: '3' },
            { type: 'point', at: [-3, -2], label: '−3' },
            { type: 'point', at: [-7, -2], label: '−7' },
            { type: 'write', text: r`$3$ va $-3$ — qarama-qarshi sonlar`, color: GREEN },
          ],
        },
        {
          say: r`Butun sonlar — natural sonlar, ularga qarama-qarshi sonlar va nol. Agar kasrlarni ham qo'shsak, ratsional sonlar hosil bo'ladi: har birini kasr ko'rinishida yozish mumkin. Minus uchdan ikki, nol butun beshdan, minus to'rt — hammasi ratsional sonlar.`,
          board: [
            { type: 'write', text: r`Butun: $\dots, -2, -1, 0, 1, 2, \dots$` },
            {
              type: 'write',
              text: r`Ratsional: $\frac{a}{b}$; $\ -\frac{2}{3}$, $0{,}5$, $-4$`,
              color: BLUE,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Taqqoslash qoidasi o'sha: o'ngdagi son katta. Minus uch minus yettidan o'ngda turibdi, demak minus uch katta. Harorat bilan tekshiring: minus uch daraja minus yetti darajadan issiqroq! Qani, to'g'ri yozuvni tanlang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'ngdagi son katta", color: RED },
            { type: 'write', text: r`manfiy $< 0 <$ musbat` },
            { type: 'write', text: r`$-3 \ ? \ -7$`, color: RED },
          ],
          check: {
            question: r`Qaysi yozuv to'g'ri?`,
            choices: [r`$-3 > -7$`, r`$-7 > -3$`, r`$-3 < -7$`, r`$0 < -3$`],
            answerIndex: 0,
            explanation: r`$-3$ son o'qida $-7$ dan o'ngda (nolga yaqinroq), demak $-3 > -7$.`,
          },
        },
      ],
    },
    /* 4. absolute */
    {
      materialLatex: r`\begin{definition}
Sonning \textbf{moduli} — koordinata to'g'ri chizig'ida shu sondan nolgacha bo'lgan masofa. Belgilanishi: $|a|$.
\end{definition}
\[ |7| = 7, \qquad |-7| = 7, \qquad |0| = 0. \]
\begin{property}
\begin{itemize}
\item Musbat son va nolning moduli o'ziga teng; manfiy sonning moduli unga qarama-qarshi songa teng: $a < 0$ bo'lsa, $|a| = -a$.
\item Modul hech qachon manfiy bo'lmaydi; qarama-qarshi sonlarning modullari teng.
\item $|a - b|$ — koordinatalari $a$ va $b$ bo'lgan nuqtalar orasidagi masofa: $|-3 - 5| = |-8| = 8$.
\end{itemize}
\end{property}
\begin{example}
$|x| = 4$ tenglama ikki ildizga ega: $x = 4$ va $x = -4$. $\ |x - 2| = 5$ dan $x - 2 = 5$ yoki $x - 2 = -5$, ya'ni $x = 7$ yoki $x = -3$.
\end{example}`,
      steps: [
        {
          say: r`Endi yangi tushuncha — modul. Sonning moduli — undan nolgacha bo'lgan masofa. Yetti noldan yetti qadam o'ngda, minus yetti esa yetti qadam chapda. Masofa doim musbat, shuning uchun ikkalasining moduli yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Modul $|a|$ — noldan masofa`, color: BLUE },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [7, -2], label: '7' },
            { type: 'point', at: [-7, -2], label: '−7' },
            { type: 'line', from: [-7, -1], to: [0, -1], color: RED },
            { type: 'line', from: [0, -1], to: [7, -1], color: GREEN },
            { type: 'write', text: r`$|7| = 7$, $\ |-7| = 7$, $\ |0| = 0$`, color: GREEN },
          ],
        },
        {
          say: r`Modul bilan masofani ham topamiz: ikki nuqta orasidagi masofa — ular ayirmasining moduli. Minus uchdan beshgacha sakkiz qadam. Yana muhim narsa: moduli to'rtga teng sonlar ikkita — to'rt va minus to'rt!`,
          board: [
            { type: 'write', text: r`$|a - b|$ — orasidagi masofa`, color: BLUE },
            { type: 'write', text: r`$|-3 - 5| = |-8| = 8$` },
            { type: 'write', text: r`$|x| = 4$: $\ x = 4$ yoki $x = -4$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi bir tuzoqli savol. Modul ichida ifoda bo'lsa, avval uni hisoblaymiz, keyin modulni olamiz. Minus uch plyus bir ning moduli nimaga teng?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Avval ichini hisoblaymiz!', color: RED },
            { type: 'write', text: r`$|-3 + 1| = \ ?$`, color: RED },
          ],
          check: {
            question: r`$|-3 + 1|$ nimaga teng?`,
            choices: ['$2$', '$4$', '$-2$', '$-4$'],
            answerIndex: 0,
            explanation: r`Avval ichini hisoblaymiz: $-3 + 1 = -2$, keyin $|-2| = 2$. Javob $4$ — modulni har bir sondan alohida olish xatosi.`,
          },
        },
      ],
    },
    /* 5. ops */
    {
      materialLatex: r`\textbf{Son o'qida qo'shish.} Musbat sonni qo'shish — o'ngga, manfiy sonni qo'shish — chapga yurish: $-8 + 3$: $-8$ dan $3$ qadam o'ngga, $-5$ ga kelamiz.
\begin{rule}[qo'shish]
\begin{itemize}
\item \textbf{Bir xil ishorali} sonlar: modullar qo'shiladi, umumiy ishora qo'yiladi: $-8 + (-3) = -11$.
\item \textbf{Har xil ishorali} sonlar: katta moduldan kichigi ayiriladi, moduli katta sonning ishorasi qo'yiladi: $-8 + 3 = -5$, $\ 8 + (-3) = 5$.
\end{itemize}
\end{rule}
\begin{rule}[ayirish]
Ayirish qarama-qarshi sonni qo'shishga keltiriladi: $a - b = a + (-b)$. Masalan, $-8 - (-3) = -8 + 3 = -5$.
\end{rule}
\begin{rule}[ko'paytirish va bo'lish]
Modullar ko'paytiriladi (bo'linadi). Ishoralar \textbf{bir xil} bo'lsa natija musbat, \textbf{har xil} bo'lsa manfiy:
\[ (-6)\cdot(-4) = 24, \qquad (-24) : 3 = -8, \qquad 5\cdot(-2) = -10. \]
\end{rule}
Kasrlarda ham shu qoidalar ishlaydi: $-\frac{3}{4} + \frac{1}{2} = -\frac{3}{4} + \frac{2}{4} = -\frac{1}{4}$.`,
      steps: [
        {
          say: r`Endi qo'shishni son o'qida ko'ramiz. Minus sakkizga uchni qo'shamiz: minus sakkizdan uch qadam o'ngga yuramiz va minus beshga kelamiz. Minus uchni qo'shsak esa, chapga yurgan bo'lardik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-8 + 3$: uch qadam o'ngga`, color: BLUE },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [-8, -2], label: '−8' },
            { type: 'point', at: [-5, -2], label: '−5' },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'line', from: [-8, -1], to: [-5, -1], color: RED },
            { type: 'write', text: r`$-8 + 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Qoidani yozamiz. Ishoralar bir xil bo'lsa, modullarni qo'shib, umumiy ishorani qo'yamiz. Har xil bo'lsa, katta moduldan kichigini ayirib, moduli katta sonning ishorasini qo'yamiz. Ayirish esa qarama-qarshi sonni qo'shishdir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bir xil: $-8 + (-3) = -11$` },
            { type: 'write', text: r`Har xil: $-8 + 3 = -5$, $\ 8 + (-3) = 5$` },
            { type: 'write', text: r`Ayirish: $a - b = a + (-b)$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-8 - (-3) = -8 + 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Ko'paytirish va bo'lishda qoida yanada oddiy: modullarni ko'paytiramiz, ishorani alohida aniqlaymiz. Ishoralar bir xil — plyus, har xil — minus. Minus olti karra minus to'rt — yigirma to'rt, minus yigirma to'rtni uchga bo'lsak — minus sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bir xil ishora $\to +$, har xil $\to -$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$(-6)\cdot(-4) = 24$` },
            { type: 'write', text: r`$(-24) : 3 = -8$, $\ 5\cdot(-2) = -10$` },
          ],
        },
        {
          say: r`Kasrlarda ham xuddi shunday: minus to'rtdan uchga ikkidan birni qo'shsak, umumiy maxrajga keltiramiz va minus to'rtdan bir chiqadi. Endi sizning navbatingiz: minus yettidan minus ikkini ayiring!`,
          board: [
            {
              type: 'write',
              text: r`$-\frac{3}{4} + \frac{1}{2} = -\frac{3}{4} + \frac{2}{4} = -\frac{1}{4}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$-7 - (-2) = \ ?$`, color: RED },
          ],
          check: {
            question: r`$-7 - (-2)$ nimaga teng?`,
            choices: ['$-5$', '$-9$', '$5$', '$9$'],
            answerIndex: 0,
            explanation: r`Ayirishni qarama-qarshi sonni qo'shishga almashtiramiz: $-7 + 2 = -5$.`,
          },
        },
      ],
    },
    /* 6. equations */
    {
      materialLatex: r`\begin{definition}
Noma'lum qatnashgan tenglik \textbf{tenglama} deyiladi; uni to'g'ri tenglikka aylantiradigan son tenglamaning \textbf{ildizi} deyiladi.
\end{definition}
\begin{rule}[tenglama yechish]
\begin{enumerate}
\item Qavslar bo'lsa, ularni ochamiz.
\item Qo'shiluvchini tenglikning bir qismidan ikkinchisiga \textbf{qarama-qarshi ishora} bilan o'tkazamiz: noma'lumli hadlar — chapga, sonlar — o'ngga.
\item O'xshash hadlarni ixchamlaymiz.
\item Ikkala qismni noma'lum oldidagi songa (noldan farqli) bo'lamiz.
\item Javobni tenglamaga qo'yib tekshiramiz.
\end{enumerate}
\end{rule}
\begin{example}
$3x + 7 = -8 \ \Rightarrow\ 3x = -8 - 7 = -15 \ \Rightarrow\ x = -5$. Tekshirish: $3\cdot(-5) + 7 = -15 + 7 = -8$.
\end{example}`,
      steps: [
        {
          say: r`Endi bu qoidalar tenglamada qanday ishlaydi? Asosiy qoida: hadni tenglikning boshqa qismiga o'tkazsak, uning ishorasi o'zgaradi. Uch x plyus yetti teng minus sakkiz: yettini o'ngga o'tkazamiz va u minus yetti bo'ladi. Keyin ikkala qismni uchga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Hadni o'tkazsak — ishora o'zgaradi", color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3x + 7 = -8$`, color: BLUE },
            { type: 'write', text: r`$3x = -8 - 7$` },
            { type: 'write', text: r`$3x = -15$` },
            { type: 'write', text: r`$x = -15 : 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Har doim tekshiring: minus beshni o'rniga qo'yamiz. Uch karra minus besh — minus o'n besh, plyus yetti — minus sakkiz. To'g'ri! Endi siz yeching: to'rt x minus uch teng minus o'n bir.`,
          board: [
            { type: 'write', text: r`Tekshirish: $3\cdot(-5) + 7 = -8$ ✓`, color: GREEN },
            { type: 'write', text: r`$4x - 3 = -11$, $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`$4x - 3 = -11$ tenglamani yeching.`,
            choices: ['$x = -2$', '$x = 2$', r`$x = -3{,}5$`, '$x = -8$'],
            answerIndex: 0,
            explanation: r`$4x = -11 + 3 = -8$, $\ x = -8 : 4 = -2$. Javob $-3{,}5$ — $-3$ ni o'tkazganda ishorani o'zgartirmaslik xatosi.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $-8 - (-3)$.
\end{example}
\begin{solution}
$-8 - (-3) = -8 + 3 = -5$.
\end{solution}
\begin{example}
Hisoblang: $(-6)\cdot(-4) - 30 : (-5)$.
\end{example}
\begin{solution}
Avval ko'paytirish va bo'lish: $(-6)\cdot(-4) = 24$, $\ 30 : (-5) = -6$. Keyin $24 - (-6) = 24 + 6 = 30$.
\end{solution}
\begin{example}
Hisoblang: $\left(-\frac{2}{3}\right)\cdot\frac{9}{4}$.
\end{example}
\begin{solution}
Ishoralar har xil — natija manfiy: $-\frac{2\cdot 9}{3\cdot 4} = -\frac{18}{12} = -\frac{3}{2} = -1\frac{1}{2}$.
\end{solution}
\begin{example}
Yeching: $5x - 4 = 2x + 11$.
\end{example}
\begin{solution}
$5x - 2x = 11 + 4$, $\ 3x = 15$, $\ x = 5$. Tekshirish: $5\cdot 5 - 4 = 21$, $\ 2\cdot 5 + 11 = 21$.
\end{solution}
\begin{example}[imtihon darajasi]
Yeching: $2(x - 3) - 3(x + 1) = -4$.
\end{example}
\begin{solution}
Qavslarni ochamiz: $2x - 6 - 3x - 3 = -4$. Ixchamlaymiz: $-x - 9 = -4$. $\ -x = -4 + 9 = 5$, $\ x = -5$.
Tekshirish: $2(-5 - 3) - 3(-5 + 1) = 2\cdot(-8) - 3\cdot(-4) = -16 + 12 = -4$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: minus sakkizdan minus uchni ayiramiz. Ayirishni qarama-qarshi sonni qo'shishga almashtiramiz: minus sakkiz plyus uch. Javob — minus besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $-8 - (-3)$`, color: BLUE },
            { type: 'write', text: r`$= -8 + 3 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — amallar tartibi va ishoralar. Avval ko'paytirish: minus olti karra minus to'rt — yigirma to'rt. Keyin bo'lish: o'ttizni minus beshga bo'lsak — minus olti. Yigirma to'rtdan minus oltini ayirsak — o'ttiz.`,
          board: [
            { type: 'write', text: r`2) $(-6)\cdot(-4) - 30 : (-5)$`, color: BLUE },
            { type: 'write', text: r`$= 24 - (-6)$` },
            { type: 'write', text: r`$= 24 + 6 = 30$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — manfiy kasr. Ishoralar har xil, demak javob manfiy. Modullarni ko'paytiramiz: o'n ikkidan o'n sakkiz, qisqartirsak ikkidan uch. Javob — minus bir butun ikkidan bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\left(-\frac{2}{3}\right)\cdot\frac{9}{4}$`, color: BLUE },
            { type: 'write', text: r`$= -\frac{2\cdot 9}{3\cdot 4} = -\frac{18}{12}$` },
            { type: 'write', text: r`$= -\frac{3}{2} = -1\frac{1}{2}$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — noma'lum ikki tomonda. X li hadlarni chapga, sonlarni o'ngga o'tkazamiz, ishoralarni o'zgartirishni unutmaymiz. Uch x teng o'n besh, demak x — besh. Tekshiramiz: ikki tomon ham yigirma bir!`,
          board: [
            { type: 'write', text: r`4) $5x - 4 = 2x + 11$`, color: BLUE },
            { type: 'write', text: r`$5x - 2x = 11 + 4$` },
            { type: 'write', text: r`$3x = 15$, $\ x = 5$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $21 = 21$ ✓` },
          ],
        },
        {
          say: r`Va imtihon darajasidagi tenglama. Avval qavslarni ochamiz — ikkinchi qavs oldida minus uch turibdi, ehtiyot bo'ling! Ixchamlasak, minus x minus to'qqiz teng minus to'rt. Minus x besh ekan, demak x minus besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2(x - 3) - 3(x + 1) = -4$`, color: BLUE },
            { type: 'write', text: r`$2x - 6 - 3x - 3 = -4$` },
            { type: 'write', text: r`$-x - 9 = -4$` },
            { type: 'write', text: r`$-x = 5$, $\ x = -5$`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`Tekshirish: $-16 + 12 = -4$ ✓` },
          ],
          check: {
            question: r`$(-12) : (-3) + (-2)\cdot 5$ nimaga teng?`,
            choices: ['$-6$', '$14$', '$6$', '$-14$'],
            answerIndex: 0,
            explanation: r`$(-12) : (-3) = 4$, $\ (-2)\cdot 5 = -10$; $\ 4 + (-10) = -6$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$-8 - (-3) = -11$ \emph{noto'g'ri}. Manfiy sonni ayirish — musbat sonni qo'shish: $-8 + 3 = -5$.
\end{remark}
\begin{remark}[2-xato]
$(-2)\cdot(-3) = -6$ \emph{noto'g'ri}. Ishoralar bir xil — natija musbat: $6$.
\end{remark}
\begin{remark}[3-xato]
Hadni o'tkazganda ishorani o'zgartirmaslik: $3x + 7 = -8 \Rightarrow 3x = -8 + 7 = -1$ \emph{noto'g'ri}. To'g'risi: $3x = -8 - 7 = -15$.
\end{remark}
\begin{remark}[4-xato]
$|x| = 4$ ning faqat bitta ildizini yozish. Noldan $4$ masofada ikkita nuqta bor: $x = 4$ va $x = -4$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: minus sakkizdan minus uchni ayirib, minus o'n bir deb yozish. Esda tuting: minusni ayirish — plyusni qo'shish! Ikkinchisi: ikki manfiy sonni ko'paytirib, manfiy javob yozish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-8 - (-3) = -11$ ✗`, color: RED },
            { type: 'write', text: r`$-8 - (-3) = -8 + 3 = -5$ ✓`, color: GREEN },
            { type: 'write', text: r`$(-2)\cdot(-3) = -6$ ✗`, color: RED },
            { type: 'write', text: r`$(-2)\cdot(-3) = 6$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato tenglamada: yettini o'ngga o'tkazib, ishorasini o'zgartirmaslik. Natijada uch x teng minus bir chiqadi — noto'g'ri! O'tkazganda plyus yetti minus yettiga aylanadi.`,
          board: [
            { type: 'write', text: r`$3x + 7 = -8 \Rightarrow 3x = -8 + 7$ ✗`, color: RED },
            { type: 'write', text: r`$3x = -8 - 7 = -15$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchi xato modulda: moduli to'rtga teng sonni so'rasa, faqat to'rtni yozishadi. Lekin noldan to'rt masofada ikkita nuqta bor! Qani, o'zingizni sinang.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-8, -2], to: [8, -2] },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [6, -2], label: '6' },
            { type: 'point', at: [-6, -2], label: '?' },
            { type: 'write', text: r`$|x| = 6$ — nechta ildiz?`, color: RED },
          ],
          check: {
            question: r`$|x| = 6$ tenglamaning ildizlarini toping.`,
            choices: [r`$6$ va $-6$`, r`Faqat $6$`, r`Faqat $-6$`, "Ildizi yo'q"],
            answerIndex: 0,
            explanation: r`Noldan $6$ masofada ikki nuqta bor: $|6| = 6$ va $|-6| = 6$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Koordinata to'g'ri chizig'ida o'ngdagi son katta: $-3 > -7$. Qarama-qarshi sonlar: $a$ va $-a$.
\item Modul — noldan masofa: $|a| \ge 0$, $\ |-7| = 7$; $|x| = a$ ($a > 0$) ning ikki ildizi bor.
\item Qo'shish: bir xil ishora — modullar qo'shiladi; har xil — ayiriladi, kattasining ishorasi. Ayirish: $a - b = a + (-b)$.
\item Ko'paytirish va bo'lish: bir xil ishora — musbat, har xil — manfiy.
\item Tenglama: hadni qarama-qarshi ishora bilan o'tkazamiz, bo'lamiz, tekshiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} koordinata tekisligi, chiziqli tenglamalar va funksiyalar, darajalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Koordinata to'g'ri chizig'ida o'ngdagi son katta, modul esa noldan masofa va u hech qachon manfiy emas. Ayirishni qarama-qarshi sonni qo'shishga almashtiramiz, ko'paytirishda bir xil ishora plyus, har xil minus beradi. Tenglamada hadni o'tkazsak, ishora o'zgaradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$-3 > -7$; $\ |-7| = 7$` },
            { type: 'write', text: r`$a - b = a + (-b)$` },
            { type: 'write', text: r`$(-)\cdot(-) = +$, $\ (-)\cdot(+) = -$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3x + 7 = -8 \Rightarrow x = -5$` },
          ],
        },
        {
          say: r`Bugun harorat, qarz va son o'qi yordamida manfiy sonlarni o'rgandik, hatto qavsli tenglamani yechdik. Keyingi mavzuda koordinata tekisligiga o'tamiz — u yerda manfiy sonlar har qadamda kerak bo'ladi. Barakalla, sizga omad!`,
          board: [
            { type: 'write', text: 'Keyin: koordinata tekisligi', color: GREEN },
            { type: 'write', text: r`$-5 + 8 = 3$ — termometr`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
