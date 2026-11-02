import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 5-sinf. Bo'linuvchanlik: bo'linish belgilari, tub sonlar, EKUB va EKUK — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s2',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "Bo'linuvchanlik: belgilar, tub sonlar, EKUB va EKUK",
    objectives: [
      "Sonning bo'luvchilari va karralilarini topa oladi",
      "2, 3, 4, 5, 6, 9, 10 ga bo'linish belgilarini qo'llay oladi",
      "Tub va murakkab sonlarni ajrata oladi va sonni tub ko'paytuvchilarga yoya oladi",
      'Ikki sonning EKUB va EKUKini tub ko‘paytuvchilar orqali topa oladi',
      "Teng bo'lish va bir vaqtda takrorlanish masalalarini EKUB va EKUK yordamida yecha oladi",
    ],
    prerequisites: [
      "Natural sonlarni ko'paytirish va bo'lish",
      "Qoldiqli bo'lish",
      'Sonning darajasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: bo'luvchi va karrali",
        goal: "Bo'luvchi va karrali tushunchalarini yangilash",
        keyPoints: [
          "a soni b ga qoldiqsiz bo'linsa, b — a ning bo'luvchisi, a — b ning karralisi",
          "12 ning bo'luvchilari: 1, 2, 3, 4, 6, 12",
          'Karralilar cheksiz ko‘p: 3, 6, 9, 12, ...',
        ],
        exampleIdeas: ['12 ning bo‘luvchilari', '3 ning karralilari'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ikki hayotiy savol',
        goal: "Teng bo'lish va bir vaqtda takrorlanish savollarini qo'yish",
        keyPoints: ['24 olma va 36 nokdan bir xil sovg‘alar', 'Avtobuslar 12 va 18 minutda'],
        exampleIdeas: ['Eng ko‘pi bilan nechta sovg‘a?', 'Qachon yana birga jo‘naydi?'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Bo'lmasdan bilib olamiz",
        goal: "2, 5, 10 va 3, 9 ga bo'linish belgilarini misollarda kashf etish",
        keyPoints: [
          'Oxirgi raqam 2, 5, 10 ga bo‘linishni hal qiladi',
          "3 va 9 uchun raqamlar yig'indisi",
        ],
        exampleIdeas: ['1230, 785, 346', '1236: 1+2+3+6 = 12'],
      },
      {
        id: 'rules',
        kind: 'define',
        title: "Bo'linish belgilari",
        goal: 'Barcha belgilarni bitta jadvalga jamlash',
        keyPoints: [
          '2, 5, 10 — oxirgi raqam',
          '4 — oxirgi ikki raqam',
          "3, 9 — raqamlar yig'indisi",
          '6 — ham 2 ga, ham 3 ga',
        ],
        exampleIdeas: ['534 : 6 = 89'],
      },
      {
        id: 'primes',
        kind: 'define',
        title: 'Tub va murakkab sonlar',
        goal: "Tub son ta'rifi va tub ko'paytuvchilarga yoyish",
        keyPoints: [
          "Tub son — faqat 1 va o'ziga bo'linadi",
          '1 na tub, na murakkab; 2 — yagona juft tub son',
          'Eratosfen g‘alviri',
          '360 = 2³·3²·5 — yoyish yagona',
        ],
        exampleIdeas: ['30 gacha tub sonlar', '360 ni ketma-ket bo‘lish'],
      },
      {
        id: 'gcd-lcm',
        kind: 'method',
        title: 'EKUB va EKUK',
        goal: "EKUB va EKUKni tub ko'paytuvchilar orqali topish",
        keyPoints: [
          'EKUB: umumiy tub ko‘paytuvchilar, eng kichik daraja',
          'EKUK: barcha tub ko‘paytuvchilar, eng katta daraja',
          'EKUB · EKUK = a · b',
          'EKUB = 1 bo‘lsa, sonlar o‘zaro tub',
        ],
        exampleIdeas: ['EKUB(12; 18) = 6, EKUK(12; 18) = 36'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan olimpiadagacha',
        goal: 'Zinapoya: belgilar → yoyish → EKUB masalasi → EKUK masalasi → raqam topish',
        keyPoints: [
          '4572 qaysi sonlarga bo‘linadi',
          '84 ni yoyish',
          'Sovg‘alar masalasi',
          'Avtobuslar masalasi',
          "Yulduzcha o'rniga raqam",
        ],
        exampleIdeas: [
          '4572',
          '84 = 2²·3·7',
          'EKUB(24; 36) = 12',
          'EKUK(12; 18) = 36',
          '3*6 : 9 → 306, 396',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '3 ga bo‘linishni oxirgi raqamdan aniqlash',
          '51 va 91 ni tub deb o‘ylash, 1 ni tub deb hisoblash',
          'EKUB va EKUKni adashtirish',
        ],
        exampleIdeas: ['13 — 3 ga bo‘linmaydi', '91 = 7·13', 'EKUB(12; 18) ≠ 36'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy qoidalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "2, 5, 10 ga bo'linish oxirgi raqamdan, 3 va 9 ga bo'linish raqamlar yig'indisidan, 6 ga bo'linish esa 2 va 3 ga bo'linishdan bilinadi.",
          "Tub son faqat ikkita bo'luvchiga ega, har qanday murakkab son tub ko'paytuvchilarga yagona usulda yoyiladi.",
          "EKUB uchun umumiy tub ko'paytuvchilarni eng kichik darajada, EKUK uchun barcha tub ko'paytuvchilarni eng katta darajada olamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Agar $a$ soni $b$ ga qoldiqsiz bo'linsa, $b$ soni $a$ ning \textbf{bo'luvchisi}, $a$ soni esa $b$ ning \textbf{karralisi} deyiladi.
\end{definition}
\begin{example}
$12$ ning bo'luvchilari: $1, 2, 3, 4, 6, 12$ — ular juft-juft keladi: $1 \cdot 12$, $2 \cdot 6$, $3 \cdot 4$.

$3$ ning karralilari: $3, 6, 9, 12, 15, \dots$ — ular cheksiz ko'p.
\end{example}
\begin{remark}
Har qanday son $1$ ga va o'ziga bo'linadi. Sonning bo'luvchilari soni chekli, karralilari esa cheksiz.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun sonlarning sirli xususiyatlari — bo'linuvchanlik bilan tanishamiz. Avval eslaymiz: o'n ikkini qaysi sonlarga qoldiqsiz bo'lish mumkin? Qarang, ular juft-juft keladi: bir va o'n ikki, ikki va olti, uch va to'rt.`,
          board: [
            { type: 'write', text: "12 ning bo'luvchilari", color: BLUE },
            { type: 'write', text: r`$12 = 1 \cdot 12 = 2 \cdot 6 = 3 \cdot 4$` },
            { type: 'write', text: '$1, 2, 3, 4, 6, 12$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi teskarisi — karralilar. Uchning karralilari: uch, olti, to'qqiz, o'n ikki va hokazo, ular hech qachon tugamaydi. O'n ikki — uchning karralisi, uch esa o'n ikkining bo'luvchisi.`,
          board: [
            { type: 'write', text: r`3 ning karralilari: $3, 6, 9, 12, 15, \dots$`, color: BLUE },
            { type: 'write', text: "$12$ — $3$ ning karralisi, $3$ — $12$ ning bo'luvchisi" },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. O'n sakkizning nechta bo'luvchisi bor? Juftlarni toping: bir va o'n sakkizdan boshlang.`,
          board: [{ type: 'write', text: "18 ning bo'luvchilari nechta?", color: RED }],
          check: {
            question: r`$18$ ning nechta bo'luvchisi bor?`,
            choices: ['$6$', '$4$', '$3$', '$18$'],
            answerIndex: 0,
            explanation: r`$18 = 1 \cdot 18 = 2 \cdot 9 = 3 \cdot 6$, bo'luvchilar: $1, 2, 3, 6, 9, 18$ — oltita.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[sovg'alar]
$24$ ta olma va $36$ ta nok bor. Ulardan bir xil sovg'alar tayyorlash kerak: har bir sovg'ada olmalar soni bir xil, noklar soni ham bir xil, hech narsa ortib qolmasin. Eng ko'pi bilan nechta sovg'a tayyorlash mumkin?
\end{example}
\begin{example}[avtobuslar]
Bekatdan birinchi avtobus har $12$ minutda, ikkinchisi har $18$ minutda jo'naydi. Soat $8{:}00$ da ular birga jo'nadi. Keyingi safar qachon yana birga jo'naydi?
\end{example}
Birinchi savolda ikkala sonni ham \emph{bo'ladigan} eng katta son, ikkinchisida ikkalasiga ham \emph{bo'linadigan} eng kichik son kerak.`,
      steps: [
        {
          say: r`Endi ikki hayotiy savol. Yigirma to'rtta olma va o'ttiz oltita nokdan bir xil sovg'alar tayyorlaymiz, hech narsa ortmasin. Eng ko'pi bilan nechta sovg'a bo'ladi? Sovg'alar soni ikkala sonni ham bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1) $24$ olma, $36$ nok — nechta sovg'a?", color: BLUE },
            { type: 'circle', center: [-5, -2], r: 1 },
            { type: 'circle', center: [-2.5, -2], r: 1 },
            { type: 'circle', center: [2.5, -2], r: 1 },
            { type: 'circle', center: [5, -2], r: 1 },
          ],
        },
        {
          say: r`Ikkinchi savol: bir avtobus har o'n ikki minutda, ikkinchisi har o'n sakkiz minutda jo'naydi. Soat sakkizda birga ketishdi. Yana qachon birga jo'nashadi? Bu savollarga bugun EKUB va EKUK javob beradi.`,
          board: [
            { type: 'write', text: '2) Avtobuslar: har $12$ va har $18$ minutda', color: BLUE },
            { type: 'write', text: '$8{:}00$ da birga. Yana qachon?' },
            { type: 'write', text: 'Javob: EKUB va EKUK', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Katta sonni bo'lib o'tirmasdan, uning ba'zi sonlarga bo'linishini bilish mumkin.

\textbf{Oxirgi raqam.} $10$ ning karralilari $0$ bilan tugaydi: $1230$. $5$ ning karralilari $0$ yoki $5$ bilan: $785$. $2$ ning karralilari (juft sonlar) $0, 2, 4, 6, 8$ bilan: $346$. Sababi: har qanday son $= (\text{o'nliklar}) \cdot 10 + \text{oxirgi raqam}$, $10$ esa $2$ ga ham, $5$ ga ham bo'linadi.

\textbf{Raqamlar yig'indisi.} $1236$: $1 + 2 + 3 + 6 = 12$, $12$ esa $3$ ga bo'linadi, demak $1236$ ham $3$ ga bo'linadi: $1236 : 3 = 412$. Sababi: $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$, shuning uchun son va uning raqamlari yig'indisi $3$ ga (va $9$ ga) bo'lganda bir xil qoldiq beradi.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Bir ming ikki yuz o'ttiz, yetti yuz sakson besh, uch yuz qirq olti. Qaysi biri o'nga, beshga, ikkiga bo'linadi? Qarang, faqat oxirgi raqamga qarash kifoya!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Oxirgi raqamga qaraymiz', color: BLUE },
            { type: 'write', text: '$1230$: $0$ → $10$ ga, $5$ ga, $2$ ga' },
            { type: 'write', text: '$785$: $5$ → $5$ ga' },
            { type: 'write', text: '$346$: $6$ — juft → $2$ ga' },
          ],
        },
        {
          say: r`Uchga bo'linishda oxirgi raqam yordam bermaydi. Bir ming ikki yuz o'ttiz oltining raqamlarini qo'shamiz: bir, ikki, uch, olti — o'n ikki. O'n ikki uchga bo'linadi — demak son ham bo'linadi! Tekshiramiz: to'rt yuz o'n ikki chiqdi.`,
          board: [
            { type: 'write', text: "Raqamlar yig'indisi", color: BLUE },
            { type: 'write', text: '$1236$: $1 + 2 + 3 + 6 = 12$' },
            { type: 'write', text: '$12$ — $3$ ga bo‘linadi → $1236 : 3 = 412$', color: GREEN },
            { type: 'write', text: r`Sabab: $10 = 9 + 1$, $100 = 99 + 1$` },
          ],
        },
        {
          say: r`To'qqiz uchun ham xuddi shunday: raqamlar yig'indisi to'qqizga bo'linsa, son ham to'qqizga bo'linadi. Qaysi son to'qqizga bo'linadi? Har birining raqamlarini qo'shib ko'ring.`,
          board: [{ type: 'write', text: '$9$ ga bo‘linadimi?', color: RED }],
          check: {
            question: r`Qaysi son $9$ ga bo'linadi?`,
            choices: [r`$7281$`, r`$7282$`, r`$1236$`, r`$5550$`],
            answerIndex: 0,
            explanation: r`$7 + 2 + 8 + 1 = 18$, $18$ esa $9$ ga bo'linadi: $7281 = 9 \cdot 809$. Boshqalarida yig'indi $19$, $12$, $15$.`,
          },
        },
      ],
    },
    /* 4. rules */
    {
      materialLatex: r`\begin{rule}[bo'linish belgilari]
\begin{itemize}
\item $2$ ga: oxirgi raqam juft ($0, 2, 4, 6, 8$).
\item $5$ ga: oxirgi raqam $0$ yoki $5$.
\item $10$ ga: oxirgi raqam $0$.
\item $4$ ga: oxirgi ikki raqamdan tuzilgan son $4$ ga bo'linadi.
\item $3$ ga: raqamlar yig'indisi $3$ ga bo'linadi.
\item $9$ ga: raqamlar yig'indisi $9$ ga bo'linadi.
\item $6$ ga: son ham $2$ ga, ham $3$ ga bo'linadi.
\end{itemize}
\end{rule}
\begin{example}
$534$: oxirgi raqam $4$ — juft; $5 + 3 + 4 = 12$ — $3$ ga bo'linadi. Demak $534$ soni $6$ ga bo'linadi: $534 : 6 = 89$.
\end{example}`,
      steps: [
        {
          say: r`Endi hamma belgilarni bitta ro'yxatga yig'amiz. Ikki, besh, o'n — oxirgi raqam. To'rt — oxirgi ikki raqam. Uch va to'qqiz — raqamlar yig'indisi. Olti esa ikki shartli: son ham juft, ham uchga bo'linishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bo'linish belgilari", color: BLUE },
            { type: 'write', text: '$2, 5, 10$: oxirgi raqam' },
            { type: 'write', text: r`$4$: oxirgi ikki raqam ($7\underline{32}$: $32 : 4 = 8$)` },
            { type: 'write', text: "$3, 9$: raqamlar yig'indisi" },
            { type: 'write', text: '$6$: ham $2$ ga, ham $3$ ga' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Olti belgisini sinab ko'ramiz. Besh yuz o'ttiz to'rt: oxirgi raqam to'rt — juft. Raqamlar yig'indisi o'n ikki — uchga bo'linadi. Ikkala shart bajarildi, demak oltiga bo'linadi. Qaysi son oltiga bo'linishini o'zingiz toping!`,
          board: [
            { type: 'write', text: '$534$: juft ✓, $5 + 3 + 4 = 12$ ✓', color: GREEN },
            { type: 'write', text: '$534 : 6 = 89$', color: GREEN },
          ],
          check: {
            question: r`Qaysi son $6$ ga bo'linadi?`,
            choices: [r`$738$`, r`$735$`, r`$538$`, r`$922$`],
            answerIndex: 0,
            explanation: r`$738$ juft va $7 + 3 + 8 = 18$ — $3$ ga bo'linadi, demak $6$ ga bo'linadi: $738 = 6 \cdot 123$. $735$ toq, $538$ va $922$ esa $3$ ga bo'linmaydi.`,
          },
        },
      ],
    },
    /* 5. primes */
    {
      materialLatex: r`\begin{definition}
Faqat ikkita bo'luvchiga — $1$ ga va o'ziga — ega natural son \textbf{tub son} deyiladi. Ikkitadan ortiq bo'luvchisi bor son \textbf{murakkab son} deyiladi.
\end{definition}
\begin{remark}
$1$ soni na tub, na murakkab (uning bitta bo'luvchisi bor). $2$ — yagona juft tub son.
\end{remark}
\textbf{Eratosfen g'alviri.} $2$ dan $30$ gacha sonlarni yozamiz. $2$ ni qoldirib, uning qolgan karralilarini o'chiramiz; keyin $3$ ni qoldirib, uning karralilarini; so'ng $5$ ning karralilarini. O'chirilmay qolgan sonlar — tub:
\[ 2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29. \]
\begin{theorem}
Har qanday murakkab sonni tub ko'paytuvchilarga yagona usulda yoyish mumkin.
\end{theorem}
\begin{example}
$360$ ni eng kichik tub bo'luvchilarga ketma-ket bo'lamiz: $360 : 2 = 180$, $180 : 2 = 90$, $90 : 2 = 45$, $45 : 3 = 15$, $15 : 3 = 5$, $5 : 5 = 1$. Demak $360 = 2^3 \cdot 3^2 \cdot 5$.
\end{example}`,
      steps: [
        {
          say: r`Endi sonlarning "g'ishtchalari" bilan tanishamiz. Ba'zi sonlar faqat birga va o'ziga bo'linadi — ular tub sonlar: ikki, uch, besh, yetti. Bo'luvchisi ko'proq sonlar esa murakkab, masalan o'n ikkining oltita bo'luvchisi bor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Tub son: faqat $1$ va o'ziga bo'linadi", color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: '$7$: $1, 7$ — tub' },
            { type: 'write', text: '$12$: $1, 2, 3, 4, 6, 12$ — murakkab' },
            { type: 'write', text: '$1$ — na tub, na murakkab!', color: RED },
          ],
        },
        {
          say: r`Tub sonlarni qanday topamiz? Qadimgi olim Eratosfen usuli: sonlarni yozib, ikkining, uchning, beshning karralilarini o'chiramiz. Qolganlari — tub. O'ttizgacha o'nta tub son bor. Qarang, ikki — yagona juft tub son.`,
          board: [
            { type: 'write', text: "Eratosfen g'alviri ($30$ gacha)", color: BLUE },
            { type: 'write', text: '$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Har qanday murakkab sonni tub sonlar ko'paytmasi qilib yozish mumkin. Uch yuz oltmishni olaylik: ikkiga, yana ikkiga, yana ikkiga bo'lamiz — qirq besh. Keyin uchga, uchga — besh. Besh tub, tamom!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$360 : 2 = 180$' },
            { type: 'write', text: '$180 : 2 = 90$' },
            { type: 'write', text: '$90 : 2 = 45$' },
            { type: 'write', text: '$45 : 3 = 15$' },
            { type: 'write', text: r`$15 : 3 = 5$, $\ 5 : 5 = 1$` },
            { type: 'formula', latex: r`360 = 2^3 \cdot 3^2 \cdot 5` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Quyidagi sonlardan qaysi biri tub? Har birini kichik tub sonlarga — ikki, uch, besh, yettiga bo'lib ko'ring.`,
          board: [{ type: 'write', text: 'Qaysi biri tub?', color: RED }],
          check: {
            question: 'Qaysi son tub?',
            choices: [r`$97$`, r`$87$`, r`$57$`, r`$49$`],
            answerIndex: 0,
            explanation: r`$97$ hech qaysi $2, 3, 5, 7$ ga bo'linmaydi ($10 \cdot 10 > 97$, shuning uchun bu yetarli). $87 = 3 \cdot 29$, $57 = 3 \cdot 19$, $49 = 7 \cdot 7$.`,
          },
        },
      ],
    },
    /* 6. gcd-lcm */
    {
      materialLatex: r`\begin{definition}
Ikki sonning \textbf{eng katta umumiy bo'luvchisi} (EKUB) — ikkalasini ham bo'ladigan eng katta son. \textbf{Eng kichik umumiy karralisi} (EKUK) — ikkalasiga ham bo'linadigan eng kichik natural son.
\end{definition}
\begin{rule}
\begin{enumerate}
\item Sonlarni tub ko'paytuvchilarga yoying.
\item EKUB: \textbf{umumiy} tub ko'paytuvchilarni \textbf{eng kichik} darajada olib ko'paytiring.
\item EKUK: \textbf{barcha} tub ko'paytuvchilarni \textbf{eng katta} darajada olib ko'paytiring.
\end{enumerate}
\end{rule}
\begin{example}
$12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$. $\text{EKUB}(12; 18) = 2 \cdot 3 = 6$, $\text{EKUK}(12; 18) = 2^2 \cdot 3^2 = 36$.
\end{example}
\begin{property}
$\text{EKUB}(a; b) \cdot \text{EKUK}(a; b) = a \cdot b$. Masalan, $6 \cdot 36 = 216 = 12 \cdot 18$. EKUB $= 1$ bo'lsa, sonlar \textbf{o'zaro tub} deyiladi: masalan $8$ va $15$.
\end{property}`,
      steps: [
        {
          say: r`Endi asosiy usul. EKUB — eng katta umumiy bo'luvchi, EKUK — eng kichik umumiy karrali. O'n ikki va o'n sakkizni tub ko'paytuvchilarga yoyamiz: o'n ikki — ikki kvadrat karra uch, o'n sakkiz — ikki karra uch kvadrat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'EKUB va EKUK', color: BLUE },
            { type: 'write', text: r`$12 = 2^2 \cdot 3$` },
            { type: 'write', text: r`$18 = 2 \cdot 3^2$` },
          ],
        },
        {
          say: r`EKUB uchun faqat umumiy ko'paytuvchilarni, eng kichik darajada olamiz: ikki va uch — olti. EKUK uchun hammasini, eng katta darajada: ikki kvadrat karra uch kvadrat — o'ttiz olti. Qiziq tekshiruv: olti karra o'ttiz olti o'n ikki karra o'n sakkizga teng!`,
          board: [
            { type: 'write', text: r`EKUB: umumiy, eng kichik daraja` },
            { type: 'formula', latex: r`\text{EKUB}(12; 18) = 2 \cdot 3 = 6` },
            { type: 'write', text: r`EKUK: hammasi, eng katta daraja` },
            { type: 'formula', latex: r`\text{EKUK}(12; 18) = 2^2 \cdot 3^2 = 36` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Tekshiruv: $6 \cdot 36 = 216 = 12 \cdot 18$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz. O'n sakkiz va o'ttiz uchun EKUB va EKUKni toping. Avval yoying: o'ttiz — ikki karra uch karra besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$18 = 2 \cdot 3^2$, $\ 30 = 2 \cdot 3 \cdot 5$`, color: RED },
          ],
          check: {
            question: r`$\text{EKUB}(18; 30)$ va $\text{EKUK}(18; 30)$ ni toping.`,
            choices: [r`$6$ va $90$`, r`$3$ va $540$`, r`$6$ va $540$`, r`$2$ va $90$`],
            answerIndex: 0,
            explanation: r`EKUB $= 2 \cdot 3 = 6$; EKUK $= 2 \cdot 3^2 \cdot 5 = 90$. Tekshiruv: $6 \cdot 90 = 540 = 18 \cdot 30$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$4572$ soni $2, 3, 4, 5, 6, 9$ sonlarining qaysilariga bo'linadi?
\end{example}
\begin{solution}
Oxirgi raqam $2$ — juft: $2$ ga bo'linadi, $5$ ga bo'linmaydi. $72 : 4 = 18$ — $4$ ga bo'linadi. $4 + 5 + 7 + 2 = 18$ — $3$ ga ham, $9$ ga ham bo'linadi. Juft va $3$ ga bo'linadi — $6$ ga ham bo'linadi.
\end{solution}
\begin{example}
$84$ ni tub ko'paytuvchilarga yoying.
\end{example}
\begin{solution}
$84 : 2 = 42$, $42 : 2 = 21$, $21 : 3 = 7$. $84 = 2^2 \cdot 3 \cdot 7$.
\end{solution}
\begin{example}[sovg'alar]
$24$ olma va $36$ nokdan eng ko'pi bilan nechta bir xil sovg'a tayyorlash mumkin?
\end{example}
\begin{solution}
Sovg'alar soni $24$ ni ham, $36$ ni ham bo'lishi kerak va eng katta bo'lishi kerak: $24 = 2^3 \cdot 3$, $36 = 2^2 \cdot 3^2$, $\text{EKUB} = 2^2 \cdot 3 = 12$. $12$ ta sovg'a, har birida $2$ olma va $3$ nok.
\end{solution}
\begin{example}[avtobuslar]
Avtobuslar har $12$ va har $18$ minutda jo'naydi, soat $8{:}00$ da birga jo'nashdi. Keyingi safar qachon birga jo'nashadi?
\end{example}
\begin{solution}
Kerakli vaqt $12$ ga ham, $18$ ga ham bo'linadigan eng kichik son: $\text{EKUK}(12; 18) = 36$. Javob: soat $8{:}36$ da.
\end{solution}
\begin{example}[olimpiada]
$3 \ast 6$ sonida yulduzcha o'rniga qanday raqam qo'yilsa, son $9$ ga bo'linadi?
\end{example}
\begin{solution}
Raqamlar yig'indisi $3 + x + 6 = 9 + x$ soni $9$ ga bo'linishi kerak. $x$ — raqam ($0 \le x \le 9$), shuning uchun $x = 0$ yoki $x = 9$: $306$ va $396$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: to'rt ming besh yuz yetmish ikki. Oxirgi raqam ikki — juft, beshga bo'linmaydi. Oxirgi ikki raqam yetmish ikki — to'rtga bo'linadi. Raqamlar yig'indisi o'n sakkiz — uchga ham, to'qqizga ham. Demak oltiga ham!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $4572$', color: BLUE },
            { type: 'write', text: '$2$ — juft: $2$ ga ✓, $5$ ga ✗' },
            { type: 'write', text: '$72 : 4 = 18$: $4$ ga ✓' },
            { type: 'write', text: '$4 + 5 + 7 + 2 = 18$: $3$ ga ✓, $9$ ga ✓' },
            { type: 'write', text: '$2$ va $3$ ga → $6$ ga ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: sakson to'rtni yoyamiz. Ikkiga — qirq ikki, yana ikkiga — yigirma bir, uchga — yetti. Yetti tub. Demak sakson to'rt — ikki kvadrat karra uch karra yetti.`,
          board: [
            { type: 'write', text: '2) $84 : 2 = 42$, $42 : 2 = 21$, $21 : 3 = 7$', color: BLUE },
            { type: 'write', text: r`$84 = 2^2 \cdot 3 \cdot 7$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — sovg'alar masalasi. Sovg'alar soni ikkala sonni ham bo'lishi va eng katta bo'lishi kerak — bu EKUB! Yigirma to'rt — ikki kub karra uch, o'ttiz olti — ikki kvadrat karra uch kvadrat. EKUB — o'n ikki. Har bir sovg'ada nechta olma va nechta nok bo'ladi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "3) Sovg'alar: EKUB kerak", color: BLUE },
            { type: 'write', text: r`$24 = 2^3 \cdot 3$, $\ 36 = 2^2 \cdot 3^2$` },
            { type: 'write', text: r`$\text{EKUB} = 2^2 \cdot 3 = 12$ ta sovg'a`, color: GREEN },
          ],
          check: {
            question: r`$12$ ta sovg'aning har birida nechta olma va nechta nok bo'ladi?`,
            choices: [r`$2$ olma, $3$ nok`, r`$3$ olma, $2$ nok`, r`$12$ olma, $12$ nok`],
            answerIndex: 0,
            explanation: r`$24 : 12 = 2$ olma va $36 : 12 = 3$ nok.`,
          },
        },
        {
          say: r`To'rtinchisi — avtobuslar. Kerakli vaqt o'n ikkiga ham, o'n sakkizga ham bo'linishi va eng kichik bo'lishi kerak — bu EKUK, o'ttiz olti minut. Demak soat sakkiz-u o'ttiz oltida yana birga jo'nashadi.`,
          board: [
            { type: 'write', text: '4) Avtobuslar: EKUK kerak', color: BLUE },
            { type: 'write', text: r`$\text{EKUK}(12; 18) = 36$ minut` },
            { type: 'write', text: 'Javob: $8{:}36$ da', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va olimpiada masalasi. Uch, yulduzcha, olti — yulduzcha o'rniga qanday raqam qo'ysak, son to'qqizga bo'linadi? Raqamlar yig'indisi to'qqiz qo'shuv iks, u to'qqizga bo'linishi kerak. Demak iks nol yoki to'qqiz: uch yuz olti va uch yuz to'qson olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $3\ast 6$ soni $9$ ga bo'linsin`, color: BLUE },
            { type: 'write', text: '$3 + x + 6 = 9 + x$' },
            { type: 'write', text: '$x = 0$ yoki $x = 9$: $306$, $396$', color: GREEN },
          ],
          check: {
            question: r`$5\ast 2$ sonida yulduzcha o'rniga qaysi raqam qo'yilsa, son $9$ ga bo'linadi?`,
            choices: ['$2$', '$0$', '$7$', '$9$'],
            answerIndex: 0,
            explanation: r`$5 + x + 2 = 7 + x$ soni $9$ ga bo'linishi kerak, demak $x = 2$: $522 = 9 \cdot 58$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$3$ ga bo'linishni oxirgi raqamga qarab aniqlash. $13$ soni $3$ bilan tugaydi, lekin $3$ ga bo'linmaydi; $27$ esa $7$ bilan tugaydi, lekin $3$ ga bo'linadi. $3$ va $9$ uchun faqat \textbf{raqamlar yig'indisi} hal qiladi.
\end{remark}
\begin{remark}[2-xato]
"Tub ko'rinadigan" sonlarni tekshirmasdan tub deb hisoblash: $51 = 3 \cdot 17$, $91 = 7 \cdot 13$ — murakkab. $1$ ni tub deb hisoblash ham xato.
\end{remark}
\begin{remark}[3-xato]
EKUB va EKUKni adashtirish. EKUB hech qachon sonlarning kichigidan katta bo'lmaydi, EKUK esa kattasidan kichik bo'lmaydi. $\text{EKUB}(12; 18) = 36$ deb yozish — xato.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: uchga bo'linishni oxirgi raqamdan bilish. O'n uch uch bilan tugaydi, lekin uchga bo'linmaydi! Yigirma yetti esa yetti bilan tugaydi, lekin bo'linadi. Faqat raqamlar yig'indisi hal qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "$13$ — $3$ bilan tugaydi → $3$ ga bo'linadi ✗", color: RED },
            { type: 'write', text: '$1 + 3 = 4$ → bo‘linmaydi ✓', color: GREEN },
            { type: 'write', text: '$2 + 7 = 9$ → $27$ bo‘linadi ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: ellik bir yoki to'qson birni tub deb o'ylash. Ular tubga o'xshaydi, lekin ellik bir — uch karra o'n yetti, to'qson bir — yetti karra o'n uch. Va eslang: bir tub son emas!`,
          board: [
            { type: 'write', text: '$51$, $91$ — tub ✗', color: RED },
            { type: 'write', text: r`$51 = 3 \cdot 17$, $\ 91 = 7 \cdot 13$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: EKUB va EKUKni adashtirish. Oddiy tekshiruv: EKUB kichik sondan katta bo'lolmaydi, EKUK esa katta sondan kichik bo'lolmaydi. Qaysi tasdiq to'g'ri?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{EKUB}(12; 18) = 36$ ✗`, color: RED },
            { type: 'write', text: r`EKUB $\le$ kichik son, EKUK $\ge$ katta son` },
          ],
          check: {
            question: "Qaysi tasdiq to'g'ri?",
            choices: [
              r`$91 = 7 \cdot 13$ — murakkab son`,
              r`$1$ — tub son`,
              r`$\text{EKUB}(8; 12) = 24$`,
            ],
            answerIndex: 0,
            explanation: r`$91$ ning $7$ va $13$ bo'luvchilari bor — murakkab. $1$ tub emas, $\text{EKUB}(8; 12) = 4$, $24$ esa EKUK.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $2, 5, 10$ ga — oxirgi raqam; $4$ ga — oxirgi ikki raqam; $3, 9$ ga — raqamlar yig'indisi; $6$ ga — ham $2$, ham $3$ ga.
\item Tub son faqat $1$ ga va o'ziga bo'linadi; $1$ — tub emas, $2$ — yagona juft tub son.
\item Har qanday murakkab son tub ko'paytuvchilarga yagona yoyiladi: $360 = 2^3 \cdot 3^2 \cdot 5$.
\item EKUB — umumiy ko'paytuvchilar, eng kichik daraja; EKUK — barcha ko'paytuvchilar, eng katta daraja.
\item Teng bo'lish — EKUB, bir vaqtda takrorlanish — EKUK.
\end{itemize}
\textbf{Keyingi mavzular:} kasrlarni qisqartirish (EKUB) va umumiy maxrajga keltirish (EKUK).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Bo'linish belgilari sonni bo'lmasdan tekshirishga yordam beradi. Tub sonlar — boshqa sonlarning g'ishtchalari: har bir murakkab son ulardan yagona usulda yig'iladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "$2, 5, 10$: oxirgi raqam · $3, 9$: yig'indi" },
            { type: 'write', text: r`$360 = 2^3 \cdot 3^2 \cdot 5$` },
          ],
        },
        {
          say: r`EKUB uchun umumiy ko'paytuvchilarni eng kichik darajada, EKUK uchun hammasini eng katta darajada olamiz. Keyingi darsda ular kasrlarni qisqartirish va qo'shishda juda kerak bo'ladi. Barakalla!`,
          board: [
            { type: 'write', text: 'EKUB: umumiy, eng kichik daraja' },
            { type: 'write', text: 'EKUK: hammasi, eng katta daraja' },
            { type: 'box', color: RED },
            { type: 'write', text: 'Keyin: kasrlar', color: GREEN },
          ],
        },
      ],
    },
  ],
};
