/** Attestation, autumn 2025: questions 20–38. */
import type { Figure, FigureItem, Pt } from '../../figure';
import { H, S, T, mcf, mcn, pyRange } from '../../programs/bank-kit';
import { mc, opt } from '../../school/kit';
import { past, type PastItem } from './types';

const tx = (
  x: number,
  y: number,
  s: string,
  pos?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw',
): FigureItem => ({
  t: 'text',
  at: [x, y],
  s,
  ...(pos ? { pos } : {}),
});
const sg = (a: Pt, b: Pt, o: { dash?: boolean; bold?: boolean } = {}): FigureItem => ({
  t: 'seg',
  a,
  b,
  ...o,
});
const fig = (uz: string, ru: string, en: string, items: FigureItem[], w?: number): Figure => ({
  alt: { uz, ru, en },
  items,
  ...(w ? { w } : {}),
});
/** Points of the graph y = f(x) on [a; b]. */
const gr = (f: (x: number) => number, a: number, b: number, n = 24): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [Number(x.toFixed(3)), Number(f(x).toFixed(3))];
  });

export const autumn2025p2: PastItem[] = [
  past(
    20,
    'att-quadrilaterals',
    5,
    mc(
      T(
        "$ABCD$ rombning $BC$ tomonida $E$ nuqta olingan, $BE:EC=1:4$. $E$ nuqtadan $BC$ ga o'tkazilgan perpendikulyar $BD$ diagonalni $R$ nuqtada, $AC$ diagonalni $M$ nuqtada kesadi, $BR:RD=1:3$. $RM=2\\sqrt{3}$ cm bo'lsa, rombning balandligini toping.",
        'На стороне $BC$ ромба $ABCD$ взята точка $E$, $BE:EC=1:4$. Перпендикуляр к $BC$, проведённый через $E$, пересекает диагональ $BD$ в точке $R$, а диагональ $AC$ — в точке $M$; $BR:RD=1:3$. Найдите высоту ромба, если $RM=2\\sqrt{3}$ см.',
        'Point $E$ lies on side $BC$ of rhombus $ABCD$ with $BE:EC=1:4$. The perpendicular to $BC$ through $E$ meets the diagonal $BD$ at $R$ and the diagonal $AC$ at $M$; $BR:RD=1:3$. If $RM=2\\sqrt{3}$ cm, find the height of the rhombus.',
      ),
      opt(
        '$\\frac{24\\sqrt{3}}{5}$ cm',
        '$\\frac{24\\sqrt{3}}{5}$ см',
        '$\\frac{24\\sqrt{3}}{5}$ cm',
      ),
      [
        opt(
          '$\\frac{12\\sqrt{3}}{5}$ cm',
          '$\\frac{12\\sqrt{3}}{5}$ см',
          '$\\frac{12\\sqrt{3}}{5}$ cm',
        ),
        opt(
          '$\\frac{16\\sqrt{3}}{5}$ cm',
          '$\\frac{16\\sqrt{3}}{5}$ см',
          '$\\frac{16\\sqrt{3}}{5}$ cm',
        ),
        opt(
          '$\\frac{32\\sqrt{3}}{5}$ cm',
          '$\\frac{32\\sqrt{3}}{5}$ см',
          '$\\frac{32\\sqrt{3}}{5}$ cm',
        ),
      ],
      [
        T(
          "$BE=x$, $EC=4x$, $BR=t$, $BD=4t$ bo'lsin. Diagonallar $O$ nuqtada to'g'ri burchak ostida kesishib teng ikkiga bo'linadi: $BO=2t$, $\\angle BOC=90^\\circ$.",
          'Пусть $BE=x$, $EC=4x$, $BR=t$, $BD=4t$. Диагонали пересекаются в точке $O$ под прямым углом и делятся пополам: $BO=2t$, $\\angle BOC=90^\\circ$.',
          'Let $BE=x$, $EC=4x$, $BR=t$, $BD=4t$. The diagonals meet at $O$ at a right angle and bisect each other: $BO=2t$, $\\angle BOC=90^\\circ$.',
        ),
        T(
          "$\\triangle BER\\sim\\triangle BOC$ (umumiy $B$ burchak va to'g'ri burchaklar): $\\frac{x}{2t}=\\frac{t}{5x}$, demak $t^2=\\frac{5}{2}x^2$. Unda $RE=\\sqrt{t^2-x^2}=x\\sqrt{\\frac{3}{2}}$.",
          '$\\triangle BER\\sim\\triangle BOC$ (общий угол $B$ и прямые углы): $\\frac{x}{2t}=\\frac{t}{5x}$, то есть $t^2=\\frac{5}{2}x^2$. Тогда $RE=\\sqrt{t^2-x^2}=x\\sqrt{\\frac{3}{2}}$.',
          '$\\triangle BER\\sim\\triangle BOC$ (common angle $B$ and right angles): $\\frac{x}{2t}=\\frac{t}{5x}$, so $t^2=\\frac{5}{2}x^2$. Then $RE=\\sqrt{t^2-x^2}=x\\sqrt{\\frac{3}{2}}$.',
        ),
        T(
          "$\\beta=\\angle DBC$ bo'lsin: $\\tan\\beta=\\frac{RE}{BE}=\\sqrt{\\frac{3}{2}}$. $\\angle BCA=90^\\circ-\\beta$, shuning uchun $ME=4x\\cot\\beta=4x\\sqrt{\\frac{2}{3}}$.",
          'Пусть $\\beta=\\angle DBC$: $\\tan\\beta=\\frac{RE}{BE}=\\sqrt{\\frac{3}{2}}$. $\\angle BCA=90^\\circ-\\beta$, поэтому $ME=4x\\cot\\beta=4x\\sqrt{\\frac{2}{3}}$.',
          'Let $\\beta=\\angle DBC$: $\\tan\\beta=\\frac{RE}{BE}=\\sqrt{\\frac{3}{2}}$. Since $\\angle BCA=90^\\circ-\\beta$, we get $ME=4x\\cot\\beta=4x\\sqrt{\\frac{2}{3}}$.',
        ),
        S(
          '$RM=ME-RE=x\\left(\\frac{4\\sqrt{6}}{3}-\\frac{\\sqrt{6}}{2}\\right)=\\frac{5\\sqrt{6}}{6}x=2\\sqrt{3},\\quad x=\\frac{6\\sqrt{2}}{5},\\quad BC=5x=6\\sqrt{2}$',
        ),
        T(
          'Balandlik: $h=BC\\sin 2\\beta$, $\\sin 2\\beta=\\frac{2\\tan\\beta}{1+\\tan^2\\beta}=\\frac{2\\sqrt{6}}{5}$. Demak $h=6\\sqrt{2}\\cdot\\frac{2\\sqrt{6}}{5}=\\frac{24\\sqrt{3}}{5}$ cm.',
          'Высота: $h=BC\\sin 2\\beta$, $\\sin 2\\beta=\\frac{2\\tan\\beta}{1+\\tan^2\\beta}=\\frac{2\\sqrt{6}}{5}$. Значит, $h=6\\sqrt{2}\\cdot\\frac{2\\sqrt{6}}{5}=\\frac{24\\sqrt{3}}{5}$ см.',
          'Height: $h=BC\\sin 2\\beta$ with $\\sin 2\\beta=\\frac{2\\tan\\beta}{1+\\tan^2\\beta}=\\frac{2\\sqrt{6}}{5}$. Hence $h=6\\sqrt{2}\\cdot\\frac{2\\sqrt{6}}{5}=\\frac{24\\sqrt{3}}{5}$ cm.',
        ),
      ],
      H(
        T(
          "Romb diagonallari perpendikulyar va kesishish nuqtasida teng ikkiga bo'linadi — $BO$ ni $BR$ orqali yozing.",
          'Диагонали ромба перпендикулярны и делятся пополам — выразите $BO$ через $BR$.',
          'The diagonals of a rhombus are perpendicular and bisect each other — express $BO$ through $BR$.',
        ),
        T(
          "$BER$ va $BOC$ uchburchaklar o'xshashligidan $DBC$ burchakning tangensini toping.",
          'Из подобия треугольников $BER$ и $BOC$ найдите тангенс угла $DBC$.',
          'From the similarity of triangles $BER$ and $BOC$ find the tangent of angle $DBC$.',
        ),
        S('$RM=4x\\sqrt{\\frac{2}{3}}-x\\sqrt{\\frac{3}{2}},\\quad h=5x\\sin 2\\beta$'),
      ),
      '(lambda t: 2*sqrt(3)/(4/t-t)*5*2*t/(1+t**2))(sqrt(Rational(3,2)))',
      '24*sqrt(3)/5',
    ),
    {
      figure: fig(
        "ABCD romb, diagonallari va BC ga perpendikulyar E, R, M nuqtalardan o'tuvchi to'g'ri chiziq",
        'Ромб ABCD с диагоналями и перпендикуляр к BC, проходящий через E, R, M',
        'Rhombus ABCD with its diagonals and the perpendicular to BC through E, R, M',
        [
          {
            t: 'poly',
            p: [
              [-1.697, 8.314],
              [0, 0],
              [8.485, 0],
              [6.788, 8.314],
            ],
          },
          sg([0, 0], [6.788, 8.314]),
          sg([-1.697, 8.314], [8.485, 0]),
          sg([1.697, 0], [1.697, 8.314]),
          { t: 'right', v: [1.697, 0], a: [1.697, 5], b: [8.485, 0] },
          { t: 'dot', at: [1.697, 2.078] },
          { t: 'dot', at: [1.697, 5.543] },
          tx(-1.697, 8.314, 'A', 'nw'),
          tx(0, 0, 'B', 'sw'),
          tx(8.485, 0, 'C', 'se'),
          tx(6.788, 8.314, 'D', 'ne'),
          tx(1.697, 0, 'E', 's'),
          tx(1.697, 2.078, 'R', 'e'),
          tx(1.697, 5.543, 'M', 'ne'),
          tx(1.697, 3.8, '2√3', 'w'),
        ],
        260,
      ),
    },
  ),
  past(
    21,
    'att-polyhedra',
    4,
    mc(
      T(
        "$ABCA_1B_1C_1$ to'g'ri prizmaning asosi muntazam uchburchak, $O$ — $ABC$ ning markazi. $OC$ kesmada $D$ nuqta olingan: $CD:DO=1:3$. $OC_1=12$ dm va $\\angle OC_1D=\\angle DC_1C$. Prizma hajmini ($\\text{dm}^3$ da) toping.",
        'Основание прямой призмы $ABCA_1B_1C_1$ — правильный треугольник, $O$ — центр треугольника $ABC$. На отрезке $OC$ взята точка $D$, $CD:DO=1:3$. $OC_1=12$ дм и $\\angle OC_1D=\\angle DC_1C$. Найдите объём призмы (в $\\text{дм}^3$).',
        'The base of the right prism $ABCA_1B_1C_1$ is an equilateral triangle and $O$ is the centre of $ABC$. Point $D$ lies on $OC$ with $CD:DO=1:3$. $OC_1=12$ dm and $\\angle OC_1D=\\angle DC_1C$. Find the volume of the prism (in $\\text{dm}^3$).',
      ),
      '$384\\sqrt{3}$',
      ['$256\\sqrt{3}$', '$512\\sqrt{3}$', '$424\\sqrt{3}$'],
      [
        T(
          "$OCC_1$ uchburchak to'g'ri burchakli ($CC_1\\perp OC$), $C_1D$ — uning bissektrisasi. Bissektrisa xossasi: $\\frac{OC_1}{CC_1}=\\frac{OD}{DC}=3$, demak $CC_1=4$.",
          'Треугольник $OCC_1$ прямоугольный ($CC_1\\perp OC$), $C_1D$ — его биссектриса. По свойству биссектрисы $\\frac{OC_1}{CC_1}=\\frac{OD}{DC}=3$, значит, $CC_1=4$.',
          'Triangle $OCC_1$ is right-angled ($CC_1\\perp OC$) and $C_1D$ is its bisector. By the bisector property $\\frac{OC_1}{CC_1}=\\frac{OD}{DC}=3$, so $CC_1=4$.',
        ),
        S('$OC=\\sqrt{12^2-4^2}=\\sqrt{128}=8\\sqrt{2}$'),
        T(
          '$OC$ — asosga tashqi chizilgan aylana radiusi: $a=OC\\cdot\\sqrt{3}=8\\sqrt{6}$, $S=\\frac{a^2\\sqrt{3}}{4}=\\frac{384\\sqrt{3}}{4}=96\\sqrt{3}$.',
          '$OC$ — радиус описанной около основания окружности: $a=OC\\cdot\\sqrt{3}=8\\sqrt{6}$, $S=\\frac{a^2\\sqrt{3}}{4}=\\frac{384\\sqrt{3}}{4}=96\\sqrt{3}$.',
          '$OC$ is the circumradius of the base: $a=OC\\cdot\\sqrt{3}=8\\sqrt{6}$ and $S=\\frac{a^2\\sqrt{3}}{4}=\\frac{384\\sqrt{3}}{4}=96\\sqrt{3}$.',
        ),
        S('$V=S\\cdot CC_1=96\\sqrt{3}\\cdot 4=384\\sqrt{3}$'),
      ],
      H(
        T(
          '$OCC_1$ uchburchakda $C_1D$ kesma nima vazifani bajaradi?',
          'Чем является отрезок $C_1D$ в треугольнике $OCC_1$?',
          'What is the segment $C_1D$ in triangle $OCC_1$?',
        ),
        T(
          'Bissektrisa qarshi tomonni yon tomonlarga proporsional kesmalarga ajratadi.',
          'Биссектриса делит противоположную сторону на отрезки, пропорциональные прилежащим сторонам.',
          'A bisector divides the opposite side in the ratio of the adjacent sides.',
        ),
        S('$CC_1=\\frac{12}{3},\\quad OC=\\sqrt{12^2-CC_1^2},\\quad a=OC\\sqrt{3}$'),
      ),
      '(lambda h: (3*(144-h**2))*sqrt(3)/4*h)(max(solve(Eq(12/h,3),h)))',
      '384*sqrt(3)',
    ),
    {
      figure: fig(
        "Muntazam uchburchakli to'g'ri prizma, O asos markazi, D nuqta OC da, OC₁ = 12, C₁D bissektrisa",
        'Правильная треугольная призма, O — центр основания, D на OC, OC₁ = 12, C₁D — биссектриса',
        'Right prism with an equilateral base, O the centre, D on OC, OC₁ = 12, C₁D a bisector',
        [
          sg([-7.57, -3.36], [11.06, -0.94]),
          sg([-3.5, 4.3], [-7.57, -3.36], { dash: true }),
          sg([-3.5, 4.3], [11.06, -0.94], { dash: true }),
          {
            t: 'poly',
            p: [
              [-3.5, 9.3],
              [-7.57, 1.64],
              [11.06, 4.06],
            ],
          },
          sg([-7.57, -3.36], [-7.57, 1.64]),
          sg([11.06, -0.94], [11.06, 4.06]),
          sg([-3.5, 4.3], [-3.5, 9.3], { dash: true }),
          sg([0, 0], [11.06, -0.94], { dash: true }),
          sg([0, 0], [11.06, 4.06], { dash: true }),
          sg([8.3, -0.705], [11.06, 4.06], { dash: true }),
          { t: 'dot', at: [0, 0] },
          { t: 'dot', at: [8.3, -0.705] },
          tx(-3.5, 4.3, 'A', 'nw'),
          tx(-7.57, -3.36, 'B', 'sw'),
          tx(11.06, -0.94, 'C', 'se'),
          tx(-3.5, 9.3, 'A₁', 'n'),
          tx(-7.57, 1.64, 'B₁', 'w'),
          tx(11.06, 4.06, 'C₁', 'ne'),
          tx(0, 0, 'O', 'w'),
          tx(8.3, -0.705, 'D', 's'),
          tx(4.8, 1.76, '12', 'se'),
        ],
        300,
      ),
    },
  ),
  past(
    22,
    'att-expressions',
    3,
    mc(
      T(
        'Ifodani soddalashtiring: $\\left(\\frac{3}{a^2-a+1}-\\frac{3}{a^3+1}+\\frac{a-1}{a^2-1}\\right)^{-1}\\cdot\\left(\\frac{a^{-1}+1}{a}\\right)^2$.',
        'Упростите выражение: $\\left(\\frac{3}{a^2-a+1}-\\frac{3}{a^3+1}+\\frac{a-1}{a^2-1}\\right)^{-1}\\cdot\\left(\\frac{a^{-1}+1}{a}\\right)^2$.',
        'Simplify $\\left(\\frac{3}{a^2-a+1}-\\frac{3}{a^3+1}+\\frac{a-1}{a^2-1}\\right)^{-1}\\cdot\\left(\\frac{a^{-1}+1}{a}\\right)^2$.',
      ),
      '$\\frac{a^3+1}{a^4}$',
      ['$\\frac{a^2+1}{a^2}$', '$\\frac{a+1}{a^2+1}$', '$\\frac{(a+1)^3}{a^3+1}$'],
      [
        T(
          '$\\frac{a-1}{a^2-1}=\\frac{1}{a+1}$, $a^3+1=(a+1)(a^2-a+1)$ — umumiy maxraj.',
          '$\\frac{a-1}{a^2-1}=\\frac{1}{a+1}$, $a^3+1=(a+1)(a^2-a+1)$ — общий знаменатель.',
          '$\\frac{a-1}{a^2-1}=\\frac{1}{a+1}$, and $a^3+1=(a+1)(a^2-a+1)$ is the common denominator.',
        ),
        T(
          'Qavs ichi: $\\frac{3(a+1)-3+(a^2-a+1)}{a^3+1}=\\frac{a^2+2a+1}{a^3+1}=\\frac{(a+1)^2}{a^3+1}$.',
          'В скобках: $\\frac{3(a+1)-3+(a^2-a+1)}{a^3+1}=\\frac{a^2+2a+1}{a^3+1}=\\frac{(a+1)^2}{a^3+1}$.',
          'Inside the brackets: $\\frac{3(a+1)-3+(a^2-a+1)}{a^3+1}=\\frac{a^2+2a+1}{a^3+1}=\\frac{(a+1)^2}{a^3+1}$.',
        ),
        T(
          "Ikkinchi ko'paytuvchi: $\\left(\\frac{a^{-1}+1}{a}\\right)^2=\\left(\\frac{a+1}{a^2}\\right)^2=\\frac{(a+1)^2}{a^4}$.",
          'Второй множитель: $\\left(\\frac{a^{-1}+1}{a}\\right)^2=\\left(\\frac{a+1}{a^2}\\right)^2=\\frac{(a+1)^2}{a^4}$.',
          'Second factor: $\\left(\\frac{a^{-1}+1}{a}\\right)^2=\\left(\\frac{a+1}{a^2}\\right)^2=\\frac{(a+1)^2}{a^4}$.',
        ),
        S('$\\frac{a^3+1}{(a+1)^2}\\cdot\\frac{(a+1)^2}{a^4}=\\frac{a^3+1}{a^4}$'),
      ],
      H(
        T(
          "$a^3+1$ va $a^2-1$ ni ko'paytuvchilarga ajrating.",
          'Разложите $a^3+1$ и $a^2-1$ на множители.',
          'Factor $a^3+1$ and $a^2-1$.',
        ),
        T(
          "Qavs ichini bitta kasrga keltiring, keyin $-1$ daraja uchun kasrni ag'daring.",
          'Сведите скобку к одной дроби, затем переверните её из-за степени $-1$.',
          'Turn the bracket into one fraction, then invert it because of the power $-1$.',
        ),
        S('$\\left(\\frac{(a+1)^2}{a^3+1}\\right)^{-1}\\cdot\\frac{(a+1)^2}{a^4}$'),
      ),
      // value at a = 2
      '(1/(3/(a**2-a+1)-3/(a**3+1)+(a-1)/(a**2-1))*((1/a+1)/a)**2).subs(a,2)',
      '9/16',
    ),
  ),
  past(
    23,
    'att-word-problems',
    2,
    mcn(
      T(
        "Savdogar kilogrammi $6000$ so'mdan $150$ kg yong'oq sotib oldi. Yong'oq tozalangach, massasining $80\\%$ i qoldi. $20\\%$ foyda olish uchun tozalangan yong'oqning kilogrammini necha so'mdan sotish kerak?",
        'Торговец купил $150$ кг орехов по $6000$ сумов за килограмм. После очистки осталось $80\\%$ массы. По какой цене (в сумах) надо продавать килограмм очищенных орехов, чтобы получить $20\\%$ прибыли?',
        'A trader bought $150$ kg of walnuts at $6000$ sums per kilogram. After shelling, $80\\%$ of the mass remained. At what price per kilogram (in sums) must the shelled walnuts be sold to make a $20\\%$ profit?',
      ),
      9000,
      [8000, 7000, 6500],
      [
        T(
          "Xarajat: $150\\cdot 6000=900000$ so'm.",
          'Затраты: $150\\cdot 6000=900000$ сумов.',
          'Cost: $150\\cdot 6000=900000$ sums.',
        ),
        T(
          "$20\\%$ foyda bilan tushum: $900000\\cdot 1.2=1080000$ so'm.",
          'Выручка с прибылью $20\\%$: $900000\\cdot 1.2=1080000$ сумов.',
          'Revenue with a $20\\%$ profit: $900000\\cdot 1.2=1080000$ sums.',
        ),
        T(
          "Tozalangan yong'oq: $150\\cdot 0.8=120$ kg. Narxi: $1080000:120=9000$ so'm.",
          'Очищенных орехов: $150\\cdot 0.8=120$ кг. Цена: $1080000:120=9000$ сумов.',
          'Shelled walnuts: $150\\cdot 0.8=120$ kg. The price is $1080000:120=9000$ sums.',
        ),
      ],
      H(
        T(
          'Savdogar jami qancha pul sarfladi va qancha kilogramm mahsulot qoldi?',
          'Сколько всего денег потратил торговец и сколько килограммов осталось?',
          'How much did the trader spend in total and how many kilograms are left?',
        ),
        T(
          "Tushum xarajatdan $20\\%$ ko'p bo'lishi kerak.",
          'Выручка должна быть на $20\\%$ больше затрат.',
          'The revenue must exceed the cost by $20\\%$.',
        ),
        S('$x=\\frac{150\\cdot 6000\\cdot 1.2}{150\\cdot 0.8}$'),
      ),
      'solve(Eq(150*Rational(8,10)*x-150*6000,Rational(2,10)*150*6000),x)[0]',
    ),
  ),
  past(
    24,
    'att-integral',
    4,
    mcn(
      T(
        "$f(4x)=\\begin{cases}\\frac{1}{\\sqrt{x}}+1, & 0<x\\le 1\\\\ 2x-1, & x>1\\end{cases}$ bo'lsa, $\\int_1^6 f(x)dx$ ni hisoblang.",
        'Вычислите $\\int_1^6 f(x)dx$, если $f(4x)=\\begin{cases}\\frac{1}{\\sqrt{x}}+1, & 0<x\\le 1\\\\ 2x-1, & x>1\\end{cases}$.',
        'Compute $\\int_1^6 f(x)dx$ if $f(4x)=\\begin{cases}\\frac{1}{\\sqrt{x}}+1, & 0<x\\le 1\\\\ 2x-1, & x>1\\end{cases}$.',
      ),
      10,
      [3, 7, 12],
      [
        T(
          "$x$ o'rniga $\\frac{x}{4}$ qo'yib $f(x)$ ni topamiz: $0<x\\le 4$ da $f(x)=\\frac{2}{\\sqrt{x}}+1$, $x>4$ da $f(x)=\\frac{x}{2}-1$.",
          'Заменив $x$ на $\\frac{x}{4}$, найдём $f(x)$: при $0<x\\le 4$ $f(x)=\\frac{2}{\\sqrt{x}}+1$, при $x>4$ $f(x)=\\frac{x}{2}-1$.',
          'Replace $x$ by $\\frac{x}{4}$ to get $f(x)$: for $0<x\\le 4$, $f(x)=\\frac{2}{\\sqrt{x}}+1$; for $x>4$, $f(x)=\\frac{x}{2}-1$.',
        ),
        S(
          '$\\int_1^4\\left(\\frac{2}{\\sqrt{x}}+1\\right)dx=\\left(4\\sqrt{x}+x\\right)\\Big|_1^4=12-5=7$',
        ),
        S(
          '$\\int_4^6\\left(\\frac{x}{2}-1\\right)dx=\\left(\\frac{x^2}{4}-x\\right)\\Big|_4^6=3-0=3$',
        ),
        S('$\\int_1^6 f(x)dx=7+3=10$'),
      ],
      H(
        T(
          "Avval $f(x)$ ning o'zini toping.",
          'Сначала найдите саму функцию $f(x)$.',
          'First find $f(x)$ itself.',
        ),
        T(
          "$f(4x)$ da $x\\to\\frac{x}{4}$ almashtiring; bo'linish nuqtasi ham o'zgaradi.",
          'В $f(4x)$ замените $x\\to\\frac{x}{4}$; точка раздела тоже изменится.',
          'Substitute $x\\to\\frac{x}{4}$ in $f(4x)$; the break point changes too.',
        ),
        S(
          '$\\int_1^4\\left(\\frac{2}{\\sqrt{x}}+1\\right)dx+\\int_4^6\\left(\\frac{x}{2}-1\\right)dx$',
        ),
      ),
      '4*((1/sqrt(x)+1).integrate((x,Rational(1,4),1))+(2*x-1).integrate((x,1,Rational(3,2))))',
    ),
  ),
  past(
    25,
    'att-binomial',
    3,
    mcn(
      T(
        "$(2x-3y)^7$ ning yoyilmasida $A\\cdot x^n\\cdot y^{n+1}$ ko'rinishidagi had bor. $A\\cdot n$ ni toping.",
        'В разложении $(2x-3y)^7$ есть член вида $A\\cdot x^n\\cdot y^{n+1}$. Найдите $A\\cdot n$.',
        'The expansion of $(2x-3y)^7$ contains a term of the form $A\\cdot x^n\\cdot y^{n+1}$. Find $A\\cdot n$.',
      ),
      68040,
      [22680, 45360, 72000],
      [
        T(
          "Har bir hadda darajalar yig'indisi $7$: $n+(n+1)=7$, demak $n=3$.",
          'В каждом члене сумма степеней равна $7$: $n+(n+1)=7$, значит, $n=3$.',
          'In every term the exponents add up to $7$: $n+(n+1)=7$, so $n=3$.',
        ),
        T(
          "$x^3y^4$ li had: $C_7^4(2x)^3(-3y)^4$, ya'ni $A=35\\cdot 8\\cdot 81=22680$.",
          'Член с $x^3y^4$: $C_7^4(2x)^3(-3y)^4$, то есть $A=35\\cdot 8\\cdot 81=22680$.',
          'The term with $x^3y^4$ is $C_7^4(2x)^3(-3y)^4$, so $A=35\\cdot 8\\cdot 81=22680$.',
        ),
        S('$A\\cdot n=22680\\cdot 3=68040$'),
      ],
      H(
        T(
          "Bir jinsli ko'phad yoyilmasida $x$ va $y$ darajalarining yig'indisi nechaga teng?",
          'Чему равна сумма степеней $x$ и $y$ в каждом члене разложения?',
          'What is the sum of the exponents of $x$ and $y$ in each term?',
        ),
        T(
          'Umumiy had: $C_7^k(2x)^{7-k}(-3y)^k$.',
          'Общий член: $C_7^k(2x)^{7-k}(-3y)^k$.',
          'General term: $C_7^k(2x)^{7-k}(-3y)^k$.',
        ),
        S('$A=C_7^4\\cdot 2^3\\cdot(-3)^4,\\quad n=3$'),
      ),
      '((2*x-3*y)**7).expand().coeff(x,3).coeff(y,4)*3',
    ),
    { also: ['2026-spring'] },
  ),
  past(
    26,
    'att-word-problems',
    3,
    mcn(
      T(
        "$A$ va $B$ shaharlar orasi $120$ km. Poyezd yo'lning yarmida $10$ minut to'xtab qoldi va $B$ ga o'z vaqtida yetib borish uchun tezligini $12$ km/soat ga oshirdi. Poyezdning dastlabki tezligini (km/soat) toping.",
        'Расстояние между городами $A$ и $B$ равно $120$ км. На середине пути поезд задержался на $10$ минут и, чтобы прибыть в $B$ вовремя, увеличил скорость на $12$ км/ч. Найдите первоначальную скорость поезда (км/ч).',
        'Cities $A$ and $B$ are $120$ km apart. Halfway the train was delayed for $10$ minutes and, to arrive at $B$ on time, increased its speed by $12$ km/h. Find the original speed of the train (km/h).',
      ),
      60,
      [48, 72, 50],
      [
        T(
          "Dastlabki tezlik $x$ km/soat. Yo'lning ikkinchi yarmi $60$ km: rejadagi vaqt $\\frac{60}{x}$, haqiqiy vaqt $\\frac{60}{x+12}$.",
          'Пусть первоначальная скорость $x$ км/ч. Вторая половина пути $60$ км: по плану $\\frac{60}{x}$ ч, на деле $\\frac{60}{x+12}$ ч.',
          'Let the original speed be $x$ km/h. The second half is $60$ km: planned time $\\frac{60}{x}$ h, actual time $\\frac{60}{x+12}$ h.',
        ),
        T(
          'Yutilgan vaqt $10$ minut $=\\frac{1}{6}$ soat: $\\frac{60}{x}-\\frac{60}{x+12}=\\frac{1}{6}$.',
          'Выигранное время $10$ минут $=\\frac{1}{6}$ часа: $\\frac{60}{x}-\\frac{60}{x+12}=\\frac{1}{6}$.',
          'The time gained is $10$ minutes $=\\frac{1}{6}$ hour: $\\frac{60}{x}-\\frac{60}{x+12}=\\frac{1}{6}$.',
        ),
        S('$\\frac{720}{x(x+12)}=\\frac{1}{6},\\quad x^2+12x-4320=0$'),
        T(
          '$x=60$ yoki $x=-72$. Tezlik musbat: $60$ km/soat.',
          '$x=60$ или $x=-72$. Скорость положительна: $60$ км/ч.',
          '$x=60$ or $x=-72$. The speed is positive: $60$ km/h.',
        ),
      ],
      H(
        T(
          "Faqat yo'lning ikkinchi yarmini qarang: rejadagi va haqiqiy vaqtni solishtiring.",
          'Рассмотрите только вторую половину пути: сравните плановое и фактическое время.',
          'Look only at the second half: compare the planned and the actual time.',
        ),
        T(
          'Vaqtlar farqi $10$ minut — uni soatda yozing.',
          'Разность времён — $10$ минут; запишите её в часах.',
          'The difference of the times is $10$ minutes — write it in hours.',
        ),
        S('$\\frac{60}{x}-\\frac{60}{x+12}=\\frac{1}{6}$'),
      ),
      'max(solve(Eq(60/v-60/(v+12),Rational(1,6)),v))',
    ),
    { also: ['2025-spring'] },
  ),
  past(
    27,
    'att-numbers',
    2,
    mcn(
      T(
        'Hisoblang: $2-\\frac{3\\frac{1}{3}\\cdot 1.9+19.5:4\\frac{1}{2}}{\\frac{62}{75}-0.16}$.',
        'Вычислите: $2-\\frac{3\\frac{1}{3}\\cdot 1.9+19.5:4\\frac{1}{2}}{\\frac{62}{75}-0.16}$.',
        'Compute $2-\\frac{3\\frac{1}{3}\\cdot 1.9+19.5:4\\frac{1}{2}}{\\frac{62}{75}-0.16}$.',
      ),
      -14,
      [14, -16, 0],
      [
        S('$3\\frac{1}{3}\\cdot 1.9=\\frac{10}{3}\\cdot\\frac{19}{10}=\\frac{19}{3}$'),
        S('$19.5:4\\frac{1}{2}=\\frac{39}{2}\\cdot\\frac{2}{9}=\\frac{13}{3}$'),
        T(
          'Surat: $\\frac{19}{3}+\\frac{13}{3}=\\frac{32}{3}$. Maxraj: $\\frac{62}{75}-\\frac{12}{75}=\\frac{50}{75}=\\frac{2}{3}$.',
          'Числитель: $\\frac{19}{3}+\\frac{13}{3}=\\frac{32}{3}$. Знаменатель: $\\frac{62}{75}-\\frac{12}{75}=\\frac{50}{75}=\\frac{2}{3}$.',
          'Numerator: $\\frac{19}{3}+\\frac{13}{3}=\\frac{32}{3}$. Denominator: $\\frac{62}{75}-\\frac{12}{75}=\\frac{50}{75}=\\frac{2}{3}$.',
        ),
        S('$2-\\frac{32}{3}:\\frac{2}{3}=2-16=-14$'),
      ],
      H(
        T(
          'Hamma sonlarni oddiy kasrga aylantiring.',
          'Переведите все числа в обыкновенные дроби.',
          'Turn all numbers into common fractions.',
        ),
        T(
          '$0.16=\\frac{4}{25}=\\frac{12}{75}$. Surat va maxrajni alohida hisoblang.',
          '$0.16=\\frac{4}{25}=\\frac{12}{75}$. Числитель и знаменатель вычислите отдельно.',
          '$0.16=\\frac{4}{25}=\\frac{12}{75}$. Compute the numerator and the denominator separately.',
        ),
        S('$2-\\frac{32}{3}:\\frac{2}{3}$'),
      ),
      '2-(Rational(10,3)*Rational(19,10)+Rational(195,10)/Rational(9,2))/(Rational(62,75)-Rational(16,100))',
    ),
  ),
  past(
    28,
    'att-numbers',
    3,
    mcn(
      T(
        '$\\overline{5A}$ va $\\overline{B1}$ — ikki xonali natural sonlar, $\\gcd(\\overline{5A}; \\overline{B1})=3$. $A+B$ ning eng katta qiymatini toping.',
        '$\\overline{5A}$ и $\\overline{B1}$ — двузначные натуральные числа, $\\gcd(\\overline{5A}; \\overline{B1})=3$. Найдите наибольшее значение $A+B$.',
        '$\\overline{5A}$ and $\\overline{B1}$ are two-digit numbers with $\\gcd(\\overline{5A}, \\overline{B1})=3$. Find the greatest value of $A+B$.',
      ),
      15,
      [12, 16, 18],
      [
        T(
          "Ikkala son ham $3$ ga bo'linadi: $5+A$ va $B+1$ yig'indilar $3$ ga karrali. $A\\in\\{1; 4; 7\\}$, $B\\in\\{2; 5; 8\\}$.",
          'Оба числа делятся на $3$: суммы $5+A$ и $B+1$ кратны $3$. $A\\in\\{1; 4; 7\\}$, $B\\in\\{2; 5; 8\\}$.',
          'Both numbers are divisible by $3$: $5+A$ and $B+1$ are multiples of $3$. So $A\\in\\{1, 4, 7\\}$, $B\\in\\{2, 5, 8\\}$.',
        ),
        T(
          'Eng katta raqamlarni tekshiramiz: $A=7$, $B=8$. $57=3\\cdot 19$, $81=3^4$.',
          'Проверим наибольшие цифры: $A=7$, $B=8$. $57=3\\cdot 19$, $81=3^4$.',
          'Try the largest digits: $A=7$, $B=8$. $57=3\\cdot 19$, $81=3^4$.',
        ),
        T(
          "$\\gcd(57; 81)=3$ — shart bajariladi. Demak eng katta yig'indi $7+8=15$.",
          '$\\gcd(57; 81)=3$ — условие выполнено. Значит, наибольшая сумма $7+8=15$.',
          '$\\gcd(57, 81)=3$, so the condition holds. The greatest sum is $7+8=15$.',
        ),
      ],
      H(
        T(
          "$3$ ga bo'linish belgisidan foydalaning.",
          'Воспользуйтесь признаком делимости на $3$.',
          'Use the divisibility rule for $3$.',
        ),
        T(
          "$A$ va $B$ ning mumkin bo'lgan qiymatlarini yozib, eng kattasidan boshlab tekshiring.",
          'Выпишите возможные значения $A$ и $B$ и проверяйте, начиная с наибольших.',
          'List the possible values of $A$ and $B$ and test them starting from the largest.',
        ),
        S('$57=3\\cdot 19,\\quad 81=3^4$'),
      ),
      `max([a+b for a in ${pyRange(0, 9)} for b in ${pyRange(1, 9)} if Integer(50+a).gcd(10*b+1)==3])`,
    ),
  ),
  past(
    29,
    'att-quadrilaterals',
    3,
    mc(
      T(
        'Teng yonli trapetsiyaga ichki aylana chizish mumkin. Asoslarining nisbati $1:3$, yuzi $\\sqrt{3}$. Yon tomonini toping.',
        'В равнобедренную трапецию можно вписать окружность. Основания относятся как $1:3$, площадь равна $\\sqrt{3}$. Найдите боковую сторону.',
        'A circle can be inscribed in an isosceles trapezoid. Its bases are in the ratio $1:3$ and its area is $\\sqrt{3}$. Find the leg.',
      ),
      '$\\sqrt{2}$',
      ['$2$', '$\\frac{\\sqrt{2}}{2}$', '$\\sqrt{3}$'],
      [
        T(
          "Asoslar $a$ va $3a$. Aylana ichki chizilgan bo'lsa, qarama-qarshi tomonlar yig'indilari teng: $2c=a+3a$, $c=2a$.",
          'Основания $a$ и $3a$. В описанном четырёхугольнике суммы противоположных сторон равны: $2c=a+3a$, $c=2a$.',
          'Let the bases be $a$ and $3a$. In a tangential quadrilateral the sums of opposite sides are equal: $2c=a+3a$, $c=2a$.',
        ),
        T(
          'Balandlik: $h=\\sqrt{c^2-\\left(\\frac{3a-a}{2}\\right)^2}=\\sqrt{4a^2-a^2}=a\\sqrt{3}$.',
          'Высота: $h=\\sqrt{c^2-\\left(\\frac{3a-a}{2}\\right)^2}=\\sqrt{4a^2-a^2}=a\\sqrt{3}$.',
          'Height: $h=\\sqrt{c^2-\\left(\\frac{3a-a}{2}\\right)^2}=\\sqrt{4a^2-a^2}=a\\sqrt{3}$.',
        ),
        S(
          '$S=\\frac{a+3a}{2}\\cdot a\\sqrt{3}=2a^2\\sqrt{3}=\\sqrt{3},\\quad a^2=\\frac{1}{2},\\quad a=\\frac{\\sqrt{2}}{2}$',
        ),
        S('$c=2a=\\sqrt{2}$'),
      ],
      H(
        T(
          "Ichki aylana chizish sharti: qarama-qarshi tomonlar yig'indilari teng.",
          'Условие вписанной окружности: суммы противоположных сторон равны.',
          'Condition for an inscribed circle: the sums of opposite sides are equal.',
        ),
        T(
          'Yon tomon va balandlikni kichik asos $a$ orqali yozing.',
          'Выразите боковую сторону и высоту через меньшее основание $a$.',
          'Express the leg and the height through the shorter base $a$.',
        ),
        S('$c=2a,\\quad 2a^2\\sqrt{3}=\\sqrt{3}$'),
      ),
      // x = a^2: (area)^2 = (2a)^2 * 3a^2 = 12x^2 = 3
      'sqrt(4*max(solve(12*x**2-3,x)))',
      'sqrt(2)',
    ),
  ),
  past(
    30,
    'att-numbers',
    3,
    mcn(
      T(
        '$a$ va $b$ ikki xonali natural sonlar uchun $\\operatorname{lcm}(a; b)=12\\cdot\\gcd(a; b)$. $a+b$ ning eng kichik qiymatini toping.',
        'Для двузначных натуральных чисел $a$ и $b$ верно $\\operatorname{lcm}(a; b)=12\\cdot\\gcd(a; b)$. Найдите наименьшее значение $a+b$.',
        'Two-digit natural numbers $a$ and $b$ satisfy $\\operatorname{lcm}(a, b)=12\\cdot\\gcd(a, b)$. Find the least value of $a+b$.',
      ),
      28,
      [26, 30, 32],
      [
        T(
          "$\\gcd(a; b)=k$ bo'lsin: $a=kx$, $b=ky$, $x$ va $y$ o'zaro tub. Unda $\\operatorname{lcm}(a; b)=kxy$.",
          'Пусть $\\gcd(a; b)=k$: $a=kx$, $b=ky$, $x$ и $y$ взаимно просты. Тогда $\\operatorname{lcm}(a; b)=kxy$.',
          'Let $\\gcd(a, b)=k$: $a=kx$, $b=ky$ with $x$, $y$ coprime. Then $\\operatorname{lcm}(a, b)=kxy$.',
        ),
        T(
          "$kxy=12k$, demak $xy=12$. O'zaro tub juftliklar: $(3; 4)$ va $(1; 12)$.",
          '$kxy=12k$, поэтому $xy=12$. Взаимно простые пары: $(3; 4)$ и $(1; 12)$.',
          '$kxy=12k$, so $xy=12$. The coprime pairs are $(3, 4)$ and $(1, 12)$.',
        ),
        T(
          "$(3; 4)$: kichik son $3k\\ge 10$, demak $k\\ge 4$; $k=4$ da $12$ va $16$, yig'indi $28$.",
          '$(3; 4)$: меньшее число $3k\\ge 10$, значит, $k\\ge 4$; при $k=4$ числа $12$ и $16$, сумма $28$.',
          '$(3, 4)$: the smaller number $3k\\ge 10$, so $k\\ge 4$; $k=4$ gives $12$ and $16$, sum $28$.',
        ),
        T(
          '$(1; 12)$: $k\\ge 10$, lekin $12k\\ge 120$ — ikki xonali emas. Javob: $28$.',
          '$(1; 12)$: $k\\ge 10$, но тогда $12k\\ge 120$ — не двузначное. Ответ: $28$.',
          '$(1, 12)$: $k\\ge 10$, but then $12k\\ge 120$ is not a two-digit number. Answer: $28$.',
        ),
      ],
      H(
        T(
          'Sonlarni EKUB orqali yozing: $a=kx$, $b=ky$.',
          'Запишите числа через их НОД: $a=kx$, $b=ky$.',
          'Write the numbers through their greatest common divisor: $a=kx$, $b=ky$.',
        ),
        T(
          "$xy$ nechaga teng? $x$ va $y$ o'zaro tub ekanini unutmang.",
          'Чему равно $xy$? Не забудьте, что $x$ и $y$ взаимно просты.',
          'What is $xy$? Remember that $x$ and $y$ are coprime.',
        ),
        S('$a=3k,\\ b=4k,\\quad 3k\\ge 10$'),
      ),
      `min([a+b for a in ${pyRange(10, 28)} for b in ${pyRange(10, 28)} if a*b==12*Integer(a).gcd(b)**2])`,
    ),
  ),
  past(
    31,
    'att-triangles',
    2,
    mcn(
      T(
        "Chizmada $a\\parallel b$. Siniq chiziq $a$ to'g'ri chiziq bilan $20^\\circ$ li burchak hosil qiladi, uning sinish nuqtalaridagi burchaklar $110^\\circ$ va $130^\\circ$. $x$ burchakni (gradusda) toping.",
        'На рисунке $a\\parallel b$. Ломаная образует с прямой $a$ угол $20^\\circ$, углы в её вершинах равны $110^\\circ$ и $130^\\circ$. Найдите угол $x$ (в градусах).',
        'In the figure $a\\parallel b$. The broken line makes an angle of $20^\\circ$ with line $a$; its angles at the two vertices are $110^\\circ$ and $130^\\circ$. Find the angle $x$ (in degrees).',
      ),
      140,
      [120, 150, 160],
      [
        T(
          "Har bir sinish nuqtasidan $a$ ga parallel to'g'ri chiziq o'tkazamiz. Birinchi nuqtada ichki almashinuvchi burchak $20^\\circ$, demak $110^\\circ$ ning qolgan qismi $110^\\circ-20^\\circ=90^\\circ$.",
          'Через каждую вершину ломаной проведём прямую, параллельную $a$. В первой вершине накрест лежащий угол равен $20^\\circ$, остаток угла $110^\\circ-20^\\circ=90^\\circ$.',
          'Draw a line parallel to $a$ through each vertex. At the first vertex the alternate angle is $20^\\circ$, so the rest of the angle is $110^\\circ-20^\\circ=90^\\circ$.',
        ),
        T(
          'Ikkinchi nuqtada bir tomonli burchak $180^\\circ-90^\\circ=90^\\circ$, qolgan qismi $130^\\circ-90^\\circ=40^\\circ$.',
          'Во второй вершине односторонний угол $180^\\circ-90^\\circ=90^\\circ$, остаток $130^\\circ-90^\\circ=40^\\circ$.',
          'At the second vertex the co-interior angle is $180^\\circ-90^\\circ=90^\\circ$, and the rest is $130^\\circ-90^\\circ=40^\\circ$.',
        ),
        T(
          "$40^\\circ$ va $x$ — parallel to'g'ri chiziqlardagi bir tomonli burchaklar: $x=180^\\circ-40^\\circ=140^\\circ$.",
          '$40^\\circ$ и $x$ — односторонние углы при параллельных прямых: $x=180^\\circ-40^\\circ=140^\\circ$.',
          '$40^\\circ$ and $x$ are co-interior angles for parallel lines: $x=180^\\circ-40^\\circ=140^\\circ$.',
        ),
      ],
      H(
        T(
          "Sinish nuqtalaridan $a$ va $b$ ga parallel to'g'ri chiziqlar o'tkazing.",
          'Через вершины ломаной проведите прямые, параллельные $a$ и $b$.',
          'Draw lines parallel to $a$ and $b$ through the vertices of the broken line.',
        ),
        T(
          "Ichki almashinuvchi burchaklar teng, bir tomonli burchaklar yig'indisi $180^\\circ$.",
          'Накрест лежащие углы равны, сумма односторонних равна $180^\\circ$.',
          'Alternate angles are equal; co-interior angles add up to $180^\\circ$.',
        ),
        S('$x=180^\\circ-(130^\\circ-90^\\circ)$'),
      ),
      '180-(130-(180-(110-20)))',
    ),
    {
      figure: fig(
        "a va b parallel to'g'ri chiziqlar, ular orasida siniq chiziq: 20°, 110°, 130° va x burchaklar",
        'Параллельные прямые a и b и ломаная между ними: углы 20°, 110°, 130° и x',
        'Parallel lines a and b with a broken line between them; angles 20°, 110°, 130° and x',
        [
          sg([-0.6, 6], [7.4, 6]),
          sg([-0.6, 0], [7.4, 0]),
          sg([4.2, 6], [0.8, 4.762]),
          sg([0.8, 4.762], [0.8, 2.6]),
          sg([0.8, 2.6], [3.899, 0]),
          { t: 'angle', v: [4.2, 6], a: [-0.6, 6], b: [0.8, 4.762], s: '20°' },
          { t: 'angle', v: [0.8, 4.762], a: [4.2, 6], b: [0.8, 2.6], s: '110°' },
          { t: 'angle', v: [0.8, 2.6], a: [0.8, 4.762], b: [3.899, 0], s: '130°' },
          { t: 'angle', v: [3.899, 0], a: [0.8, 2.6], b: [7.4, 0], s: 'x' },
          tx(7.4, 6, 'a', 'e'),
          tx(7.4, 0, 'b', 'e'),
        ],
      ),
    },
  ),
  past(
    32,
    'att-round-solids',
    2,
    mcn(
      T(
        "Silindrning balandligi $6$, asos radiusi $5$. Silindr o'qiga parallel tekislik bilan kesilganda kvadrat hosil bo'ldi. Silindr o'qidan kesim tekisligigacha masofani toping.",
        'Высота цилиндра $6$, радиус основания $5$. Сечение цилиндра плоскостью, параллельной его оси, — квадрат. Найдите расстояние от оси цилиндра до плоскости сечения.',
        'A cylinder has height $6$ and base radius $5$. A plane parallel to its axis cuts it in a square. Find the distance from the axis to the plane of the section.',
      ),
      4,
      [1, 2, 3],
      [
        T(
          "Kesimning bir tomoni balandlikka teng, u kvadrat bo'lgani uchun asosdagi vatar ham $6$ ga teng.",
          'Одна сторона сечения равна высоте; так как это квадрат, хорда основания тоже равна $6$.',
          'One side of the section equals the height; since it is a square, the chord of the base is also $6$.',
        ),
        T(
          "O'qdan tekislikkacha masofa — asos markazidan vatargacha masofa $d$. U vatarni teng ikkiga bo'ladi: yarim vatar $3$.",
          'Расстояние от оси до плоскости — это расстояние $d$ от центра основания до хорды. Перпендикуляр делит хорду пополам: половина равна $3$.',
          'The distance from the axis to the plane is the distance $d$ from the centre of the base to the chord. The perpendicular bisects the chord: half of it is $3$.',
        ),
        S('$d=\\sqrt{5^2-3^2}=\\sqrt{16}=4$'),
      ],
      H(
        T(
          'Kesim kvadrat — asosdagi vatar uzunligi nechaga teng?',
          'Сечение — квадрат. Чему равна хорда в основании?',
          'The section is a square — how long is the chord in the base?',
        ),
        T(
          "Asos aylanasida markazdan vatarga perpendikulyar tushiring va Pifagor teoremasini qo'llang.",
          'Опустите из центра основания перпендикуляр на хорду и примените теорему Пифагора.',
          'Drop the perpendicular from the centre of the base to the chord and use the Pythagorean theorem.',
        ),
        S('$d=\\sqrt{5^2-3^2}$'),
      ),
      'max(solve(d**2+3**2-5**2,d))',
    ),
    {
      figure: fig(
        "Silindr va uning o'qiga parallel kvadrat kesimi",
        'Цилиндр и его квадратное сечение, параллельное оси',
        'A cylinder with a square section parallel to its axis',
        [
          {
            t: 'poly',
            p: [
              [-3, -1.2],
              [3, -1.2],
              [3, 4.8],
              [-3, 4.8],
            ],
            shade: true,
          },
          { t: 'arc', c: [0, 6], rx: 5, ry: 1.5 },
          { t: 'arc', c: [0, 0], rx: 5, ry: 1.5, from: 180, to: 360 },
          { t: 'arc', c: [0, 0], rx: 5, ry: 1.5, from: 0, to: 180, dash: true },
          sg([-5, 0], [-5, 6]),
          sg([5, 0], [5, 6]),
          sg([0, 0], [0, 6], { dash: true }),
          sg([0, 0], [0, -1.2], { dash: true }),
          sg([0, 0], [3, -1.2], { dash: true }),
          { t: 'dot', at: [0, 0] },
          { t: 'dot', at: [0, 6] },
          tx(1.7, -0.6, '5', 'ne'),
          tx(5, 3, '6', 'e'),
        ],
        230,
      ),
    },
  ),
  past(
    33,
    'att-triangles',
    3,
    mcn(
      T(
        "$ABC$ uchburchakda $AD$ — bissektrisa. $D$ nuqtadan $AB$ to'g'ri chiziqqa $DE$ perpendikulyar tushirilgan. $AE=12$, $DE=5$, $DC=13$ bo'lsa, $AC$ ni toping.",
        'В треугольнике $ABC$ $AD$ — биссектриса. Из точки $D$ на прямую $AB$ опущен перпендикуляр $DE$. $AE=12$, $DE=5$, $DC=13$. Найдите $AC$.',
        'In triangle $ABC$, $AD$ is a bisector. The perpendicular $DE$ is dropped from $D$ to the line $AB$. If $AE=12$, $DE=5$ and $DC=13$, find $AC$.',
      ),
      24,
      [23, 26, 30],
      [
        S('$AD=\\sqrt{AE^2+DE^2}=\\sqrt{144+25}=13$'),
        T(
          '$D$ dan $AC$ ga $DF$ perpendikulyar tushiramiz. Bissektrisaning nuqtasi burchak tomonlaridan teng uzoqlikda: $DF=DE=5$, $AF=AE=12$.',
          'Опустим из $D$ перпендикуляр $DF$ на $AC$. Точка биссектрисы равноудалена от сторон угла: $DF=DE=5$, $AF=AE=12$.',
          'Drop the perpendicular $DF$ from $D$ to $AC$. A point of the bisector is equidistant from the sides of the angle: $DF=DE=5$, $AF=AE=12$.',
        ),
        T(
          "$AD=DC=13$, demak $ADC$ teng yonli va $F$ — $AC$ ning o'rtasi.",
          '$AD=DC=13$, значит, треугольник $ADC$ равнобедренный и $F$ — середина $AC$.',
          '$AD=DC=13$, so triangle $ADC$ is isosceles and $F$ is the midpoint of $AC$.',
        ),
        S('$AC=2AF=2\\cdot 12=24$'),
      ],
      H(
        T(
          '$AD$ ni toping va uni $DC$ bilan solishtiring.',
          'Найдите $AD$ и сравните его с $DC$.',
          'Find $AD$ and compare it with $DC$.',
        ),
        T(
          'Bissektrisadagi nuqtadan burchakning ikkala tomoniga perpendikulyarlar teng.',
          'Перпендикуляры из точки биссектрисы к сторонам угла равны.',
          'The perpendiculars from a point of the bisector to the sides of the angle are equal.',
        ),
        S('$AC=AF+FC,\\quad AF=AE,\\quad FC=\\sqrt{13^2-5^2}$'),
      ),
      '2*sqrt(13**2-5**2)',
    ),
    {
      figure: fig(
        "ABC uchburchak, AD bissektrisa, D dan AB to'g'ri chiziqqa DE perpendikulyar; AE = 12, DE = 5, DC = 13",
        'Треугольник ABC, биссектриса AD, перпендикуляр DE к прямой AB; AE = 12, DE = 5, DC = 13',
        'Triangle ABC, bisector AD, perpendicular DE to line AB; AE = 12, DE = 5, DC = 13',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [7.017, 7.076],
              [24, 0],
            ],
          },
          sg([7.017, 7.076], [8.45, 8.521], { dash: true }),
          sg([0, 0], [12, 5]),
          sg([12, 5], [8.45, 8.521]),
          { t: 'right', v: [8.45, 8.521], a: [0, 0], b: [12, 5] },
          { t: 'angle', v: [0, 0], a: [24, 0], b: [12, 5] },
          { t: 'angle', v: [0, 0], a: [12, 5], b: [8.45, 8.521] },
          tx(0, 0, 'A', 'sw'),
          tx(7.017, 7.076, 'B', 'nw'),
          tx(24, 0, 'C', 'se'),
          tx(12, 5, 'D', 'ne'),
          tx(8.45, 8.521, 'E', 'n'),
          tx(10.4, 6.8, '5', 'ne'),
          tx(18, 2.5, '13', 'ne'),
        ],
        320,
      ),
    },
  ),
  past(
    34,
    'att-vectors',
    3,
    mc(
      T(
        '$\\vec{a}(-7; 8; -1)$ va $\\vec{b}(5; -3; -2)$ vektorlarga qurilgan uchburchakning yuzini toping.',
        'Найдите площадь треугольника, построенного на векторах $\\vec{a}(-7; 8; -1)$ и $\\vec{b}(5; -3; -2)$.',
        'Find the area of the triangle built on the vectors $\\vec{a}(-7, 8, -1)$ and $\\vec{b}(5, -3, -2)$.',
      ),
      '$\\frac{19\\sqrt{3}}{2}$',
      ['$\\frac{17\\sqrt{3}}{2}$', '$\\frac{25}{4}$', '$\\frac{19}{2}$'],
      [
        T(
          'Uchburchak yuzi: $S=\\frac{1}{2}\\sqrt{|\\vec{a}|^2|\\vec{b}|^2-(\\vec{a}\\cdot\\vec{b})^2}$.',
          'Площадь треугольника: $S=\\frac{1}{2}\\sqrt{|\\vec{a}|^2|\\vec{b}|^2-(\\vec{a}\\cdot\\vec{b})^2}$.',
          'The area of the triangle is $S=\\frac{1}{2}\\sqrt{|\\vec{a}|^2|\\vec{b}|^2-(\\vec{a}\\cdot\\vec{b})^2}$.',
        ),
        S('$|\\vec{a}|^2=49+64+1=114,\\quad |\\vec{b}|^2=25+9+4=38$'),
        S('$\\vec{a}\\cdot\\vec{b}=-35-24+2=-57$'),
        S(
          '$S=\\frac{1}{2}\\sqrt{114\\cdot 38-57^2}=\\frac{1}{2}\\sqrt{4332-3249}=\\frac{1}{2}\\sqrt{1083}=\\frac{19\\sqrt{3}}{2}$',
        ),
      ],
      H(
        T(
          "Yuzni vektorlar uzunliklari va skalyar ko'paytma orqali yozish mumkin.",
          'Площадь можно выразить через длины векторов и их скалярное произведение.',
          'The area can be written through the lengths of the vectors and their dot product.',
        ),
        T(
          '$S=\\frac{1}{2}|\\vec{a}||\\vec{b}|\\sin\\varphi$ va $\\sin^2\\varphi=1-\\cos^2\\varphi$.',
          '$S=\\frac{1}{2}|\\vec{a}||\\vec{b}|\\sin\\varphi$ и $\\sin^2\\varphi=1-\\cos^2\\varphi$.',
          '$S=\\frac{1}{2}|\\vec{a}||\\vec{b}|\\sin\\varphi$ and $\\sin^2\\varphi=1-\\cos^2\\varphi$.',
        ),
        S('$S=\\frac{1}{2}\\sqrt{114\\cdot 38-(-57)^2}$'),
      ),
      // cross product
      'sqrt((8*(-2)-(-1)*(-3))**2+((-1)*5-(-7)*(-2))**2+((-7)*(-3)-8*5)**2)/2',
      '19*sqrt(3)/2',
    ),
  ),
  past(
    35,
    'att-derivative',
    3,
    mcf(
      T(
        "$OBCA$ to'g'ri to'rtburchakning $B$ uchi $Ox$ o'qida, $A$ uchi $Oy$ o'qida, $C$ uchi esa $y=x^2-8x+16$ parabolada yotadi ($0<x<4$). To'rtburchakning yuzi eng katta bo'lishi uchun $OB$ nechaga teng bo'lishi kerak?",
        'Вершина $B$ прямоугольника $OBCA$ лежит на оси $Ox$, вершина $A$ — на оси $Oy$, а вершина $C$ — на параболе $y=x^2-8x+16$ ($0<x<4$). При какой длине $OB$ площадь прямоугольника наибольшая?',
        'In rectangle $OBCA$ the vertex $B$ lies on the $x$-axis, $A$ on the $y$-axis and $C$ on the parabola $y=x^2-8x+16$ ($0<x<4$). For what length $OB$ is the area of the rectangle greatest?',
      ),
      [4, 3],
      [
        [5, 2],
        [8, 9],
        [1, 1],
      ],
      [
        T(
          "$OB=x$ bo'lsa, $BC=x^2-8x+16=(x-4)^2$. Yuza: $S(x)=x(x-4)^2$, $0<x<4$.",
          'Если $OB=x$, то $BC=x^2-8x+16=(x-4)^2$. Площадь: $S(x)=x(x-4)^2$, $0<x<4$.',
          'If $OB=x$, then $BC=x^2-8x+16=(x-4)^2$. The area is $S(x)=x(x-4)^2$, $0<x<4$.',
        ),
        S("$S'(x)=(x-4)^2+2x(x-4)=(x-4)(3x-4)$"),
        T(
          "$(0; 4)$ oraliqda $S'(x)=0$ faqat $x=\\frac{4}{3}$ da. Undan chapda $S'>0$, o'ngda $S'<0$ — bu maksimum.",
          "На $(0; 4)$ $S'(x)=0$ только при $x=\\frac{4}{3}$. Слева $S'>0$, справа $S'<0$ — это максимум.",
          "On $(0, 4)$ we have $S'(x)=0$ only at $x=\\frac{4}{3}$. To the left $S'>0$ and to the right $S'<0$, so it is a maximum.",
        ),
        S('$OB=\\frac{4}{3}$'),
      ],
      H(
        T(
          "To'rtburchak yuzini $OB=x$ orqali funksiya sifatida yozing.",
          'Запишите площадь как функцию от $OB=x$.',
          'Write the area as a function of $OB=x$.',
        ),
        T(
          "$x^2-8x+16$ — to'la kvadrat. Yuzadan hosila oling.",
          '$x^2-8x+16$ — полный квадрат. Найдите производную площади.',
          '$x^2-8x+16$ is a perfect square. Differentiate the area.',
        ),
        S("$S'(x)=(x-4)(3x-4)=0$"),
      ),
      '[v for v in solve((x*(x**2-8*x+16)).diff(x),x) if v<4][0]',
    ),
    {
      figure: fig(
        "y = x² − 8x + 16 parabola, koordinata o'qlari va C uchi parabolada bo'lgan OBCA to'g'ri to'rtburchak",
        'Парабола y = x² − 8x + 16, оси координат и прямоугольник OBCA с вершиной C на параболе',
        'Parabola y = x² − 8x + 16, the axes and rectangle OBCA with vertex C on the parabola',
        [
          {
            t: 'poly',
            p: [
              [0, 0],
              [1, 0],
              [1, 9],
              [0, 9],
            ],
            shade: true,
          },
          { t: 'axes', x: [-1.5, 8.6], y: [-1.5, 18] },
          { t: 'curve', p: gr((x) => (x - 4) ** 2, -0.15, 7.6) },
          { t: 'dot', at: [1, 9] },
          tx(0, 0, 'O', 'sw'),
          tx(1, 0, 'B', 's'),
          tx(1, 9, 'C', 'ne'),
          tx(0, 9, 'A', 'w'),
          tx(4, 0, '4', 's'),
          tx(0, 16, '16', 'w'),
        ],
        230,
      ),
    },
  ),
  past(
    36,
    'att-integral',
    3,
    mc(
      T(
        'Aniq integralni hisoblang: $\\int_0^{2\\sqrt{2}}\\sqrt{16-x^2}\\,dx$.',
        'Вычислите определённый интеграл: $\\int_0^{2\\sqrt{2}}\\sqrt{16-x^2}\\,dx$.',
        'Compute the definite integral $\\int_0^{2\\sqrt{2}}\\sqrt{16-x^2}\\,dx$.',
      ),
      '$2\\pi+4$',
      ['$4\\pi$', '$2\\pi$', '$\\pi+4$'],
      [
        T(
          "$y=\\sqrt{16-x^2}$ — markazi $O$, radiusi $4$ bo'lgan aylananing yuqori yarmi. Integral $x=0$ va $x=2\\sqrt{2}$ orasidagi yuzaga teng.",
          '$y=\\sqrt{16-x^2}$ — верхняя половина окружности с центром $O$ и радиусом $4$. Интеграл равен площади между $x=0$ и $x=2\\sqrt{2}$.',
          '$y=\\sqrt{16-x^2}$ is the upper half of the circle with centre $O$ and radius $4$. The integral is the area between $x=0$ and $x=2\\sqrt{2}$.',
        ),
        T(
          "$x=2\\sqrt{2}$ da $y=2\\sqrt{2}$, ya'ni bu nuqtaga o'tkazilgan radius $Ox$ bilan $45^\\circ$ tashkil qiladi.",
          'При $x=2\\sqrt{2}$ $y=2\\sqrt{2}$, то есть радиус в эту точку образует с $Ox$ угол $45^\\circ$.',
          'At $x=2\\sqrt{2}$ we have $y=2\\sqrt{2}$, so the radius to this point makes $45^\\circ$ with the $x$-axis.',
        ),
        T(
          "Soha ikki qismdan iborat: $45^\\circ$ li sektor $\\frac{1}{8}\\pi\\cdot 4^2=2\\pi$ va to'g'ri burchakli uchburchak $\\frac{1}{2}\\cdot 2\\sqrt{2}\\cdot 2\\sqrt{2}=4$.",
          'Область состоит из двух частей: сектор $45^\\circ$ площадью $\\frac{1}{8}\\pi\\cdot 4^2=2\\pi$ и прямоугольный треугольник $\\frac{1}{2}\\cdot 2\\sqrt{2}\\cdot 2\\sqrt{2}=4$.',
          'The region consists of a $45^\\circ$ sector of area $\\frac{1}{8}\\pi\\cdot 4^2=2\\pi$ and a right triangle of area $\\frac{1}{2}\\cdot 2\\sqrt{2}\\cdot 2\\sqrt{2}=4$.',
        ),
        S('$\\int_0^{2\\sqrt{2}}\\sqrt{16-x^2}\\,dx=2\\pi+4$'),
      ],
      H(
        T(
          '$y=\\sqrt{16-x^2}$ qanday chiziqning tenglamasi?',
          'Уравнением какой линии является $y=\\sqrt{16-x^2}$?',
          'Which curve has the equation $y=\\sqrt{16-x^2}$?',
        ),
        T(
          'Yuzani sektor va uchburchakka ajrating yoki $x=4\\sin t$ almashtirish qiling.',
          'Разбейте площадь на сектор и треугольник или сделайте замену $x=4\\sin t$.',
          'Split the area into a sector and a triangle, or substitute $x=4\\sin t$.',
        ),
        S('$\\int_0^{\\pi/4}16\\cos^2 t\\,dt=8\\int_0^{\\pi/4}(1+\\cos 2t)dt$'),
      ),
      '(8*(1+cos(2*t))).integrate((t,0,pi/4))',
      '2*pi+4',
    ),
    {
      figure: fig(
        "Radiusi 4 bo'lgan chorak aylana va x = 0 dan x = 2√2 gacha bo'yalgan soha",
        'Четверть окружности радиуса 4 и закрашенная область от x = 0 до x = 2√2',
        'Quarter circle of radius 4 with the region from x = 0 to x = 2√2 shaded',
        [
          {
            t: 'curve',
            p: [[0, 0], ...gr((x) => Math.sqrt(16 - x * x), 0, 2.828), [2.828, 0]],
            shade: true,
          },
          { t: 'axes', x: [-0.7, 5], y: [-0.7, 5] },
          { t: 'arc', c: [0, 0], rx: 4, ry: 4, from: 0, to: 90 },
          sg([2.828, 0], [2.828, 2.828]),
          sg([0, 0], [2.828, 2.828], { dash: true }),
          tx(2.828, 0, '2√2', 's'),
          tx(4, 0, '4', 's'),
          tx(0, 4, '4', 'w'),
          tx(0, 0, '0', 'sw'),
        ],
        230,
      ),
    },
  ),
  past(
    37,
    'att-vectors',
    3,
    mc(
      T(
        '$\\vec{a}(-3; 2; 1)$ va $\\vec{b}(x; y; z)$ vektorlar kollinear, $\\vec{a}\\cdot\\vec{b}=7$. $|\\vec{b}|$ ni toping.',
        'Векторы $\\vec{a}(-3; 2; 1)$ и $\\vec{b}(x; y; z)$ коллинеарны, $\\vec{a}\\cdot\\vec{b}=7$. Найдите $|\\vec{b}|$.',
        'The vectors $\\vec{a}(-3, 2, 1)$ and $\\vec{b}(x, y, z)$ are collinear and $\\vec{a}\\cdot\\vec{b}=7$. Find $|\\vec{b}|$.',
      ),
      '$\\frac{\\sqrt{14}}{2}$',
      ['$\\sqrt{14}$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{7}}{2}$'],
      [
        T(
          'Kollinearlikdan $\\vec{b}=k\\vec{a}=(-3k; 2k; k)$.',
          'Из коллинеарности $\\vec{b}=k\\vec{a}=(-3k; 2k; k)$.',
          'Collinearity gives $\\vec{b}=k\\vec{a}=(-3k, 2k, k)$.',
        ),
        S('$\\vec{a}\\cdot\\vec{b}=9k+4k+k=14k=7,\\quad k=\\frac{1}{2}$'),
        S('$|\\vec{b}|=|k|\\cdot|\\vec{a}|=\\frac{1}{2}\\sqrt{9+4+1}=\\frac{\\sqrt{14}}{2}$'),
      ],
      H(
        T(
          'Kollinear vektorlar uchun $\\vec{b}=k\\vec{a}$.',
          'Для коллинеарных векторов $\\vec{b}=k\\vec{a}$.',
          'For collinear vectors $\\vec{b}=k\\vec{a}$.',
        ),
        T(
          "Skalyar ko'paytmadan $k$ ni toping.",
          'Найдите $k$ из скалярного произведения.',
          'Find $k$ from the dot product.',
        ),
        S('$14k=7,\\quad |\\vec{b}|=|k|\\sqrt{14}$'),
      ),
      // collinear: |a·b| = |a||b|
      '7/sqrt((-3)**2+2**2+1)',
      'sqrt(14)/2',
    ),
  ),
  past(
    38,
    'att-polyhedra',
    3,
    mcf(
      T(
        "Piramidaning asosi — gipotenuzasi $3$, o'tkir burchagi $30^\\circ$ bo'lgan to'g'ri burchakli uchburchak. Hamma yon qirralari asos tekisligi bilan $60^\\circ$ li burchak tashkil qiladi. Piramida hajmini toping.",
        'Основание пирамиды — прямоугольный треугольник с гипотенузой $3$ и острым углом $30^\\circ$. Все боковые рёбра образуют с плоскостью основания угол $60^\\circ$. Найдите объём пирамиды.',
        'The base of a pyramid is a right triangle with hypotenuse $3$ and an acute angle of $30^\\circ$. All lateral edges make $60^\\circ$ with the base plane. Find the volume of the pyramid.',
      ),
      [27, 16],
      [
        [27, 8],
        [9, 8],
        [81, 16],
      ],
      [
        T(
          'Katetlar: $3\\sin 30^\\circ=\\frac{3}{2}$ va $3\\cos 30^\\circ=\\frac{3\\sqrt{3}}{2}$. Asos yuzi: $S=\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{9\\sqrt{3}}{8}$.',
          'Катеты: $3\\sin 30^\\circ=\\frac{3}{2}$ и $3\\cos 30^\\circ=\\frac{3\\sqrt{3}}{2}$. Площадь основания: $S=\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{9\\sqrt{3}}{8}$.',
          'Legs: $3\\sin 30^\\circ=\\frac{3}{2}$ and $3\\cos 30^\\circ=\\frac{3\\sqrt{3}}{2}$. Base area: $S=\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{9\\sqrt{3}}{8}$.',
        ),
        T(
          "Yon qirralar bir xil og'gan, shuning uchun balandlik tashqi chizilgan aylana markaziga, ya'ni gipotenuzaning o'rtasiga tushadi: $R=\\frac{3}{2}$.",
          'Боковые рёбра одинаково наклонены, поэтому высота падает в центр описанной окружности — середину гипотенузы: $R=\\frac{3}{2}$.',
          'The lateral edges are equally inclined, so the height falls at the circumcentre — the midpoint of the hypotenuse: $R=\\frac{3}{2}$.',
        ),
        S('$H=R\\tan 60^\\circ=\\frac{3\\sqrt{3}}{2}$'),
        S('$V=\\frac{1}{3}\\cdot\\frac{9\\sqrt{3}}{8}\\cdot\\frac{3\\sqrt{3}}{2}=\\frac{27}{16}$'),
      ],
      H(
        T(
          'Balandlik asosi qaysi nuqtaga tushadi?',
          'В какую точку основания падает высота?',
          'At which point of the base does the height fall?',
        ),
        T(
          "To'g'ri burchakli uchburchakka tashqi chizilgan aylana markazi gipotenuzaning o'rtasida.",
          'Центр описанной окружности прямоугольного треугольника — середина гипотенузы.',
          'The circumcentre of a right triangle is the midpoint of its hypotenuse.',
        ),
        S('$V=\\frac{1}{3}\\cdot\\frac{9\\sqrt{3}}{8}\\cdot\\frac{3}{2}\\tan 60^\\circ$'),
      ),
      '(3*sin(pi/6)*3*cos(pi/6)/2)*(Rational(3,2)*tan(pi/3))/3',
    ),
    { also: ['2025-spring'] },
  ),
];
