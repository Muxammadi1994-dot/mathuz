import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Tushuncha darsi: o'rin almashtirishlar, o'rinlashtirishlar va guruhlashlar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s3',
  conceptId: 'g9-combinatorics',
  locale: 'uz',
  grade: 9,
  plan: {
    title: "Kombinatorika: o'rin almashtirish, o'rinlashtirish va guruhlash",
    objectives: [
      "Ko'paytirish va qo'shish qoidalarini qo'llaydi",
      "O'rin almashtirishlar sonini P = n! formulasi bilan topadi va uni asoslaydi",
      "Tartib muhim bo'lgan va muhim bo'lmagan tanlovlarni farqlaydi (A va C)",
      'Raqamlardan son tuzish va «kamida bitta» masalalarini yechadi',
    ],
    prerequisites: ["Ko'paytirish va bo'lish", 'Tartibli sanab chiqish', 'Daraja'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'paytirish qoidasi",
        goal: "Variantlar daraxti va ko'paytirish qoidasini yangilash",
        keyPoints: [
          "3 ko'ylak, 2 shim → 3 · 2 = 6",
          'Daraxt chizmasi',
          "Qo'shish qoidasi: yoki — qo'shamiz",
        ],
        exampleIdeas: ['5 yo‘l va 3 yo‘l → 15'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Uch xil savol',
        goal: "Tartib muhim yoki muhim emasligi javobni o'zgartirishini ko'rsatish",
        keyPoints: [
          '5 kitob javonda',
          "10 o'quvchidan sardor va o'rinbosar",
          "10 o'quvchidan 2 navbatchi",
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Uch harfni qatorga teramiz',
        goal: 'A, B, C ning barcha tartiblarini yozib, n! ni kashf qilish',
        keyPoints: ['ABC, ACB, BAC, BCA, CAB, CBA', '3 · 2 · 1 = 6', '4 harf → 24'],
        exampleIdeas: ['4 kishi navbatda → 24'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Uchta formula va ularning isboti',
        goal: "Pₙ = n!, Aₙᵏ, Cₙᵏ = Aₙᵏ/k! ni ko'paytirish qoidasidan keltirib chiqarish",
        keyPoints: [
          'Pₙ = n!',
          'Aₙᵏ = n(n − 1)…(n − k + 1) = n!/(n − k)!',
          'Cₙᵏ = Aₙᵏ/k!',
          '0! = 1',
        ],
        exampleIdeas: ['C₅² = 10'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qaysi formulani tanlaymiz?',
        goal: 'Ikki savol: hammasi qatnashadimi? Tartib muhimmi?',
        keyPoints: [
          'Hammasi joylashadi → P',
          'Bir qismi, tartib muhim → A',
          'Bir qismi, tartib muhim emas → C',
        ],
        exampleIdeas: ['10 dan 3 navbatchi → 120'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'P → A → C → raqamlardan son → «kamida bitta»',
        keyPoints: [
          '5 kitob',
          'Sardor va o‘rinbosar',
          '8 kishi qo‘l beradi',
          '0, 1, 2, 3, 4 dan uch xonali sonlar',
          '6 o‘g‘il, 4 qiz, kamida 1 qiz',
        ],
        exampleIdeas: ['120', '90', '28', '48', '100'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Tartib muhim emas joyda A ishlatish, nol bilan boshlanadigan sonlar, qoidalarni adashtirish',
        keyPoints: [
          'Qo‘l berish: 8 · 7 = 56 ✗',
          '5 · 4 · 3 = 60 ✗ (0 birinchi)',
          '«va» — ko‘paytiramiz, «yoki» — qo‘shamiz',
        ],
        exampleIdeas: ['7 nuqta → 35 uchburchak'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Uch formulani jamlash',
        keyPoints: [
          'Pₙ = n!',
          'Aₙᵏ = n!/(n − k)! — tartib muhim',
          'Cₙᵏ = n!/(k!(n − k)!) — tartib muhim emas',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}[ko'paytirish qoidasi]
Birinchi tanlovni $m$ usulda, undan keyin ikkinchisini $n$ usulda bajarish mumkin bo'lsa, ikkala tanlovni birgalikda («va») $m \cdot n$ usulda bajarish mumkin.
\end{rule}
\begin{rule}[qo'shish qoidasi]
Bir-birini istisno qiluvchi variantlar («yoki») soni qo'shiladi: $m + n$.
\end{rule}
Masalan, $3$ ta ko'ylak va $2$ ta shimdan kiyim tanlash usullari: $3 \cdot 2 = 6$ — buni variantlar daraxtida ko'rish mumkin.`,
      steps: [
        {
          say: r`Salom! Bugun sanash san'atini — kombinatorikani o'rganamiz. Avval asosiy qoidani eslaylik. Uchta ko'ylak va ikkita shimingiz bor. Necha xil kiyinish mumkin? Daraxt chizaman: har bir ko'ylakdan ikkita shoxcha — har bir shim uchun. Jami oltita uchi bor: uch karra ikki.`,
          board: [
            { type: 'write', text: "Ko'paytirish qoidasi", color: BLUE },
            { type: 'point', at: [-6, -1], label: '•' },
            { type: 'line', from: [-6, -1], to: [-2, 2], color: BLUE },
            { type: 'line', from: [-6, -1], to: [-2, -1], color: BLUE },
            { type: 'line', from: [-6, -1], to: [-2, -4], color: BLUE },
            { type: 'point', at: [-2, 2], label: 'K1' },
            { type: 'point', at: [-2, -1], label: 'K2' },
            { type: 'point', at: [-2, -4], label: 'K3' },
            { type: 'line', from: [-2, 2], to: [2, 3], color: GREEN },
            { type: 'line', from: [-2, 2], to: [2, 1.5], color: GREEN },
            { type: 'line', from: [-2, -1], to: [2, 0], color: GREEN },
            { type: 'line', from: [-2, -1], to: [2, -1.5], color: GREEN },
            { type: 'line', from: [-2, -4], to: [2, -3], color: GREEN },
            { type: 'line', from: [-2, -4], to: [2, -4.5], color: GREEN },
            { type: 'write', text: r`$3 \cdot 2 = 6$ xil kiyinish`, color: GREEN },
          ],
        },
        {
          say: r`Qoida: birinchi tanlov m usulda, keyin ikkinchisi n usulda bo'lsa — hammasi m karra n usulda. Esda tuting: «va» bo'lsa ko'paytiramiz. «Yoki» bo'lsa — qo'shamiz: masalan, uchta olma yoki ikkita nokdan bitta meva tanlash — besh usul.`,
          board: [
            { type: 'write', text: r`«va» → $m \cdot n$`, color: BLUE },
            { type: 'write', text: r`«yoki» → $m + n$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3$ olma yoki $2$ nok: $3 + 2 = 5$` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. A shahardan B shaharga beshta yo'l, B dan C ga uchta yo'l bor. A dan B orqali C ga necha xil yo'l bilan borish mumkin?`,
          board: [
            { type: 'write', text: r`$A \to B$: $5$ yo'l, $\ B \to C$: $3$ yo'l`, color: RED },
          ],
          check: {
            question: r`$A$ dan $B$ orqali $C$ ga necha xil yo'l bor?`,
            choices: ['$15$', '$8$', '$125$', '$243$'],
            answerIndex: 0,
            explanation: r`Birinchi qism $5$ usulda «va» ikkinchi qism $3$ usulda: $5 \cdot 3 = 15$. $\ 8$ — qo'shish qoidasini noto'g'ri qo'llash.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Uchta savolni solishtiring:
\begin{enumerate}
\item $5$ ta turli kitobni javonga necha usulda terish mumkin?
\item $10$ o'quvchidan sinf sardori va uning o'rinbosarini necha usulda tanlash mumkin?
\item $10$ o'quvchidan $2$ navbatchini necha usulda tanlash mumkin?
\end{enumerate}
Birinchisida hamma kitob qatnashadi va tartib muhim. Ikkinchisida bir qismi tanlanadi va tartib muhim (Ali — sardor, Vali — o'rinbosar va aksincha — har xil). Uchinchisida tartib muhim emas (Ali va Vali navbatchi — bitta variant). Har biri uchun o'z formulasi bor.`,
      steps: [
        {
          say: r`Endi uchta savol. Birinchisi: beshta turli kitobni javonga necha usulda terish mumkin? Ikkinchisi: o'nta o'quvchidan sinf sardori va o'rinbosarini necha usulda tanlash mumkin? Uchinchisi: o'nta o'quvchidan ikkita navbatchini necha usulda tanlash mumkin? Bir qarashda ikkinchi va uchinchi savol bir xil.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $5$ kitob javonda — ?`, color: BLUE },
            { type: 'write', text: r`2) $10$ dan sardor va o'rinbosar — ?`, color: BLUE },
            { type: 'write', text: r`3) $10$ dan $2$ navbatchi — ?`, color: BLUE },
          ],
        },
        {
          say: r`Lekin farq bor! Ali sardor, Vali o'rinbosar — bu Vali sardor, Ali o'rinbosar bo'lgan holdan boshqa variant. Navbatchilikda esa Ali va Vali — bitta variant, tartib muhim emas. Shuning uchun javoblar ikki marta farq qiladi. Bugun har bir holat uchun formulani topamiz va isbotlaymiz.`,
          board: [
            { type: 'write', text: r`Sardor Ali, o'rinbosar Vali $\ne$ aksincha`, color: RED },
            {
              type: 'write',
              text: r`Navbatchilar $\{$Ali, Vali$\}$ — bitta variant`,
              color: GREEN,
            },
            { type: 'write', text: 'Tartib muhimmi? — asosiy savol', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$A$, $B$, $C$ harflarini qatorga terishning barcha usullarini yozamiz:
\[ ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA \quad \text{— oltita.} \]
Birinchi o'ringa $3$ ta harfdan birini, ikkinchi o'ringa qolgan $2$ tadan birini, uchinchi o'ringa qolgan $1$ tasini qo'yamiz: $3 \cdot 2 \cdot 1 = 6$. To'rtta harf uchun xuddi shunday: $4 \cdot 3 \cdot 2 \cdot 1 = 24$.`,
      steps: [
        {
          say: r`Keling, formulani o'zimiz topamiz. A, B, C harflarini qatorga teramiz. Hammasini yozaman: A B C, A C B, B A C, B C A, C A B, C B A — oltita. Endi sanamay hisoblaymiz: birinchi o'ringa uchta harfdan birini qo'yamiz, ikkinchi o'ringa qolgan ikkitadan birini, uchinchiga — qolgan bittasini. Ko'paytirish qoidasi: uch karra ikki karra bir — olti!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-2, -2],
                [-2, 1],
                [-6, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1.5, -2],
                [2.5, -2],
                [2.5, 1],
                [-1.5, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -2],
                [7, -2],
                [7, 1],
                [3, 1],
              ],
            },
            { type: 'point', at: [-4, -0.5], label: '3' },
            { type: 'point', at: [0.5, -0.5], label: '2' },
            { type: 'point', at: [5, -0.5], label: '1' },
            { type: 'write', text: r`$3 \cdot 2 \cdot 1 = 6$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtta harf bo'lsa-chi? Birinchi o'ringa to'rt variant, keyin uch, ikki, bir. To'rt karra uch karra ikki karra bir — yigirma to'rt. Bunday ko'paytma juda ko'p uchraydi, shuning uchun uning maxsus nomi bor: n faktorial, n undov belgisi bilan yoziladi.`,
          board: [
            { type: 'write', text: r`$4$ harf: $4 \cdot 3 \cdot 2 \cdot 1 = 24$` },
            { type: 'formula', latex: r`n! = 1 \cdot 2 \cdot 3 \cdot \ldots \cdot n` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3! = 6$, $\ 4! = 24$, $\ 5! = 120$` },
          ],
        },
        {
          say: r`Endi o'zingiz. To'rtta do'st kassaga navbatga turdi. Ular necha xil tartibda turishi mumkin?`,
          board: [{ type: 'write', text: r`$4$ kishi navbatda: $\ ?$`, color: RED }],
          check: {
            question: r`$4$ kishi navbatga necha xil tartibda turishi mumkin?`,
            choices: ['$24$', '$16$', '$4$', '$12$'],
            answerIndex: 0,
            explanation: r`$4! = 4 \cdot 3 \cdot 2 \cdot 1 = 24$. $\ 16 = 4^2$ va $12 = 4 \cdot 3$ — o'rinlarning bir qismini hisobga olish.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[o'rin almashtirishlar]
$n$ ta turli elementni qatorga terishlar soni: $P_n = n! = 1 \cdot 2 \cdot \ldots \cdot n$.
\end{theorem}
\begin{proof}
Birinchi o'ringa $n$ ta elementdan istalgani, ikkinchisiga qolgan $n - 1$ tadan biri va hokazo, oxirgi o'ringa — qolgan bittasi. Ko'paytirish qoidasi bo'yicha $n(n - 1) \cdot \ldots \cdot 1 = n!$.
\end{proof}
\begin{theorem}[o'rinlashtirishlar — tartib muhim]
$n$ ta turli elementdan $k$ tasini tanlab, tartib bilan joylashtirishlar soni:
\[ A_n^k = n(n - 1) \cdot \ldots \cdot (n - k + 1) = \frac{n!}{(n - k)!}. \]
\end{theorem}
\begin{proof}
Faqat $k$ ta o'rinni to'ldiramiz: $n$, $n - 1$, …, $n - k + 1$ usul — $k$ ta ko'paytuvchi.
\end{proof}
\begin{theorem}[guruhlashlar — tartib muhim emas]
$n$ ta turli elementdan $k$ tasini tanlashlar soni (tartib muhim emas):
\[ C_n^k = \frac{A_n^k}{k!} = \frac{n!}{k!\,(n - k)!}. \]
\end{theorem}
\begin{proof}
Har bir $k$ elementli guruhni $k!$ usulda tartiblash mumkin, shuning uchun har bir guruh $A_n^k$ da roppa-rosa $k!$ marta sanalgan: $A_n^k = C_n^k \cdot k!$.
\end{proof}
Kelishuv: $0! = 1$ (shunda $P_n = A_n^n = \frac{n!}{0!}$ va $C_n^n = C_n^0 = 1$).`,
      steps: [
        {
          say: r`Endi uchta formulani yozamiz va isbotlaymiz. Birinchisi — o'rin almashtirishlar: n ta elementni qatorga terish — n faktorial usul. Isbotni hozirgina ko'rdik: birinchi o'ringa n variant, keyingisiga n ayiruv bir va hokazo.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'rin almashtirishlar", color: BLUE },
            { type: 'formula', latex: r`P_n = n! = n(n - 1) \cdot \ldots \cdot 2 \cdot 1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkinchisi — o'rinlashtirishlar: n tadan faqat k tasini tanlab, tartib bilan joylashtiramiz. Endi o'rinlar k ta: n karra n ayiruv bir va hokazo, jami k ta ko'paytuvchi. Masalan, o'n o'quvchidan sardor va o'rinbosar: o'n karra to'qqiz — to'qson.`,
          board: [
            { type: 'write', text: "O'rinlashtirishlar (tartib muhim)", color: BLUE },
            {
              type: 'formula',
              latex: r`A_n^k = \underbrace{n(n - 1)\ldots(n - k + 1)}_{k \text{ ta}} = \frac{n!}{(n - k)!}`,
            },
            { type: 'write', text: r`$A_{10}^2 = 10 \cdot 9 = 90$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — guruhlashlar, tartib muhim emas. G'oya juda chiroyli: o'rinlashtirishlarda har bir guruh bir necha marta sanalgan — k faktorial marta, chunki k ta elementni k faktorial usulda tartiblash mumkin. Demak, guruhlar soni — A ni k faktorialga bo'lganimiz. O'n kishidan ikki navbatchi: to'qsonni ikkiga bo'lamiz — qirq besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Guruhlashlar (tartib muhim emas)', color: BLUE },
            { type: 'formula', latex: r`C_n^k = \frac{A_n^k}{k!} = \frac{n!}{k!\,(n - k)!}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$C_{10}^2 = \frac{90}{2} = 45$`, color: GREEN },
            { type: 'write', text: r`$0! = 1$ — kelishuv` },
          ],
        },
        {
          say: r`Endi siz: beshtadan ikkitaning guruhlashlari sonini hisoblang. Avval o'rinlashtirishni toping, keyin ikki faktorialga bo'ling.`,
          board: [{ type: 'write', text: r`$C_5^2 = \ ?$`, color: RED }],
          check: {
            question: r`$C_5^2$ nimaga teng?`,
            choices: ['$20$', '$10$', '$25$', '$5$'],
            answerIndex: 1,
            explanation: r`$A_5^2 = 5 \cdot 4 = 20$, $\ C_5^2 = \frac{20}{2!} = 10$. $\ 20$ — tartibni hisobga olgan son ($A_5^2$).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[formulani tanlash]
Ikkita savol beramiz:
\begin{enumerate}
\item Barcha $n$ element joylashadimi? Ha — $P_n = n!$.
\item Faqat $k$ tasi tanlanadimi? Tartib (o'rin, lavozim, navbat) muhim bo'lsa — $A_n^k$; muhim bo'lmasa (guruh, to'plam, jamoa) — $C_n^k$.
\end{enumerate}
\end{rule}
Murakkab masalalarda ko'paytirish va qo'shish qoidalari bilan birlashtiramiz. Tekshirish usuli: ikkita variantning tartibini almashtirib ko'ring — yangi variant hosil bo'ldimi? Ha — tartib muhim.`,
      steps: [
        {
          say: r`Endi usul: qaysi formulani tanlash? Ikkita savol bering. Birinchi: hamma elementlar joylashadimi? Ha bo'lsa — o'rin almashtirish, n faktorial. Yo'q, faqat bir qismi tanlansa — ikkinchi savol: tartib muhimmi? Lavozim, o'rin, navbat bo'lsa — muhim, A. Oddiy guruh, jamoa bo'lsa — muhim emas, C.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qaysi formula?', color: BLUE },
            { type: 'write', text: r`Hammasi joylashadi → $P_n = n!$` },
            { type: 'write', text: r`$k$ tasi, tartib muhim → $A_n^k$`, color: RED },
            { type: 'write', text: r`$k$ tasi, tartib muhim emas → $C_n^k$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Shubha bo'lsa, oddiy test: ikkita tanlangan kishini almashtirib ko'ring. Yangi variant hosil bo'ldimi? Sardor va o'rinbosar almashsa — ha, boshqa variant, tartib muhim. Ikki navbatchi almashsa — o'sha juftlik, tartib muhim emas.`,
          board: [
            { type: 'write', text: 'Test: ikki elementni almashtiring', color: BLUE },
            { type: 'write', text: 'Yangi variant → A, xuddi o‘sha → C' },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: o'nta o'quvchidan uch kishilik navbatchilar guruhi tuziladi. Formulani tanlang va hisoblang.`,
          board: [{ type: 'write', text: r`$10$ dan $3$ navbatchi: $\ ?$`, color: RED }],
          check: {
            question: r`$10$ o'quvchidan $3$ kishilik navbatchilar guruhini necha usulda tuzish mumkin?`,
            choices: ['$720$', '$120$', '$30$', '$1000$'],
            answerIndex: 1,
            explanation: r`Tartib muhim emas: $C_{10}^3 = \frac{10 \cdot 9 \cdot 8}{3!} = \frac{720}{6} = 120$. $\ 720 = A_{10}^3$ — tartib hisobga olingan.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$5$ ta turli kitobni javonga necha usulda terish mumkin?
\end{example}
\begin{solution}
$P_5 = 5! = 120$.
\end{solution}
\begin{example}
$10$ o'quvchidan sardor va o'rinbosarni necha usulda tanlash mumkin?
\end{example}
\begin{solution}
Tartib muhim: $A_{10}^2 = 10 \cdot 9 = 90$.
\end{solution}
\begin{example}
$8$ kishi uchrashdi va har biri qolganlar bilan bir martadan qo'l berib ko'rishdi. Jami nechta qo'l berish bo'ldi?
\end{example}
\begin{solution}
Har bir qo'l berish — $2$ kishilik juftlik, tartib muhim emas: $C_8^2 = \frac{8 \cdot 7}{2} = 28$.
\end{solution}
\begin{example}
$0, 1, 2, 3, 4$ raqamlaridan raqamlari takrorlanmaydigan nechta uch xonali son tuzish mumkin?
\end{example}
\begin{solution}
Birinchi raqam $0$ bo'la olmaydi: $4$ usul. Ikkinchi raqam — qolgan $4$ tadan biri (endi $0$ ham mumkin), uchinchisi — qolgan $3$ tadan biri: $4 \cdot 4 \cdot 3 = 48$.
\end{solution}
\begin{example}[imtihon darajasi]
Sinfda $6$ o'g'il va $4$ qiz bor. $3$ kishilik guruh tuzish kerak, unda kamida bitta qiz bo'lsin. Necha usulda?
\end{example}
\begin{solution}
Teskari hodisa: guruhda qiz yo'q, ya'ni faqat o'g'illar. Hammasi: $C_{10}^3 = 120$, faqat o'g'illar: $C_6^3 = 20$. Javob: $120 - 20 = 100$. Tekshiruv: $1$ qiz: $4 \cdot C_6^2 = 60$; $\ 2$ qiz: $C_4^2 \cdot 6 = 36$; $\ 3$ qiz: $C_4^3 = 4$; $\ 60 + 36 + 4 = 100$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi va darsning boshidagi savollar. Birinchisi: beshta kitob — hammasi joylashadi, besh faktorial, bir yuz yigirma. Ikkinchisi: sardor va o'rinbosar — tartib muhim, o'n karra to'qqiz, to'qson. Uchinchi savol — ikki navbatchi — qirq besh, ikki marta kam, chunki har bir juftlik bir marta sanaladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $P_5 = 5! = 120$`, color: BLUE },
            { type: 'write', text: r`2) $A_{10}^2 = 10 \cdot 9 = 90$`, color: BLUE },
            { type: 'write', text: r`navbatchilar: $C_{10}^2 = 45$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: sakkiz kishi har biri qolganlar bilan bir martadan qo'l berib ko'rishdi. Har bir qo'l berish — ikki kishilik juftlik. Ali Vali bilan qo'l berdi va Vali Ali bilan qo'l berdi — bu bitta qo'l berish. Tartib muhimmi? Formulani tanlang va hisoblang.`,
          board: [
            { type: 'write', text: r`3) $8$ kishi, har juftlik bir marta: $\ ?$`, color: RED },
          ],
          check: {
            question: r`$8$ kishi o'zaro bir martadan qo'l berishsa, jami nechta qo'l berish bo'ladi?`,
            choices: ['$56$', '$28$', '$64$', '$16$'],
            answerIndex: 1,
            explanation: r`Tartib muhim emas: $C_8^2 = \frac{8 \cdot 7}{2} = 28$. $\ 56 = A_8^2$ — har bir qo'l berishni ikki marta sanash.`,
          },
        },
        {
          say: r`To'rtinchisi — raqamlardan son tuzish: nol, bir, ikki, uch, to'rtdan takrorlanmaydigan uch xonali sonlar. Tuzoq — nol! U birinchi o'rinda tura olmaydi, aks holda son ikki xonali bo'lib qoladi. Birinchi o'ringa to'rt variant. Ikkinchi o'ringa — qolgan to'rtta raqam, endi nol ham mumkin. Uchinchiga — uchta. To'rt karra to'rt karra uch — qirq sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $0, 1, 2, 3, 4$: uch xonali sonlar`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-2, -2],
                [-2, 1],
                [-6, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1.5, -2],
                [2.5, -2],
                [2.5, 1],
                [-1.5, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -2],
                [7, -2],
                [7, 1],
                [3, 1],
              ],
            },
            { type: 'point', at: [-4, -0.5], label: '4 (0 emas)' },
            { type: 'point', at: [0.5, -0.5], label: '4' },
            { type: 'point', at: [5, -0.5], label: '3' },
            { type: 'write', text: r`$4 \cdot 4 \cdot 3 = 48$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Olti o'g'il va to'rt qizdan uch kishilik guruh, unda kamida bitta qiz. To'g'ridan-to'g'ri sanash uchun uch holni ko'rish kerak: bitta, ikkita yoki uchta qiz. Qulayroq yo'l bor — teskari hodisa: barcha guruhlardan qizsiz, ya'ni faqat o'g'illardan iborat guruhlarni ayiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $6$ o'g'il, $4$ qiz; $3$ kishi, kamida $1$ qiz`,
              color: BLUE,
            },
            { type: 'write', text: r`Hammasi: $C_{10}^3 = 120$` },
            { type: 'write', text: r`Faqat o'g'illar: $C_6^3 = \frac{6 \cdot 5 \cdot 4}{6} = 20$` },
            { type: 'write', text: '«Kamida bitta» = hammasi − «birorta ham yo‘q»', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Javobni hisoblang. Keyin xohlasangiz, uchta holni alohida sanab tekshiring: bitta qiz va ikki o'g'il, ikki qiz va bitta o'g'il, uchta qiz.`,
          board: [{ type: 'write', text: r`$120 - 20 = \ ?$`, color: RED }],
          check: {
            question: r`Kamida bitta qiz bo'lgan $3$ kishilik guruhlar soni:`,
            choices: ['$100$', '$120$', '$96$', '$60$'],
            answerIndex: 0,
            explanation: r`$120 - 20 = 100$. Tekshiruv: $4 \cdot 15 + 6 \cdot 6 + 4 = 60 + 36 + 4 = 100$. $\ 60$ — faqat «roppa-rosa bitta qiz» holi.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Tartib muhim bo'lmagan joyda $A$ ni ishlatish: $8$ kishi qo'l berishsa, «$8 \cdot 7 = 56$» \emph{noto'g'ri} — har bir juftlik ikki marta sanaldi. To'g'risi: $C_8^2 = 28$.
\end{remark}
\begin{remark}[2-xato]
Raqamlardan son tuzishda $0$ birinchi o'rinda turishini hisobga olmaslik: «$5 \cdot 4 \cdot 3 = 60$» \emph{noto'g'ri}, chunki $012$ — uch xonali son emas. To'g'risi: $4 \cdot 4 \cdot 3 = 48$.
\end{remark}
\begin{remark}[3-xato]
Qoidalarni adashtirish: ketma-ket tanlovlar («va») ko'paytiriladi, bir-birini istisno qiluvchi hollar («yoki») qo'shiladi. «Kamida bitta» masalasida esa ko'pincha teskari hodisani ayirish qulay.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — tartib muhim bo'lmagan joyda A ni ishlatish. Qo'l berishda sakkiz karra yetti — ellik olti deb yozish xato: har bir qo'l berish ikki marta sanaldi. Ikkinchisi — nol bilan boshlanadigan «sonlar»ni ham sanash: besh karra to'rt karra uch — oltmish emas, chunki nol, bir, ikki — uch xonali son emas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Qo'l berish: $8 \cdot 7 = 56$ ✗ $\quad C_8^2 = 28$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$5 \cdot 4 \cdot 3 = 60$ ✗ $\quad 4 \cdot 4 \cdot 3 = 48$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — ko'paytirish va qo'shish qoidalarini adashtirish. Tanlovlar ketma-ket bajarilsa — «va», ko'paytiramiz. Hollar bir-birini istisno qilsa — «yoki», qo'shamiz. «Kamida bitta» degan so'zni ko'rsangiz, darhol teskari hodisani o'ylang.`,
          board: [
            { type: 'write', text: r`«va» → $\cdot$; «yoki» → $+$`, color: BLUE },
            { type: 'write', text: '«Kamida bitta» → hammasi − hech biri', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Tekislikda yettita nuqta bor, ularning hech uchtasi bir to'g'ri chiziqda yotmaydi. Uchlari shu nuqtalarda bo'lgan nechta uchburchak bor? Uchburchak uchlarining tartibi muhimmi?`,
          board: [
            { type: 'point', at: [-5, -1], label: '1' },
            { type: 'point', at: [-3, 3], label: '2' },
            { type: 'point', at: [0, 4], label: '3' },
            { type: 'point', at: [3, 3], label: '4' },
            { type: 'point', at: [5, -1], label: '5' },
            { type: 'point', at: [2, -4], label: '6' },
            { type: 'point', at: [-2, -4], label: '7' },
            {
              type: 'polygon',
              points: [
                [-3, 3],
                [5, -1],
                [-2, -4],
              ],
            },
            { type: 'write', text: r`$7$ nuqta: nechta uchburchak?`, color: RED },
          ],
          check: {
            question: r`Hech uchtasi bir to'g'ri chiziqda yotmaydigan $7$ ta nuqtadan nechta uchburchak yasash mumkin?`,
            choices: ['$35$', '$210$', '$21$', '$343$'],
            answerIndex: 0,
            explanation: r`Uchburchak — $3$ ta nuqta to'plami, tartib muhim emas: $C_7^3 = \frac{7 \cdot 6 \cdot 5}{3!} = \frac{210}{6} = 35$. $\ 210 = A_7^3$; $\ 21 = C_7^2$ — kesmalar soni.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish qoidasi («va») va qo'shish qoidasi («yoki»).
\item O'rin almashtirishlar: $P_n = n!$.
\item O'rinlashtirishlar (tartib muhim): $A_n^k = \frac{n!}{(n - k)!}$.
\item Guruhlashlar (tartib muhim emas): $C_n^k = \frac{n!}{k!\,(n - k)!}$.
\item «Kamida bitta» — hammasidan teskari hodisani ayiramiz; raqamlardan son tuzishda $0$ ni alohida hisobga olamiz.
\end{itemize}
\textbf{Keyingi mavzular:} ehtimollikning klassik ta'rifi, Nyuton binomi, Paskal uchburchagi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Hamma narsa ko'paytirish qoidasidan kelib chiqadi. Hamma elementlarni terish — n faktorial. Bir qismini tanlab, tartib bilan joylashtirish — A. Tartib muhim bo'lmasa — C, ya'ni A ni k faktorialga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`P_n = n!, \qquad A_n^k = \frac{n!}{(n - k)!}, \qquad C_n^k = \frac{n!}{k!\,(n - k)!}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Tartib muhim → A, muhim emas → C' },
          ],
        },
        {
          say: r`Kombinatorika ehtimollar nazariyasining asosi: keyingi darsda qulay hollar sonini aynan shu formulalar bilan sanaymiz. Mashqlarda har safar o'zingizdan so'rang: hammasi qatnashadimi va tartib muhimmi? Shubha bo'lsa — ikki elementni almashtirib ko'ring. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: ehtimollik, Nyuton binomi' },
            { type: 'write', text: 'Tartib muhimmi? — almashtirib ko‘ring!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
