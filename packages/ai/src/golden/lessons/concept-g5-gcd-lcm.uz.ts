import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 5-sinf. Tushuncha darsi: tub ko'paytuvchilarga ajratish, EKUB va EKUK — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s2',
  conceptId: 'g5-gcd-lcm',
  locale: 'uz',
  grade: 5,
  plan: {
    title: 'EKUB va EKUK',
    objectives: [
      "Sonni tub ko'paytuvchilarga ajrata oladi (ustun usulida va daraxt chizib)",
      "Ikki-uch sonning EKUB va EKUKini tub ko'paytuvchilar orqali topa oladi",
      'Nega EKUB uchun eng kichik, EKUK uchun eng katta daraja olinishini tushuntira oladi',
      'EKUB · EKUK = a · b tengligidan foydalana oladi',
      'Matnli masalada EKUB yoki EKUK kerakligini aniqlay oladi',
    ],
    prerequisites: [
      "Bo'linish belgilari (2, 3, 5, 9, 10)",
      'Tub va murakkab sonlar',
      'Sonning darajasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: bo'luvchi, karrali, tub son",
        goal: "Bo'luvchi va karrali tushunchalari hamda tub sonlarni yangilash",
        keyPoints: [
          "12 ning bo'luvchilari: 1, 2, 3, 4, 6, 12",
          'Tub sonlar: 2, 3, 5, 7, 11, 13, …',
        ],
        exampleIdeas: ['29 — tub, 21 = 3 · 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Sovg'alar va avtobuslar",
        goal: "Ikki xil savol: «eng ko'p teng bo'lak» va «eng yaqin uchrashuv»",
        keyPoints: [
          "24 olma, 36 nok: eng ko'pi bilan nechta bir xil sovg'a?",
          'Avtobuslar 12 va 18 daqiqada: qachon yana birga?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Bo'luvchilar va karralilar ro'yxati",
        goal: "Ro'yxat tuzib umumiy bo'luvchi va umumiy karralini topish",
        keyPoints: [
          '12: 1, 2, 3, 4, 6, 12; 18: 1, 2, 3, 6, 9, 18 → EKUB = 6',
          '12, 24, 36… va 18, 36… → EKUK = 36',
        ],
        exampleIdeas: ['EKUB(8; 12) = 4'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va tub ko'paytuvchilar qoidasi",
        goal: "EKUB va EKUK ta'rifi; nega eng kichik va eng katta darajalar olinadi",
        keyPoints: [
          "EKUB — eng katta umumiy bo'luvchi, EKUK — eng kichik umumiy karrali",
          '12 = 2² · 3, 18 = 2 · 3²',
          'EKUB: umumiy tub ko‘paytuvchilar, eng kichik daraja',
          'EKUK: barcha tub ko‘paytuvchilar, eng katta daraja',
          'EKUB · EKUK = a · b',
        ],
        exampleIdeas: ['EKUB(24; 180) = 12'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ustun usuli va tezkor hollar',
        goal: "Ajratishni ustun usulida bajarish; bo'linuvchi va o'zaro tub sonlar holi",
        keyPoints: [
          '84 = 2² · 3 · 7, 90 = 2 · 3² · 5',
          'EKUB = 6, EKUK = 1260',
          "O'zaro tub: EKUB = 1, EKUK = a · b",
        ],
        exampleIdeas: ['EKUK(8; 9) = 72'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Hisoblash → sovg‘alar → avtobuslar → uch son → EKUB va EKUK bo‘yicha sonni topish',
        keyPoints: [
          '48 va 60',
          '24 olma, 36 nok',
          '12 va 18 daqiqa',
          "4, 6, 10 kishilik guruhlar, 50 dan ko'p, 100 dan kam",
          'EKUB = 6, EKUK = 72, a = 18',
        ],
        exampleIdeas: ['12 va 240', '12 ta quti', '8:36', '60 o‘quvchi', 'b = 24'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Darajalarni adashtirish, EKUKni ko‘paytma deb olish, masalada EKUB/EKUKni adashtirish',
        keyPoints: [
          'EKUB(12; 18) = 2² · 3² ✗',
          'EKUK(12; 18) = 216 ✗',
          '«Teng bo‘laklar» — EKUB, «bir vaqtda» — EKUK',
        ],
        exampleIdeas: ['30 va 45 sm lenta → 15 sm'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Qoidalarni jamlash',
        keyPoints: [
          "EKUB: umumiy tub ko'paytuvchilar, eng kichik darajada.",
          "EKUK: barcha tub ko'paytuvchilar, eng katta darajada.",
          'EKUB ≤ kichik son, EKUK ≥ katta son; EKUB · EKUK = a · b.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Agar $a$ son $b$ ga qoldiqsiz bo'linsa, $b$ son $a$ ning \textbf{bo'luvchisi}, $a$ esa $b$ ning \textbf{karralisi} deyiladi. Masalan, $12$ ning bo'luvchilari: $1, 2, 3, 4, 6, 12$; $\ 12$ ning karralilari: $12, 24, 36, 48, \dots$

Faqat ikkita bo'luvchisi ($1$ va o'zi) bor son \textbf{tub son} deyiladi: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \dots$ Ikkitadan ko'p bo'luvchisi bor son \textbf{murakkab son} deyiladi. $1$ — na tub, na murakkab.`,
      steps: [
        {
          say: r`Salom! Bugun ikki son orasidagi «qarindoshlik»ni o'rganamiz — EKUB va EKUK. Avval ikki so'zni eslaylik. O'n ikki uchga qoldiqsiz bo'linadi, demak uch — o'n ikkining bo'luvchisi, o'n ikki esa uchning karralisi. O'n ikkining hamma bo'luvchilari: bir, ikki, uch, to'rt, olti va o'n ikki.`,
          board: [
            { type: 'write', text: "Bo'luvchi va karrali", color: BLUE },
            { type: 'write', text: r`$12 : 3 = 4$ → $3$ — $12$ ning bo'luvchisi` },
            { type: 'write', text: r`$12$ ning bo'luvchilari: $1, 2, 3, 4, 6, 12$` },
            { type: 'write', text: r`$12$ ning karralilari: $12, 24, 36, 48, \dots$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Endi tub sonlar. Faqat ikkita bo'luvchisi — bir va o'zi — bor son tub son deyiladi: ikki, uch, besh, yetti, o'n bir, o'n uch. Bo'luvchisi ko'p bo'lsa — murakkab son. Masalan, yigirma bir — murakkab, chunki u uch karra yetti. Bir esa na tub, na murakkab.`,
          board: [
            { type: 'write', text: r`Tub: $2, 3, 5, 7, 11, 13, 17, 19, \dots$`, color: GREEN },
            { type: 'write', text: r`Murakkab: $21 = 3 \cdot 7$, $\ 15 = 3 \cdot 5$` },
            { type: 'write', text: r`$1$ — na tub, na murakkab`, color: GRAY },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Quyidagi sonlardan qaysi biri tub? Har birini uchga, yettiga, o'n birga bo'lib ko'ring.`,
          board: [{ type: 'write', text: 'Qaysi biri tub?', color: RED }],
          check: {
            question: 'Qaysi son tub?',
            choices: ['$21$', '$27$', '$29$', '$33$'],
            answerIndex: 2,
            explanation: r`$21 = 3 \cdot 7$, $\ 27 = 3 \cdot 9$, $\ 33 = 3 \cdot 11$ — murakkab. $29$ esa faqat $1$ ga va o'ziga bo'linadi — tub.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ustozda $24$ ta olma va $36$ ta nok bor. U ulardan bir xil sovg'alar tayyorlamoqchi: har bir sovg'ada olmalar soni ham, noklar soni ham bir xil bo'lsin va hech narsa ortib qolmasin. Eng ko'pi bilan nechta sovg'a tayyorlash mumkin?
\end{example}
\begin{example}
Bekatdan 1-yo'nalish avtobusi har $12$ daqiqada, 2-yo'nalish avtobusi har $18$ daqiqada jo'naydi. Soat $8{:}00$ da ikkalasi birga jo'nadi. Keyingi safar ular qachon birga jo'naydi?
\end{example}
Birinchi masalada $24$ ni ham, $36$ ni ham bo'ladigan \emph{eng katta} son kerak; ikkinchisida $12$ ga ham, $18$ ga ham bo'linadigan \emph{eng kichik} son kerak.`,
      steps: [
        {
          say: r`Ikki hayotiy masala. Birinchisi: ustozda yigirma to'rtta olma va o'ttiz oltita nok bor. U bir xil sovg'alar qilmoqchi — har birida olma ham, nok ham teng bo'lsin va hech narsa ortib qolmasin. Eng ko'pi bilan nechta sovg'a chiqadi? Sovg'alar soni yigirma to'rtni ham, o'ttiz oltini ham bo'lishi kerak — va iloji boricha katta bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $24$ olma, $36$ nok → bir xil sovg'alar`, color: BLUE },
            { type: 'write', text: r`Sovg'alar soni: $24$ ni ham, $36$ ni ham bo'ladi` },
            { type: 'write', text: "Eng KATTA umumiy bo'luvchi kerak", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchisi: bekatdan bir avtobus har o'n ikki daqiqada, ikkinchisi har o'n sakkiz daqiqada jo'naydi. Soat sakkizda ikkalasi birga ketdi. Yana qachon birga ketadi? Bu safar o'n ikkiga ham, o'n sakkizga ham bo'linadigan eng kichik son kerak. Ikkala savolga bugun tez va ishonchli javob topamiz.`,
          board: [
            { type: 'write', text: r`2) Avtobuslar: har $12$ va har $18$ daqiqada`, color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'point', at: [-7, 0], label: '8:00' },
            { type: 'point', at: [-4, 0.6], label: '12' },
            { type: 'point', at: [-1, 0.6], label: '24' },
            { type: 'point', at: [2, 0.6], label: '36' },
            { type: 'point', at: [-2.5, -0.6], label: '18' },
            { type: 'point', at: [2, -0.6], label: '36' },
            { type: 'write', text: 'Eng KICHIK umumiy karrali kerak', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$12$ va $18$ ning bo'luvchilarini yozamiz:
\begin{center}
\begin{tabular}{ll}
$12$: & $\mathbf{1}, \mathbf{2}, \mathbf{3}, 4, \mathbf{6}, 12$ \\
$18$: & $\mathbf{1}, \mathbf{2}, \mathbf{3}, \mathbf{6}, 9, 18$
\end{tabular}
\end{center}
Umumiy bo'luvchilar: $1, 2, 3, 6$; eng kattasi — $6$. Karralilari: $12, 24, \mathbf{36}, 48, 60, \mathbf{72}, \dots$ va $18, \mathbf{36}, 54, \mathbf{72}, \dots$ Umumiy karralilar: $36, 72, \dots$; eng kichigi — $36$.`,
      steps: [
        {
          say: r`Keling, avval eng oddiy yo'l bilan — ro'yxat tuzib topamiz. O'n ikkining bo'luvchilari: bir, ikki, uch, to'rt, olti, o'n ikki. O'n sakkizniki: bir, ikki, uch, olti, to'qqiz, o'n sakkiz. Ikkala ro'yxatda bor sonlarni belgilaymiz: bir, ikki, uch, olti. Eng kattasi — olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12$: $1, 2, 3, 4, 6, 12$` },
            { type: 'write', text: r`$18$: $1, 2, 3, 6, 9, 18$` },
            { type: 'write', text: r`Umumiy: $1, 2, 3, 6$ → eng kattasi $6$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi karralilar. O'n ikki, yigirma to'rt, o'ttiz olti, qirq sakkiz… O'n sakkiz, o'ttiz olti, ellik to'rt… Birinchi uchrashadigan son — o'ttiz olti. Keyingisi yetmish ikki, undan keyin yana o'ttiz olti qo'shiladi. Demak, eng kichik umumiy karrali — o'ttiz olti. Avtobuslar soat sakkizu o'ttiz oltida birga jo'naydi!`,
          board: [
            { type: 'write', text: r`$12$: $12, 24, 36, 48, 60, 72, \dots$` },
            { type: 'write', text: r`$18$: $18, 36, 54, 72, \dots$` },
            { type: 'write', text: r`Umumiy: $36, 72, \dots$ → eng kichigi $36$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz ro'yxat tuzing: sakkiz va o'n ikkining eng katta umumiy bo'luvchisi nechaga teng?`,
          board: [{ type: 'write', text: r`$8$ va $12$: eng katta umumiy bo'luvchi?`, color: RED }],
          check: {
            question: r`$8$ va $12$ ning eng katta umumiy bo'luvchisi:`,
            choices: ['$2$', '$4$', '$8$', '$24$'],
            answerIndex: 1,
            explanation: r`$8$: $1, 2, 4, 8$; $\ 12$: $1, 2, 3, 4, 6, 12$. Umumiy: $1, 2, 4$ — eng kattasi $4$. ($24$ — eng kichik umumiy karrali.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$a$ va $b$ sonlarning \textbf{eng katta umumiy bo'luvchisi} (EKUB) — ikkala sonni ham bo'ladigan eng katta natural son. \textbf{Eng kichik umumiy karralisi} (EKUK) — ikkala songa ham bo'linadigan eng kichik natural son. Belgilash: $\text{EKUB}(a; b)$, $\ \text{EKUK}(a; b)$.
\end{definition}
Har qanday murakkab son tub ko'paytuvchilar ko'paytmasiga yagona usulda ajraladi: $12 = 2^2 \cdot 3$, $\ 18 = 2 \cdot 3^2$.
\begin{rule}
\begin{itemize}
\item EKUB: ikkala sonda bor tub ko'paytuvchilarni \emph{eng kichik} darajasi bilan olib ko'paytiramiz: $\text{EKUB}(12; 18) = 2 \cdot 3 = 6$.
\item EKUK: hech bo'lmasa bitta sonda bor barcha tub ko'paytuvchilarni \emph{eng katta} darajasi bilan olib ko'paytiramiz: $\text{EKUK}(12; 18) = 2^2 \cdot 3^2 = 36$.
\end{itemize}
\end{rule}
\textbf{Nega shunday?} $12$ ning bo'luvchisida $2$ ko'pi bilan ikki marta, $18$ ning bo'luvchisida esa bir marta qatnasha oladi — umumiy bo'luvchida bir martadan ortiq bo'lmaydi. Karrali esa har bir sonning hamma ko'paytuvchilarini o'z ichiga olishi kerak: $12$ dagi $2^2$ ni ham, $18$ dagi $3^2$ ni ham. Har bir tub son uchun bir daraja EKUBga, ikkinchisi EKUKga ketadi, shuning uchun
\[ \text{EKUB}(a; b) \cdot \text{EKUK}(a; b) = a \cdot b: \qquad 6 \cdot 36 = 216 = 12 \cdot 18. \]`,
      steps: [
        {
          say: r`Topganlarimizga nom beramiz. Ikkala sonni bo'ladigan eng katta son — eng katta umumiy bo'luvchi, qisqasi EKUB. Ikkala songa bo'linadigan eng kichik natural son — eng kichik umumiy karrali, EKUK. Demak, EKUB o'n ikki va o'n sakkiz — olti, EKUK — o'ttiz olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "EKUB — eng katta umumiy bo'luvchi", color: BLUE },
            { type: 'write', text: 'EKUK — eng kichik umumiy karrali', color: BLUE },
            { type: 'formula', latex: r`\text{EKUB}(12; 18) = 6, \qquad \text{EKUK}(12; 18) = 36` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Katta sonlarda ro'yxat juda uzun bo'ladi. Shuning uchun sonlarni tub ko'paytuvchilarga ajratamiz. O'n ikki — ikki karra ikki karra uch, o'n sakkiz — ikki karra uch karra uch. Ikki doira chizamiz: chapda o'n ikkining ko'paytuvchilari, o'ngda o'n sakkizniki. Ikkalasida bor ko'paytuvchilar — bitta ikki va bitta uch — o'rtadagi umumiy qismga tushadi.`,
          board: [
            {
              type: 'formula',
              latex: r`12 = 2 \cdot 2 \cdot 3 = 2^2 \cdot 3, \qquad 18 = 2 \cdot 3 \cdot 3 = 2 \cdot 3^2`,
            },
            { type: 'circle', center: [-1.8, -2], r: 3.2 },
            { type: 'circle', center: [1.8, -2], r: 3.2 },
            { type: 'point', at: [-5.5, 1.8], label: '12' },
            { type: 'point', at: [5.5, 1.8], label: '18' },
            { type: 'point', at: [-3.4, -2], label: '2' },
            { type: 'point', at: [0, -1], label: '2' },
            { type: 'point', at: [0, -3], label: '3' },
            { type: 'point', at: [3.4, -2], label: '3' },
          ],
        },
        {
          say: r`Endi qoidani ko'ring. O'rtadagi umumiy qismdagi sonlar ko'paytmasi — ikki karra uch, olti — bu EKUB: u ikkala songa ham «sig'adi». Butun rasmdagi hamma sonlar ko'paytmasi — ikki, ikki, uch, uch — o'ttiz olti, bu EKUK: unda ikkala sonning hamma ko'paytuvchilari bor. Darajalar tilida: EKUB uchun umumiy ko'paytuvchilarni eng kichik darajada, EKUK uchun hammasini eng katta darajada olamiz. Va har bir ko'paytuvchi yo EKUBga, yo EKUKga ketgani uchun EKUB karra EKUK sonlarning ko'paytmasiga teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`EKUB: umumiylari, eng kichik daraja`, color: GREEN },
            { type: 'formula', latex: r`\text{EKUB} = 2^1 \cdot 3^1 = 6` },
            { type: 'write', text: r`EKUK: hammasi, eng katta daraja`, color: BLUE },
            { type: 'formula', latex: r`\text{EKUK} = 2^2 \cdot 3^2 = 36` },
            {
              type: 'formula',
              latex: r`\text{EKUB} \cdot \text{EKUK} = a \cdot b: \quad 6 \cdot 36 = 12 \cdot 18 = 216`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yigirma to'rt — ikki kub karra uch, bir yuz sakson — ikki kvadrat karra uch kvadrat karra besh. Ularning EKUBini qoida bo'yicha toping: faqat umumiy ko'paytuvchilar va eng kichik daraja.`,
          board: [
            { type: 'formula', latex: r`24 = 2^3 \cdot 3, \qquad 180 = 2^2 \cdot 3^2 \cdot 5` },
          ],
          check: {
            question: r`$\text{EKUB}(24; 180)$ nechaga teng?`,
            choices: ['$12$', '$360$', '$4$', '$6$'],
            answerIndex: 0,
            explanation: r`Umumiy ko'paytuvchilar $2$ va $3$; eng kichik darajalari $2^2$ va $3^1$: $\ \text{EKUB} = 4 \cdot 3 = 12$. ($360 = 2^3 \cdot 3^2 \cdot 5$ — bu EKUK.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[EKUB va EKUKni topish]
\begin{enumerate}
\item Har bir sonni ustun usulida tub ko'paytuvchilarga ajrating: eng kichik tub bo'luvchiga ketma-ket bo'lib boring.
\item Ajratmani darajalar bilan yozing.
\item EKUB — umumiy tub ko'paytuvchilar eng kichik darajada; EKUK — barcha tub ko'paytuvchilar eng katta darajada.
\item Tekshiring: $\text{EKUB} \cdot \text{EKUK} = a \cdot b$.
\end{enumerate}
\end{rule}
Masalan: $84 = 2^2 \cdot 3 \cdot 7$, $\ 90 = 2 \cdot 3^2 \cdot 5$; $\ \text{EKUB} = 2 \cdot 3 = 6$, $\ \text{EKUK} = 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$; tekshiruv: $6 \cdot 1260 = 7560 = 84 \cdot 90$.

\textbf{Tezkor hollar.} Agar $b$ son $a$ ga bo'linsa: $\text{EKUB}(a; b) = a$, $\ \text{EKUK}(a; b) = b$ (masalan, $\text{EKUB}(6; 24) = 6$, $\text{EKUK}(6; 24) = 24$). Agar $\text{EKUB}(a; b) = 1$ bo'lsa, sonlar \textbf{o'zaro tub}, va $\text{EKUK}(a; b) = a \cdot b$.`,
      steps: [
        {
          say: r`Endi ish usuli. Sonni ustun usulida ajratamiz: chiziq tortamiz, o'ngga eng kichik tub bo'luvchini yozamiz. Sakson to'rt ikkiga bo'linadi — qirq ikki, yana ikkiga — yigirma bir, uchga — yetti, yettiga — bir. Demak, sakson to'rt — ikki kvadrat karra uch karra yetti. To'qson esa: ikkiga — qirq besh, uchga — o'n besh, uchga — besh, beshga — bir.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-3, 4], to: [-3, -2.5] },
            { type: 'point', at: [-4.2, 3.5], label: '84' },
            { type: 'point', at: [-4.2, 2], label: '42' },
            { type: 'point', at: [-4.2, 0.5], label: '21' },
            { type: 'point', at: [-4.2, -1], label: '7' },
            { type: 'point', at: [-4.2, -2.5], label: '1' },
            { type: 'point', at: [-2, 3.5], label: '2' },
            { type: 'point', at: [-2, 2], label: '2' },
            { type: 'point', at: [-2, 0.5], label: '3' },
            { type: 'point', at: [-2, -1], label: '7' },
            { type: 'line', from: [4, 4], to: [4, -4] },
            { type: 'point', at: [2.8, 3.5], label: '90' },
            { type: 'point', at: [2.8, 2], label: '45' },
            { type: 'point', at: [2.8, 0.5], label: '15' },
            { type: 'point', at: [2.8, -1], label: '5' },
            { type: 'point', at: [2.8, -2.5], label: '1' },
            { type: 'point', at: [5, 3.5], label: '2' },
            { type: 'point', at: [5, 2], label: '3' },
            { type: 'point', at: [5, 0.5], label: '3' },
            { type: 'point', at: [5, -1], label: '5' },
            {
              type: 'write',
              text: r`$84 = 2^2 \cdot 3 \cdot 7$, $\quad 90 = 2 \cdot 3^2 \cdot 5$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Endi qoida. Umumiy ko'paytuvchilar — ikki va uch, eng kichik darajada: EKUB — olti. EKUK uchun hammasini olamiz, eng katta darajada: ikki kvadrat, uch kvadrat, besh va yetti — bir ming ikki yuz oltmish. Tekshiramiz: olti karra bir ming ikki yuz oltmish — yetti ming besh yuz oltmish, sakson to'rt karra to'qson ham shuncha. Ikki tezkor hol ham bor: bir son ikkinchisiga bo'linsa, EKUB — kichigi, EKUK — kattasi. Umumiy tub ko'paytuvchi yo'q bo'lsa, sonlar o'zaro tub: EKUB — bir, EKUK — ko'paytma.`,
          board: [
            { type: 'write', text: r`$\text{EKUB} = 2 \cdot 3 = 6$`, color: GREEN },
            {
              type: 'write',
              text: r`$\text{EKUK} = 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$`,
              color: GREEN,
            },
            { type: 'write', text: r`Tekshiruv: $6 \cdot 1260 = 7560 = 84 \cdot 90$ ✓` },
            { type: 'write', text: r`$24 \,\vdots\, 6$: EKUB $= 6$, EKUK $= 24$`, color: BLUE },
            { type: 'write', text: r`O'zaro tub: EKUB $= 1$, EKUK $= a \cdot b$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz. Sakkiz — ikki kub, to'qqiz — uch kvadrat. Umumiy tub ko'paytuvchi yo'q. Ularning EKUKi nechaga teng?`,
          board: [{ type: 'write', text: r`$\text{EKUK}(8; 9) = \ ?$`, color: RED }],
          check: {
            question: r`$\text{EKUK}(8; 9)$ nechaga teng?`,
            choices: ['$72$', '$1$', '$17$', '$36$'],
            answerIndex: 0,
            explanation: r`$8 = 2^3$ va $9 = 3^2$ o'zaro tub, shuning uchun $\text{EKUK} = 8 \cdot 9 = 72$. ($1$ — bu ularning EKUBi; $36$ ga $8$ bo'linmaydi.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\text{EKUB}(48; 60)$ va $\text{EKUK}(48; 60)$ ni toping.
\end{example}
\begin{solution}
$48 = 2^4 \cdot 3$, $\ 60 = 2^2 \cdot 3 \cdot 5$. $\ \text{EKUB} = 2^2 \cdot 3 = 12$, $\ \text{EKUK} = 2^4 \cdot 3 \cdot 5 = 240$. Tekshiruv: $12 \cdot 240 = 2880 = 48 \cdot 60$.
\end{solution}
\begin{example}
Darsning boshidagi sovg'alar: $24$ olma va $36$ nok.
\end{example}
\begin{solution}
Sovg'alar soni $24$ ni ham, $36$ ni ham bo'lishi va eng katta bo'lishi kerak: $\text{EKUB}(24; 36) = 12$ ($24 = 2^3 \cdot 3$, $36 = 2^2 \cdot 3^2$). Har bir sovg'ada $24 : 12 = 2$ olma va $36 : 12 = 3$ nok.
\end{solution}
\begin{example}
Avtobuslar har $12$ va har $18$ daqiqada jo'naydi, $8{:}00$ da birga jo'nadi.
\end{example}
\begin{solution}
$\text{EKUK}(12; 18) = 36$, ular $8{:}36$ da yana birga jo'naydi.
\end{solution}
\begin{example}
Sinf o'quvchilarini $4$, $6$ yoki $10$ kishilik guruhlarga ajratish mumkin — har safar hech kim ortib qolmaydi. O'quvchilar $50$ dan ko'p, $100$ dan kam. Sinfda necha o'quvchi bor?
\end{example}
\begin{solution}
Son $4$, $6$, $10$ ga bo'linadi, demak $\text{EKUK}(4; 6; 10) = 2^2 \cdot 3 \cdot 5 = 60$ ga karrali: $60, 120, \dots$ $50$ va $100$ orasida faqat $60$.
\end{solution}
\begin{example}[imtihon darajasi]
$\text{EKUB}(a; b) = 6$, $\ \text{EKUK}(a; b) = 72$, $\ a = 18$. $\ b$ ni toping.
\end{example}
\begin{solution}
$a \cdot b = \text{EKUB} \cdot \text{EKUK}$: $\ 18b = 6 \cdot 72 = 432$, $\ b = 24$. Tekshiruv: $18 = 2 \cdot 3^2$, $24 = 2^3 \cdot 3$: EKUB $= 6$, EKUK $= 2^3 \cdot 3^2 = 72$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi — qirq sakkiz va oltmish. Qirq sakkiz — ikki to'rtinchi darajada karra uch, oltmish — ikki kvadrat karra uch karra besh. EKUB: umumiylari ikki va uch, eng kichik darajada — ikki kvadrat karra uch, o'n ikki. EKUK: ikki to'rtinchi darajada, uch va besh — ikki yuz qirq. Tekshiruvni ham doskaga yozib qo'yamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $48 = 2^4 \cdot 3$, $\ 60 = 2^2 \cdot 3 \cdot 5$`,
              color: BLUE,
            },
            { type: 'write', text: r`EKUB $= 2^2 \cdot 3 = 12$` },
            { type: 'write', text: r`EKUK $= 2^4 \cdot 3 \cdot 5 = 240$` },
            { type: 'write', text: r`$12 \cdot 240 = 2880 = 48 \cdot 60$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — darsning boshidagi sovg'alar. Sovg'alar soni yigirma to'rtni ham, o'ttiz oltini ham bo'lishi kerak va eng katta bo'lishi kerak — demak, EKUB. Yigirma to'rt — ikki kub karra uch, o'ttiz olti — ikki kvadrat karra uch kvadrat. EKUB — ikki kvadrat karra uch, o'n ikki. O'n ikkita sovg'a, har birida ikkita olma va uchta nok.`,
          board: [
            { type: 'write', text: r`2) $24 = 2^3 \cdot 3$, $\ 36 = 2^2 \cdot 3^2$`, color: BLUE },
            { type: 'write', text: r`EKUB $= 2^2 \cdot 3 = 12$ ta sovg'a` },
            {
              type: 'write',
              text: r`Har birida: $24 : 12 = 2$ olma, $36 : 12 = 3$ nok`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — avtobuslar. Bu yerda «yana qachon birga» deb so'ralyapti: vaqt o'n ikkiga ham, o'n sakkizga ham bo'linishi kerak va eng kichik bo'lishi kerak. Qaysi biri kerak — EKUB yoki EKUK? Hisoblang va soatni toping.`,
          board: [
            {
              type: 'write',
              text: r`3) Har $12$ va har $18$ daqiqada, $8{:}00$ da birga`,
              color: BLUE,
            },
            { type: 'write', text: r`$12 = 2^2 \cdot 3$, $\ 18 = 2 \cdot 3^2$` },
          ],
          check: {
            question: r`Avtobuslar keyingi safar soat nechada birga jo'naydi?`,
            choices: [r`$8{:}06$`, r`$8{:}30$`, r`$8{:}36$`, r`$11{:}36$`],
            answerIndex: 2,
            explanation: r`Kerakli vaqt — $\text{EKUK}(12; 18) = 2^2 \cdot 3^2 = 36$ daqiqa, demak $8{:}36$. ($6$ — bu EKUB, $216$ daqiqa $= 3$ soat $36$ daqiqa — ko'paytma, eng kichik emas.)`,
          },
        },
        {
          say: r`To'rtinchisi — uchta son bilan. O'quvchilarni to'rttadan, oltitadan yoki o'ntadan guruhlasa, hech kim ortib qolmaydi. Demak, o'quvchilar soni to'rt, olti va o'nning umumiy karralisi. EKUK: ikki kvadrat, uch, besh — oltmish. Karralilari oltmish, bir yuz yigirma… Ellik bilan yuz orasida faqat oltmish bor. Sinfda oltmish o'quvchi — bu juda katta sinf, lekin hisob shuni aytadi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $4 = 2^2$, $\ 6 = 2 \cdot 3$, $\ 10 = 2 \cdot 5$`,
              color: BLUE,
            },
            { type: 'write', text: r`EKUK $= 2^2 \cdot 3 \cdot 5 = 60$` },
            { type: 'write', text: r`Karralilar: $60, 120, \dots$; $\ 50 < 60 < 100$` },
            { type: 'write', text: r`Javob: $60$ o'quvchi`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Ikki sonning EKUBi olti, EKUKi yetmish ikki, sonlardan biri o'n sakkiz. Ikkinchi sonni toping. Ko'paytirish shart emas — bugungi tenglikni eslang: EKUB karra EKUK sonlar ko'paytmasiga teng.`,
          board: [
            {
              type: 'write',
              text: r`5) EKUB $= 6$, EKUK $= 72$, $\ a = 18$, $\ b = \ ?$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`18 \cdot b = 6 \cdot 72` },
          ],
          check: {
            question: r`$\text{EKUB}(18; b) = 6$, $\ \text{EKUK}(18; b) = 72$. $\ b$ nechaga teng?`,
            choices: ['$24$', '$12$', '$36$', '$4$'],
            answerIndex: 0,
            explanation: r`$b = \frac{6 \cdot 72}{18} = \frac{432}{18} = 24$. Tekshiruv: $18 = 2 \cdot 3^2$, $24 = 2^3 \cdot 3$: EKUB $= 6$, EKUK $= 2^3 \cdot 3^2 = 72$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Darajalarni almashtirib yuborish: «$\text{EKUB}(12; 18) = 2^2 \cdot 3^2 = 36$» \emph{noto'g'ri} — $36$ ga $12$ bo'linmaydi, u bo'luvchi emas, karrali! Tekshiruv qoidasi: EKUB kichik sondan katta bo'lmaydi, EKUK katta sondan kichik bo'lmaydi.
\end{remark}
\begin{remark}[2-xato]
EKUKni har doim ko'paytma deb olish: «$\text{EKUK}(12; 18) = 216$» \emph{noto'g'ri}. $216$ — umumiy karrali, lekin eng kichigi emas: $36$ undan kichik. $\text{EKUK} = a \cdot b$ faqat o'zaro tub sonlar uchun.
\end{remark}
\begin{remark}[3-xato]
Masalada EKUB va EKUKni adashtirish. Yodda tuting: «teng bo'laklarga bo'lish», «eng ko'p bir xil to'plam» — EKUB; «bir vaqtda takrorlanish», «ikkalasiga ham bo'linadigan eng kichik» — EKUK.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — darajalarni almashtirib yuborish: EKUB uchun katta darajalarni olish. O'n ikki va o'n sakkizning EKUBi o'ttiz olti emas — o'ttiz olti o'n ikkini bo'la olmaydi, aksincha, o'zi o'n ikkiga bo'linadi. Oddiy tekshiruv: EKUB kichik sondan katta bo'lmaydi, EKUK katta sondan kichik bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`EKUB$(12; 18) = 2^2 \cdot 3^2 = 36$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`To'g'ri: EKUB $= 2 \cdot 3 = 6$`, color: GREEN },
            { type: 'write', text: r`EKUB $\le$ kichik son, EKUK $\ge$ katta son`, color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Ikkinchi xato — EKUKni doim ko'paytma deb olish. O'n ikki karra o'n sakkiz — ikki yuz o'n olti, u ham umumiy karrali, lekin eng kichigi emas: o'ttiz olti undan kichik. Ko'paytma faqat o'zaro tub sonlarda EKUK bo'ladi. Uchinchi xato — masalada qaysi biri kerakligini adashtirish. «Teng bo'laklar», «eng ko'p bir xil to'plam» — EKUB; «yana qachon birga», «ikkalasiga bo'linadigan eng kichik» — EKUK.`,
          board: [
            { type: 'write', text: r`EKUK$(12; 18) = 12 \cdot 18 = 216$ ✗`, color: RED },
            { type: 'write', text: r`$a \cdot b$ — faqat o'zaro tub sonlarda`, color: GREEN },
            { type: 'write', text: '«Teng bo‘laklar» → EKUB', color: BLUE },
            { type: 'write', text: '«Yana qachon birga» → EKUK', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. O'ttiz santimetrli va qirq besh santimetrli ikki lentani bir xil uzunlikdagi bo'laklarga qirqish kerak, hech narsa ortib qolmasin, bo'laklar iloji boricha uzun bo'lsin. Bitta bo'lak necha santimetr?`,
          board: [
            {
              type: 'write',
              text: r`Lentalar $30$ sm va $45$ sm → eng uzun teng bo'lak?`,
              color: RED,
            },
          ],
          check: {
            question: r`$30$ sm va $45$ sm lentalarni teng va eng uzun bo'laklarga qirqsak, bir bo'lak uzunligi:`,
            choices: [r`$15$ sm`, r`$90$ sm`, r`$5$ sm`, r`$1350$ sm`],
            answerIndex: 0,
            explanation: r`Bo'lak uzunligi $30$ ni ham, $45$ ni ham bo'lishi kerak va eng katta bo'lishi kerak: $\text{EKUB}(30; 45) = 3 \cdot 5 = 15$ sm. ($90$ — EKUK, $5$ — umumiy bo'luvchi, lekin eng kattasi emas.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item EKUB — ikkala sonni bo'ladigan eng katta son; EKUK — ikkala songa bo'linadigan eng kichik natural son.
\item Tub ko'paytuvchilar orqali: EKUB — umumiylari eng kichik darajada, EKUK — hammasi eng katta darajada.
\item $\text{EKUB}(a; b) \cdot \text{EKUK}(a; b) = a \cdot b$.
\item O'zaro tub sonlar: EKUB $= 1$, EKUK $= a \cdot b$.
\item Masalalarda: teng bo'laklar — EKUB, bir vaqtda takrorlanish — EKUK.
\end{itemize}
\textbf{Keyingi mavzular:} kasrlarni qisqartirish (surat va maxrajni EKUBga bo'lamiz) va kasrlarni umumiy maxrajga keltirish (eng kichik umumiy maxraj — maxrajlarning EKUKi).`,
      steps: [
        {
          say: r`Xulosa qilamiz. EKUB — eng katta umumiy bo'luvchi, EKUK — eng kichik umumiy karrali. Ikkalasini tub ko'paytuvchilar orqali topamiz: EKUB uchun umumiylarini eng kichik darajada, EKUK uchun hammasini eng katta darajada. EKUB karra EKUK sonlar ko'paytmasiga teng — bu yaxshi tekshiruv.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`EKUB: umumiylari, eng kichik daraja` },
            { type: 'write', text: r`EKUK: hammasi, eng katta daraja` },
            { type: 'formula', latex: r`\text{EKUB}(a; b) \cdot \text{EKUK}(a; b) = a \cdot b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu bilim tez orada kasrlarda juda kerak bo'ladi: kasrni qisqartirishda surat va maxrajni EKUBga bo'lamiz, kasrlarni qo'shishda esa umumiy maxraj — maxrajlarning EKUKi. Masalada avval o'ylang: teng bo'laklar kerakmi yoki uchrashuv vaqti? Omad!`,
          board: [
            { type: 'write', text: r`Kasrni qisqartirish → EKUB` },
            { type: 'write', text: r`Umumiy maxraj → EKUK` },
            { type: 'write', text: 'Teng bo‘laklar — EKUB, uchrashuv — EKUK', color: GREEN },
          ],
        },
      ],
    },
  ],
};
