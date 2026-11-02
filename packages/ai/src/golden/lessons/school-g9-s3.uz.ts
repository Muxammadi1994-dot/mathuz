import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** A ball drawn as a circle with a letter inside (Q — qizil, K — ko'k). */
const ball = (x: number, y: number, label: string) => [
  { type: 'circle' as const, center: [x, y] as [number, number], r: 0.6 },
  { type: 'point' as const, at: [x, y] as [number, number], label },
];

/** 9-sinf. Kombinatorika asoslari va ehtimollik (klassik, shartli) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s3',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Ehtimollik va kombinatorika',
    objectives: [
      'Ko‘paytirish va qo‘shish qoidalarini daraxt chizmasi orqali tushuntira oladi',
      r`O'rin almashtirish $n!$, o'rinlashtirish $A_n^k$ va guruhlash $C_n^k$ ni farqlay oladi`,
      'Klassik ehtimollikni qulay va barcha natijalar nisbati sifatida hisoblay oladi',
      'Teskari hodisa va shartli ehtimollikdan foydalana oladi',
      'Qaytarmasdan tanlash masalalarini ikki usulda yecha oladi',
    ],
    prerequisites: ['Kasrlar va ularni qisqartirish', 'Foizlar', 'Natural sonlar ko‘paytmasi'],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: tanga va o‘yin soqqasi',
        goal: 'Tasodifiy tajriba, natija va ulush tushunchalarini yangilash',
        keyPoints: ['Tanga: 2 natija', 'Soqqa: 6 natija', 'Ulush = qism / butun'],
        exampleIdeas: ['juft son tushishi: 3/6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'PIN-kod: nechta variant bor va uni taxmin qilish ehtimoli qancha',
        keyPoints: ['Variantlarni sanash', 'Ehtimollikni hisoblash'],
        exampleIdeas: ['10 000 ta kod, 1/10 000'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Daraxt chizmasi',
        goal: 'Tanlovlar ketma-ket bo‘lsa, variantlar soni ko‘paytirilishini payqash',
        keyPoints: ['3 ko‘ylak × 2 shim = 6', 'A, B, C ni qatorga terish: 6 usul'],
        exampleIdeas: ['3 · 2 = 6', '3 · 2 · 1 = 6'],
      },
      {
        id: 'counting',
        kind: 'define',
        title: 'Kombinatorika qoidalari va formulalari',
        goal: 'Ko‘paytirish/qo‘shish qoidasi, $n!$, $A_n^k$, $C_n^k$ va ular orasidagi bog‘lanish',
        keyPoints: [
          'Ko‘paytirish va qo‘shish qoidalari',
          '$P_n = n!$',
          r`$A_n^k = \frac{n!}{(n-k)!}$ — tartib muhim`,
          r`$C_n^k = \frac{A_n^k}{k!}$ — tartib muhim emas`,
        ],
        exampleIdeas: ['5! = 120', 'C₆² = 15'],
      },
      {
        id: 'probability',
        kind: 'define',
        title: 'Ehtimollik',
        goal: 'Klassik ta’rif, xossalar, teskari hodisa, shartli ehtimollik',
        keyPoints: [
          r`$P(A) = \frac{m}{n}$`,
          r`$0 \le P(A) \le 1$`,
          r`$P(\bar A) = 1 - P(A)$`,
          r`$P(A \mid B) = \frac{n(A \cap B)}{n(B)}$`,
        ],
        exampleIdeas: ['PIN-kod: 1/10 000'],
      },
      {
        id: 'ex-counting',
        kind: 'example',
        title: 'Misollar: sanash',
        goal: 'Tartib muhimmi yoki yo‘qmi — to‘g‘ri formulani tanlash',
        keyPoints: ['Qo‘l berib ko‘rishish', 'Medallar', 'Raqamlardan son tuzish'],
        exampleIdeas: ['C₁₀² = 45', 'A₈³ = 336', '0,1,2,3,4 → 48 ta uch xonali son'],
      },
      {
        id: 'ex-probability',
        kind: 'example',
        title: 'Misollar: ehtimollik',
        goal: 'Soqqalar, qaytarmasdan tanlash, shartli ehtimollik, «kamida bitta»',
        keyPoints: [
          'Ikki soqqa',
          'Xaltadagi sharlar',
          'Jadval bo‘yicha shartli ehtimollik',
          'Teskari hodisa',
        ],
        exampleIdeas: [
          'yig‘indi 7: 1/6',
          '5 qizil, 3 ko‘k → 5/14',
          '12/18 = 2/3',
          '1 − 25/36 = 11/36',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ikki marta sanash, nol raqami va qaytarmasdan tanlashdagi xatolarni tuzatish',
        keyPoints: [
          'Tartib muhim bo‘lmasa $A$ ishlatish',
          '0 birinchi o‘rinda tura olmaydi',
          'Qaytarmasdan tanlashda maxrajni kamaytirmaslik',
          'Shartli ehtimollikda noto‘g‘ri maxraj',
        ],
        exampleIdeas: ['90 emas, 45', '5/8 · 5/8 emas'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          r`Ketma-ket tanlovlar soni ko'paytiriladi; tartib muhim bo'lsa $A_n^k = \frac{n!}{(n-k)!}$, muhim bo'lmasa $C_n^k = \frac{n!}{k!(n-k)!}$.`,
          r`Klassik ehtimollik $P(A) = \frac{m}{n}$ — qulay natijalar sonining barcha teng imkoniyatli natijalar soniga nisbati, u $0$ dan $1$ gacha.`,
          r`«Kamida bitta» masalalarida $P(A) = 1 - P(\bar A)$, shartli ehtimollikda esa faqat $B$ guruhi ichida sanaymiz: $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Natijasini oldindan aniq aytib bo'lmaydigan tajriba \textbf{tasodifiy tajriba} deyiladi. Tanga tashlashda $2$ ta natija bor (gerb yoki raqam), o'yin soqqasini tashlashda $6$ ta: $1, 2, 3, 4, 5, 6$.
\begin{example}
Soqqada juft son tushishi uchun $3$ ta natija qulay ($2, 4, 6$), jami natijalar $6$ ta. Qulay natijalar ulushi $\frac{3}{6} = \frac{1}{2}$.
\end{example}
Bu ulush hodisaning \emph{ehtimolligi} deyiladi. Uni hisoblash uchun avval natijalarni to'g'ri \emph{sanashni} o'rganishimiz kerak — buni kombinatorika o'rgatadi.`,
      steps: [
        {
          say: r`Salom! Bugun matematikaning eng qiziqarli bo'limlaridan biri — tasodif matematikasi bilan tanishamiz. Tanga tashlasak, ikki natija bo'lishi mumkin. O'yin soqqasini tashlasak-chi? Olti natija: 1 dan 6 gacha.`,
          board: [
            { type: 'write', text: 'Tasodifiy tajriba', color: BLUE },
            { type: 'write', text: 'Tanga: gerb, raqam — 2 natija' },
            { type: 'write', text: r`Soqqa: $1, 2, 3, 4, 5, 6$ — 6 natija` },
          ],
        },
        {
          say: r`Soqqada juft son tushishi uchun qaysi natijalar mos keladi? 2, 4 va 6 — uchta. Hammasi oltita. Demak natijalarning yarmi bizga qulay. Bu ulushni keyin ehtimollik deb ataymiz.`,
          board: [
            { type: 'write', text: r`Juft: $2, 4, 6$ → $\frac{3}{6} = \frac{1}{2}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz hisoblang. Soqqada 4 dan katta son tushishi uchun nechta natija qulay va ular barcha natijalarning qancha qismi?`,
          board: [],
          check: {
            question:
              'Soqqada 4 dan katta son tushishi natijalarning qancha qismini tashkil qiladi?',
            choices: [r`$\frac{1}{3}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`, r`$\frac{1}{6}$`],
            answerIndex: 0,
            explanation: r`Qulay natijalar $5$ va $6$ — ikkita, jami oltita: $\frac{2}{6} = \frac{1}{3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bank kartasining PIN-kodi $4$ ta raqamdan iborat (raqamlar takrorlanishi mumkin). Nechta turli PIN-kod bor? Begona odam kodni bir urinishda topib olishining ehtimolligi qancha?
\end{example}
Barcha kodlarni yozib chiqish juda uzoq. Bizga \emph{sanash qoidalari} va \emph{ehtimollik formulasi} kerak.`,
      steps: [
        {
          say: r`Hayotiy savol. Bank kartangizning PIN-kodi to'rt xonali, raqamlar takrorlanishi mumkin. Nechta turli kod bor? Agar kimdir tasodifan bitta kod tersa, uning to'g'ri chiqish ehtimolligi qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'PIN-kod: _ _ _ _', color: BLUE },
            { type: 'write', text: 'Nechta variant? Taxmin qilish ehtimolligi?' },
          ],
        },
        {
          say: r`Hammasini yozib chiqish soatlab vaqt oladi. Bugun ikki narsani o'rganamiz: variantlarni tez sanashni — bu kombinatorika, va imkoniyatni son bilan o'lchashni — bu ehtimollik.`,
          board: [
            { type: 'write', text: 'Sanash → kombinatorika', color: RED },
            { type: 'write', text: 'Imkoniyat → ehtimollik', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{example}
$3$ ta ko'ylak ($K_1, K_2, K_3$) va $2$ ta shim ($S_1, S_2$) bor. Nechta turli kiyim to'plami tuzish mumkin?
\end{example}
\begin{solution}
Daraxt chizamiz: har bir ko'ylakdan $2$ ta shoxcha chiqadi. Jami $3\cdot 2 = 6$ ta shoxcha uchi — $6$ ta to'plam.
\end{solution}
\begin{example}
$A$, $B$, $C$ uch kishini qatorga necha usulda tizish mumkin?
\end{example}
\begin{solution}
Birinchi o'ringa $3$ kishidan biri, ikkinchisiga qolgan $2$ tadan biri, uchinchisiga oxirgi $1$ kishi: $3\cdot 2\cdot 1 = 6$. Ular: $ABC$, $ACB$, $BAC$, $BCA$, $CAB$, $CBA$.
\end{solution}`,
      steps: [
        {
          say: r`Keling, kichik misoldan boshlaymiz. Uchta ko'ylak va ikkita shim bor. Nechta kiyim to'plami chiqadi? Daraxt chizaman: avval ko'ylakni tanlaymiz — uchta shoxcha.`,
          board: [
            { type: 'newPage' },
            { type: 'point', at: [-6, 0], label: 'start' },
            { type: 'line', from: [-6, 0], to: [-2, 4] },
            { type: 'line', from: [-6, 0], to: [-2, 0] },
            { type: 'line', from: [-6, 0], to: [-2, -4] },
            { type: 'point', at: [-2, 4], label: 'K1' },
            { type: 'point', at: [-2, 0], label: 'K2' },
            { type: 'point', at: [-2, -4], label: 'K3' },
          ],
        },
        {
          say: r`Endi har bir ko'ylakdan ikkita shoxcha chiqadi — shim tanlovi. Shoxcha uchlarini sanang: har bir ko'ylak uchun 2 tadan, jami 3 karra 2 — oltita to'plam. Tanlovlar ketma-ket bo'lsa, variantlar soni ko'paytiriladi!`,
          board: [
            { type: 'line', from: [-2, 4], to: [3, 5], color: BLUE },
            { type: 'line', from: [-2, 4], to: [3, 3], color: BLUE },
            { type: 'line', from: [-2, 0], to: [3, 1], color: BLUE },
            { type: 'line', from: [-2, 0], to: [3, -1], color: BLUE },
            { type: 'line', from: [-2, -4], to: [3, -3], color: BLUE },
            { type: 'line', from: [-2, -4], to: [3, -5], color: BLUE },
            { type: 'write', text: r`$3 \cdot 2 = 6$ to'plam`, color: GREEN },
          ],
        },
        {
          say: r`Yana bir tajriba: A, B, C uch kishini qatorga tizamiz. Birinchi o'ringa uchtadan birini, ikkinchisiga qolgan ikkitadan birini, oxirgisiga qolgan bittasini qo'yamiz. Necha usul chiqadi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA$` },
            { type: 'write', text: r`$3 \cdot 2 \cdot 1 = ?$`, color: BLUE },
          ],
          check: {
            question: 'To‘rt kishi ($A, B, C, D$) qatorga necha usulda tizilishi mumkin?',
            choices: ['$24$', '$16$', '$12$', '$4$'],
            answerIndex: 0,
            explanation: r`$4 \cdot 3 \cdot 2 \cdot 1 = 24$: har bir keyingi o'ringa bittadan kam nomzod qoladi.`,
          },
        },
      ],
    },
    /* 4. counting */
    {
      materialLatex: r`\begin{rule}[ko'paytirish qoidasi]
Birinchi tanlov $m$ usulda, undan keyin ikkinchisi $n$ usulda bajarilsa, ikkala tanlov birgalikda $m\cdot n$ usulda bajariladi.
\end{rule}
\begin{rule}[qo'shish qoidasi]
Bir-birini istisno qiluvchi variantlar: birinchi tur $m$ ta, ikkinchi tur $n$ ta bo'lsa, jami $m + n$ ta.
\end{rule}
\begin{definition}
$n! = 1\cdot 2\cdot 3 \cdots n$ ("$n$ faktorial"), $0! = 1$.
\begin{itemize}
\item \textbf{O'rin almashtirishlar}: $n$ ta elementni qatorga terish soni $P_n = n!$.
\item \textbf{O'rinlashtirishlar} (tartib muhim): $n$ tadan $k$ tasini tanlab joylashtirish $A_n^k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$.
\item \textbf{Guruhlashlar} (tartib muhim emas): $n$ tadan $k$ tasini tanlash $C_n^k = \frac{n!}{k!\,(n-k)!}$.
\end{itemize}
\end{definition}
\begin{proof}[$C_n^k$ formulasi]
Har bir $k$ elementli guruhni $k!$ usulda tartiblash mumkin. Demak tartiblangan tanlovlar soni $A_n^k = C_n^k\cdot k!$, bundan $C_n^k = \frac{A_n^k}{k!}$.
\end{proof}
PIN-kod: har bir o'ringa $10$ ta raqam, $10\cdot 10\cdot 10\cdot 10 = 10\,000$ ta kod.`,
      steps: [
        {
          say: r`Endi qoidalarni aniq aytamiz. Ko'paytirish qoidasi: tanlovlar ketma-ket bajarilsa, variantlar soni ko'paytiriladi. Qo'shish qoidasi: variantlar "yoki u, yoki bu" bo'lsa, qo'shiladi. PIN-kod: har bir o'ringa 10 ta raqam — jami 10 ming kod.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`"va keyin" → $m \cdot n$;   "yoki" → $m + n$`, color: BLUE },
            {
              type: 'write',
              text: r`PIN: $10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Qatorga terish soni — bu $n$ faktorial: 1 dan $n$ gacha sonlar ko'paytmasi. Masalan, 5 ta kitobni javonga $5! = 120$ usulda terish mumkin. Agar $n$ tadan faqat $k$ tasini tanlab, joylashtirsak — tartib muhim — bu o'rinlashtirish.`,
          board: [
            { type: 'formula', latex: r`P_n = n!, \quad 5! = 120` },
            { type: 'formula', latex: r`A_n^k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}` },
          ],
        },
        {
          say: r`Tartib muhim bo'lmasa-chi? Masalan, ikki navbatchini tanlash: "Ali va Vali" bilan "Vali va Ali" — bitta juftlik. Har bir guruh o'rinlashtirishlarda $k!$ marta sanalgan, shuning uchun $k!$ ga bo'lamiz.`,
          board: [
            { type: 'formula', latex: r`C_n^k = \frac{A_n^k}{k!} = \frac{n!}{k!\,(n-k)!}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Sinfdagi 6 o'quvchidan 2 navbatchi tanlash kerak. Bu yerda tartib muhimmi? Yo'q — ikkalasi ham shunchaki navbatchi. Qaysi formula va qanday javob?`,
          board: [{ type: 'write', text: r`$C_6^2 = \frac{6 \cdot 5}{2!} = ?$`, color: BLUE }],
          check: {
            question: '6 o‘quvchidan 2 navbatchini necha usulda tanlash mumkin?',
            choices: ['$15$', '$30$', '$12$', '$36$'],
            answerIndex: 0,
            explanation: r`Tartib muhim emas: $C_6^2 = \frac{6\cdot 5}{2} = 15$. $30$ — bu $A_6^2$, unda har bir juftlik ikki marta sanalgan.`,
          },
        },
      ],
    },
    /* 5. probability */
    {
      materialLatex: r`\begin{definition}
Tajribaning barcha natijalari $n$ ta va ular teng imkoniyatli bo'lsin. Agar $A$ hodisaga $m$ ta natija qulay bo'lsa, $A$ ning \textbf{ehtimolligi}
\[ P(A) = \frac{m}{n}. \]
\end{definition}
\begin{property}
$0 \le P(A) \le 1$; muqarrar hodisa ehtimolligi $1$, mumkin bo'lmagan hodisaniki $0$. \textbf{Teskari hodisa} $\bar A$ ("$A$ ro'y bermadi"): $P(\bar A) = 1 - P(A)$.
\end{property}
\begin{definition}
\textbf{Shartli ehtimollik} $P(A \mid B)$ — $B$ ro'y bergani ma'lum bo'lganda $A$ ning ehtimolligi. Teng imkoniyatli natijalarda faqat $B$ guruhi ichida sanaymiz:
\[ P(A \mid B) = \frac{n(A \cap B)}{n(B)}. \]
\end{definition}
PIN-kod: $P = \frac{1}{10\,000} = 0{,}0001$. Kod topilmasligi ehtimolligi $1 - 0{,}0001 = 0{,}9999$.`,
      steps: [
        {
          say: r`Endi ehtimollik ta'rifi. Barcha natijalar $n$ ta va teng imkoniyatli, ulardan $m$ tasi bizga qulay. U holda hodisaning ehtimolligi $m$ bo'lingan $n$ ga. PIN-kodni bir urinishda topish ehtimolligi — o'n mingdan bir.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(A) = \frac{m}{n} = \frac{\text{qulay}}{\text{barcha}}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`PIN: $P = \frac{1}{10\,000} = 0{,}0001$`, color: GREEN },
          ],
        },
        {
          say: r`Ehtimollik har doim 0 dan 1 gacha. Teskari hodisa — "$A$ ro'y bermadi" — ehtimolligi 1 ayiruv $P(A)$. Shartli ehtimollik esa qo'shimcha ma'lumot berilganda hisoblanadi: biz faqat $B$ guruhi ichida sanaymiz.`,
          board: [
            { type: 'write', text: r`$0 \le P(A) \le 1$` },
            { type: 'formula', latex: r`P(\bar A) = 1 - P(A)` },
            { type: 'formula', latex: r`P(A \mid B) = \frac{n(A \cap B)}{n(B)}` },
          ],
        },
        {
          say: r`Darrov tekshiramiz. Soqqa tashlandi va juft son tushgani ma'lum. Bu son 4 ekanining ehtimolligi qancha? Endi barcha natijalar 6 ta emas — faqat juftlar ichida sanang.`,
          board: [{ type: 'write', text: r`$B$: juft $= \{2, 4, 6\}$`, color: BLUE }],
          check: {
            question: 'Soqqada juft son tushgani ma’lum. Uning 4 bo‘lish ehtimolligi?',
            choices: [r`$\frac{1}{3}$`, r`$\frac{1}{6}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`],
            answerIndex: 0,
            explanation: r`Shart bo'yicha natijalar faqat $2, 4, 6$; qulayi bitta: $P = \frac{1}{3}$.`,
          },
        },
      ],
    },
    /* 6. ex-counting */
    {
      materialLatex: r`\begin{example}
$10$ kishi o'zaro bir martadan qo'l berib ko'rishdi. Jami nechta qo'l berish bo'ldi?
\end{example}
\begin{solution}
Har bir qo'l berish — $2$ kishilik juftlik, tartib muhim emas: $C_{10}^2 = \frac{10\cdot 9}{2} = 45$.
\end{solution}
\begin{example}
$8$ sportchi orasida oltin, kumush va bronza medallar necha usulda taqsimlanishi mumkin?
\end{example}
\begin{solution}
Tartib muhim (oltin $\ne$ kumush): $A_8^3 = 8\cdot 7\cdot 6 = 336$.
\end{solution}
\begin{example}[imtihon darajasi]
$0, 1, 2, 3, 4$ raqamlaridan raqamlari takrorlanmaydigan nechta uch xonali son tuzish mumkin?
\end{example}
\begin{solution}
Birinchi raqam $0$ bo'la olmaydi: $4$ usul. Ikkinchisi — qolgan $4$ ta raqamdan biri (endi $0$ ham mumkin), uchinchisi — qolgan $3$ tadan biri: $4\cdot 4\cdot 3 = 48$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: 10 kishi o'zaro bir martadan qo'l berib ko'rishdi. Har bir qo'l berish — ikki kishilik juftlik, "Ali Valiga" va "Vali Aliga" — bir xil. Tartib muhim emas, demak guruhlash.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Qo‘l berish: tartib muhim emas', color: BLUE },
            { type: 'write', text: r`$C_{10}^2 = \frac{10 \cdot 9}{2} = 45$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: 8 sportchi orasida oltin, kumush va bronza. Bu yerda tartib muhim — oltin olish kumush olishdan farq qiladi. Demak o'rinlashtirish: 8 karra 7 karra 6.`,
          board: [
            { type: 'write', text: '2) Medallar: tartib muhim', color: BLUE },
            { type: 'write', text: r`$A_8^3 = 8 \cdot 7 \cdot 6 = 336$`, color: GREEN },
          ],
        },
        {
          say: r`Imtihon masalasi: 0, 1, 2, 3, 4 raqamlaridan raqamlari takrorlanmaydigan uch xonali sonlar. Tuzoq — nol! U birinchi o'rinda tura olmaydi, shuning uchun birinchi o'ringa faqat 4 ta raqam. Keyingi o'ringa esa nol ham mumkin.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) _ _ _ : birinchi raqam $\ne 0$`, color: BLUE },
            { type: 'write', text: r`$4 \cdot 4 \cdot 3 = 48$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'Sinfdagi 7 o‘quvchidan 3 kishilik komissiya necha usulda tuziladi?',
            choices: ['$35$', '$210$', '$21$', '$343$'],
            answerIndex: 0,
            explanation: r`Komissiyada tartib muhim emas: $C_7^3 = \frac{7\cdot 6\cdot 5}{3\cdot 2\cdot 1} = 35$. $210 = A_7^3$ — har bir komissiyani $3! = 6$ marta sanaydi.`,
          },
        },
      ],
    },
    /* 7. ex-probability */
    {
      materialLatex: r`\begin{example}
Ikki soqqa tashlandi. Tushgan sonlar yig'indisi $7$ bo'lish ehtimolligi qancha?
\end{example}
\begin{solution}
Barcha natijalar $6\cdot 6 = 36$. Qulaylari: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$ — $6$ ta. $P = \frac{6}{36} = \frac{1}{6}$.
\end{solution}
\begin{example}
Xaltada $5$ ta qizil va $3$ ta ko'k shar bor. Qaytarmasdan $2$ ta shar olinadi. Ikkalasi qizil bo'lish ehtimolligi?
\end{example}
\begin{solution}
1-usul: $P = \frac{5}{8}\cdot\frac{4}{7} = \frac{20}{56} = \frac{5}{14}$ (ikkinchi olishda $7$ ta shar, $4$ tasi qizil). 2-usul: $P = \frac{C_5^2}{C_8^2} = \frac{10}{28} = \frac{5}{14}$.
\end{solution}
\begin{example}
Sinfdagi $30$ o'quvchidan $18$ tasi sport to'garagiga qatnaydi, ulardan $12$ tasi qiz bola. Sportchilar orasidan tasodifan tanlangan o'quvchining qiz bola bo'lish ehtimolligi?
\end{example}
\begin{solution}
Shartli ehtimollik: faqat sportchilar ichida sanaymiz: $P = \frac{12}{18} = \frac{2}{3}$.
\end{solution}
\begin{example}[imtihon darajasi]
Soqqa $2$ marta tashlanadi. Kamida bir marta $6$ tushish ehtimolligi?
\end{example}
\begin{solution}
Teskari hodisa: birorta ham $6$ tushmaydi — $5\cdot 5 = 25$ natija. $P = 1 - \frac{25}{36} = \frac{11}{36}$.
\end{solution}`,
      steps: [
        {
          say: r`Ehtimollik misollari. Ikki soqqa tashlandi — barcha natijalar 6 karra 6, ya'ni 36 juftlik. Yig'indi 7 bo'ladigan juftlarni yozib chiqamiz: oltita. Demak ehtimollik oltidan bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Ikki soqqa, yig‘indi 7', color: BLUE },
            { type: 'write', text: r`$(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$` },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: xaltada 5 qizil va 3 ko'k shar. Qaytarmasdan ikkitasini olamiz. Birinchisi qizil bo'lish ehtimolligi sakkizdan besh. Diqqat: ikkinchi olishda xaltada 7 ta shar va 4 ta qizil qoladi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -1.5],
                [6, -1.5],
                [6, 1.5],
                [-7, 1.5],
              ],
            },
            ...ball(-6, 0, 'Q'),
            ...ball(-4.5, 0, 'Q'),
            ...ball(-3, 0, 'Q'),
            ...ball(-1.5, 0, 'Q'),
            ...ball(0, 0, 'Q'),
            ...ball(2, 0, 'K'),
            ...ball(3.5, 0, 'K'),
            ...ball(5, 0, 'K'),
            {
              type: 'write',
              text: r`2) $P = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Xuddi shu javobni guruhlashlar bilan ham olamiz: 8 ta shardan 2 tasini tanlash 28 usulda, ulardan ikkala qizilini tanlash — 5 tadan 2 tasi, 10 usulda. Ikki usul bir xil javob berdi — demak to'g'ri ishlaganmiz.`,
          board: [
            {
              type: 'write',
              text: r`$P = \frac{C_5^2}{C_8^2} = \frac{10}{28} = \frac{5}{14}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — shartli ehtimollik. 30 o'quvchidan 18 tasi sportchi, ulardan 12 tasi qiz. Sportchilar ichidan tanlanmoqda, shuning uchun maxrajda 30 emas, 18 turadi. Va imtihon masalasi: ikki marta tashlashda kamida bitta oltilik.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $P(\text{qiz} \mid \text{sport}) = \frac{12}{18} = \frac{2}{3}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: '4) «Kamida bitta 6» → teskari: «birorta ham 6 yo‘q»',
              color: BLUE,
            },
            { type: 'write', text: r`$P = 1 - \frac{5 \cdot 5}{36} = 1 - \frac{25}{36} = ?$` },
          ],
          check: {
            question: 'Soqqa 2 marta tashlanadi. Kamida bir marta 6 tushish ehtimolligi?',
            choices: [r`$\frac{11}{36}$`, r`$\frac{1}{3}$`, r`$\frac{25}{36}$`, r`$\frac{1}{36}$`],
            answerIndex: 0,
            explanation: r`Birorta ham $6$ tushmasligi: $\frac{25}{36}$. Demak $1 - \frac{25}{36} = \frac{11}{36}$. $\frac{1}{3} = \frac{1}{6} + \frac{1}{6}$ — xato, chunki $(6;6)$ ikki marta sanalgan.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Tartib muhim bo'lmaganda $A_n^k$ ishlatish: $10$ kishining qo'l berishlari $A_{10}^2 = 90$ emas, $C_{10}^2 = 45$ — har bir juft ikki marta sanalgan.
\end{remark}
\begin{remark}[2-xato]
Raqamlardan son tuzishda $0$ birinchi o'rinda tura olmasligini unutish: $0, 1, 2, 3, 4$ dan $5\cdot 4\cdot 3 = 60$ emas, $48$ ta uch xonali son.
\end{remark}
\begin{remark}[3-xato]
Qaytarmasdan tanlashda ikkinchi marta maxrajni kamaytirmaslik: $\frac{5}{8}\cdot\frac{5}{8}$ emas, $\frac{5}{8}\cdot\frac{4}{7}$.
\end{remark}
\begin{remark}[4-xato]
Shartli ehtimollikda butun guruhni maxrajga qo'yish: $\frac{12}{30}$ emas, $\frac{12}{18}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — tartib muhim emas joyda o'rinlashtirish ishlatish. 10 kishining qo'l berishini 10 karra 9, ya'ni 90 deb sanashadi. Ammo har bir qo'l berish ikki marta sanalgan, to'g'ri javob 45.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A_{10}^2 = 90$ ✗`, color: RED },
            { type: 'write', text: r`$C_{10}^2 = 45$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — nolni unutish. 0, 1, 2, 3, 4 dan uch xonali sonlar 5 karra 4 karra 3 — 60 emas, chunki "012" uch xonali son emas. Uchinchi xato: qaytarmasdan olishda maxrajni kamaytirmaslik.`,
          board: [
            {
              type: 'write',
              text: r`$5 \cdot 4 \cdot 3 = 60$ ✗ → $4 \cdot 4 \cdot 3 = 48$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{5}{8}\cdot\frac{5}{8}$ ✗ → $\frac{5}{8}\cdot\frac{4}{7}$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`To'rtinchi xato — shartli ehtimollikda maxrajni adashtirish. Shart nima desa, o'sha guruh ichida sanaymiz. Tekshirib ko'raylik.`,
          board: [
            { type: 'write', text: 'Shart → faqat o‘sha guruh ichida sanaymiz', color: BLUE },
          ],
          check: {
            question:
              '25 o‘quvchidan 10 tasi a’lochi, ulardan 4 tasi o‘g‘il bola. A’lochilar orasidan tanlangan o‘quvchi o‘g‘il bola bo‘lish ehtimolligi?',
            choices: [r`$\frac{2}{5}$`, r`$\frac{4}{25}$`, r`$\frac{2}{3}$`, r`$\frac{1}{4}$`],
            answerIndex: 0,
            explanation: r`Faqat a'lochilar ichida sanaymiz: $\frac{4}{10} = \frac{2}{5}$. $\frac{4}{25}$ — butun sinf bo'yicha, shart hisobga olinmagan.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish qoidasi: ketma-ket tanlovlar soni ko'paytiriladi; qo'shish qoidasi: "yoki" bo'lsa qo'shiladi.
\item $P_n = n!$, $A_n^k = \frac{n!}{(n-k)!}$ (tartib muhim), $C_n^k = \frac{n!}{k!(n-k)!}$ (tartib muhim emas).
\item $P(A) = \frac{m}{n}$, $0 \le P(A) \le 1$, $P(\bar A) = 1 - P(A)$.
\item $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$; qaytarmasdan tanlashda keyingi maxraj bittaga kamayadi.
\end{itemize}
\textbf{Keyingi mavzular:} Nyuton binomi va Paskal uchburchagi ($C_n^k$ — binomial koeffitsiyentlar), statistika, ehtimollar nazariyasi (10--11-sinf).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Avval sanaymiz: ketma-ket tanlovlar ko'paytiriladi, tartib muhim bo'lsa $A$, muhim bo'lmasa $C$. Keyin ehtimollik: qulay natijalar barcha natijalarga bo'linadi. "Kamida bitta" bo'lsa — teskari hodisa orqali.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$A_n^k = \frac{n!}{(n-k)!}$ — tartib muhim` },
            { type: 'write', text: r`$C_n^k = \frac{n!}{k!(n-k)!}$ — tartib muhim emas` },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \quad P(\bar A) = 1 - P(A)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Har bir masalada o'zingizga ikki savol bering: tartib muhimmi va tanlov qaytariladimi? Shunda formula o'zi tanlanadi. Keyingi mavzularda $C_n^k$ Nyuton binomida yana uchraydi. Uy vazifasini bajaring — omad!`,
          board: [
            { type: 'write', text: 'Tartib muhimmi? Qaytariladimi?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
