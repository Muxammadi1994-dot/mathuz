/**
 * DTS / Milliy sertifikat additions, grades 7–8: the triangle inequality, equations and inequalities
 * with absolute value (and graphs of y = |f(x)|), the function y = k/x and the hyperbola.
 */
import type { SkillDef } from '../gen/types';
import { frac, fracPlain, poly, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/* ---------- small local helpers ---------- */
/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
/** a·x + b without sign artifacts */
const lin = (a: number, b: number, v = 'x') => poly([a, v], [b, '']);
/** integers lo..hi as a SymPy list literal body */
const ints = (lo: number, hi: number) =>
  Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).join(',');
/** a triple of numbers: "3; 4; 5" in uz/ru, "3, 4, 5" in en */
const triple = (t: number[]) =>
  opt(`$${t.join(';\\ ')}$`, `$${t.join(';\\ ')}$`, `$${t.join(',\\ ')}$`);

/* =====================================================================
 * The triangle inequality (grade 7)
 * ===================================================================== */
const triangleIneq: SkillDef = {
  id: 'g7-triangle-ineq',
  title: T('Uchburchak tengsizligi', 'Неравенство треугольника', 'The triangle inequality'),
  theory: T(
    `Uchburchakning har bir tomoni qolgan ikki tomon yig'indisidan kichik: $a<b+c$, $b<a+c$, $c<a+b$. Bundan har bir tomon qolgan ikki tomon ayirmasining modulidan katta ekani kelib chiqadi: $|b-c|<a<b+c$. Uchala tengsizlikni tekshirish shart emas: eng katta tomon qolgan ikkitasining yig'indisidan kichik bo'lsa, bunday uchburchak mavjud. Masalan, $4,\\ 6,\\ 9$ kesmalardan uchburchak yasash mumkin ($9<4+6$), $3,\\ 5,\\ 8$ kesmalardan esa yo'q: $8=3+5$, uchlar bir to'g'ri chiziqda yotib qoladi. Ixtiyoriy uch nuqta uchun $AC\\le AB+BC$, tenglik faqat $B$ nuqta $AC$ kesmada yotganda bajariladi. Shuning uchun ikki nuqta orasidagi eng qisqa yo'l — kesma, siniq chiziq esa uchlarini tutashtiruvchi kesmadan qisqa bo'lmaydi. Uchburchakda katta tomon qarshisida katta burchak yotadi va aksincha. 1-misol: ikki tomon $5$ va $9$ bo'lsa, uchinchi tomon $9-5<c<9+5$, ya'ni $4<c<14$; butun qiymatlar $5,\\ 6,\\ \\dots,\\ 13$ — jami $9$ ta. 2-misol: teng yonli uchburchakning ikki tomoni $4$ va $9$. Ikkala holatni ko'ramiz: $4,\\ 4,\\ 9$ — mumkin emas ($4+4<9$); $9,\\ 9,\\ 4$ — mumkin, perimetr $22$. 3-misol (mediana): $AB=c$, $AC=b$ va $AM$ — mediana bo'lsin. Medianani o'z uzunligicha davom ettirsak, parallelogramm hosil bo'ladi va uchburchak tengsizligidan $|b-c|<2\\,AM<b+c$. Tipik xatolar: tengsizlikni eng katta bo'lmagan tomon uchun tekshirish; $a=b+c$ holatini ham uchburchak deb hisoblash; teng yonli uchburchakda faqat bitta holatni ko'rish; «nuqtalar» haqidagi masalada (ular bir to'g'ri chiziqda yotishi mumkin) tenglikni chiqarib tashlash.`,
    `Каждая сторона треугольника меньше суммы двух других: $a<b+c$, $b<a+c$, $c<a+b$. Отсюда каждая сторона больше модуля разности двух других: $|b-c|<a<b+c$. Проверять все три неравенства не нужно: если наибольшая сторона меньше суммы двух других, такой треугольник существует. Например, из отрезков $4,\\ 6,\\ 9$ треугольник составить можно ($9<4+6$), а из $3,\\ 5,\\ 8$ — нельзя: $8=3+5$, вершины окажутся на одной прямой. Для любых трёх точек $AC\\le AB+BC$, причём равенство — только когда $B$ лежит на отрезке $AC$. Поэтому кратчайший путь между двумя точками — отрезок, а ломаная не короче отрезка, соединяющего её концы. В треугольнике против большей стороны лежит больший угол, и наоборот. Пример 1: две стороны равны $5$ и $9$, тогда третья $9-5<c<9+5$, т.е. $4<c<14$; целые значения $5,\\ 6,\\ \\dots,\\ 13$ — всего $9$. Пример 2: две стороны равнобедренного треугольника равны $4$ и $9$. Рассматриваем оба случая: $4,\\ 4,\\ 9$ — невозможно ($4+4<9$); $9,\\ 9,\\ 4$ — возможно, периметр $22$. Пример 3 (медиана): $AB=c$, $AC=b$, $AM$ — медиана. Продлив медиану на её длину, получим параллелограмм, и из неравенства треугольника $|b-c|<2\\,AM<b+c$. Типичные ошибки: проверять неравенство не для наибольшей стороны; считать треугольником случай $a=b+c$; в равнобедренном треугольнике рассматривать только один случай; в задаче про «точки» (они могут лежать на одной прямой) отбрасывать равенство.`,
    `Each side of a triangle is shorter than the sum of the other two: $a<b+c$, $b<a+c$, $c<a+b$. Hence each side is longer than the absolute difference of the other two: $|b-c|<a<b+c$. You do not need all three checks: if the longest side is shorter than the sum of the other two, the triangle exists. For example, segments $4,\\ 6,\\ 9$ form a triangle ($9<4+6$), but $3,\\ 5,\\ 8$ do not: $8=3+5$, and the vertices would lie on one line. For any three points $AC\\le AB+BC$, with equality only when $B$ lies on segment $AC$. That is why the shortest path between two points is the segment, and a broken line is never shorter than the segment joining its ends. In a triangle the larger side lies opposite the larger angle, and conversely. Example 1: two sides are $5$ and $9$, so the third satisfies $9-5<c<9+5$, i.e. $4<c<14$; the integer values $5,\\ 6,\\ \\dots,\\ 13$ — nine of them. Example 2: two sides of an isosceles triangle are $4$ and $9$. Check both cases: $4,\\ 4,\\ 9$ is impossible ($4+4<9$); $9,\\ 9,\\ 4$ works, perimeter $22$. Example 3 (median): $AB=c$, $AC=b$ and $AM$ is a median. Extending the median by its own length gives a parallelogram, and the triangle inequality yields $|b-c|<2\\,AM<b+c$. Typical mistakes: checking a side that is not the longest; accepting the case $a=b+c$ as a triangle; looking at only one case of an isosceles triangle; dropping equality in a problem about "points" (they may be collinear).`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(2, 12);
        const b = a + r.int(1, 12);
        const cnt = 2 * a - 1;
        return num(
          T(
            `Uchburchakning ikki tomoni $${a}$ va $${b}$ ga teng. Uchinchi tomoni butun son bo'lsa, u nechta turli qiymat qabul qilishi mumkin?`,
            `Две стороны треугольника равны $${a}$ и $${b}$. Сколько различных целых значений может принимать третья сторона?`,
            `Two sides of a triangle are $${a}$ and $${b}$. How many different integer values can the third side take?`,
          ),
          cnt,
          [
            T(
              `Uchburchak tengsizligi: $${b}-${a}<c<${b}+${a}$, ya'ni $${b - a}<c<${a + b}$.`,
              `Неравенство треугольника: $${b}-${a}<c<${b}+${a}$, т.е. $${b - a}<c<${a + b}$.`,
              `Triangle inequality: $${b}-${a}<c<${b}+${a}$, i.e. $${b - a}<c<${a + b}$.`,
            ),
            T(
              `Butun qiymatlar: $${b - a + 1},\\ \\dots,\\ ${a + b - 1}$ (chetki sonlar kirmaydi).`,
              `Целые значения: $${b - a + 1},\\ \\dots,\\ ${a + b - 1}$ (концы не входят).`,
              `Integer values: $${b - a + 1},\\ \\dots,\\ ${a + b - 1}$ (the ends are excluded).`,
            ),
            T(
              `Soni: $${a + b - 1}-${b - a + 1}+1=${cnt}$.`,
              `Их количество: $${a + b - 1}-${b - a + 1}+1=${cnt}$.`,
              `Count: $${a + b - 1}-${b - a + 1}+1=${cnt}$.`,
            ),
          ],
          [
            T(
              `Uchinchi tomon $${b}$ va $${a}$ ning ayirmasidan katta va yig'indisidan kichik: $${b}-${a}<c<${b}+${a}$.`,
              `Третья сторона больше разности и меньше суммы $${b}$ и $${a}$: $${b}-${a}<c<${b}+${a}$.`,
              `The third side is greater than the difference and less than the sum of $${b}$ and $${a}$: $${b}-${a}<c<${b}+${a}$.`,
            ),
            T(
              `Tengsizliklar qat'iy — chegaralar $${b}-${a}$ va $${b}+${a}$ ning o'zi kirmaydi.`,
              `Неравенства строгие — сами границы $${b}-${a}$ и $${b}+${a}$ не входят.`,
              `The inequalities are strict — the bounds $${b}-${a}$ and $${b}+${a}$ themselves are excluded.`,
            ),
            T(
              `$c=${b - a + 1},\\ \\dots,\\ ${a + b - 1}$; $m$ dan $n$ gacha butun sonlar soni $n-m+1$.`,
              `$c=${b - a + 1},\\ \\dots,\\ ${a + b - 1}$; количество целых чисел от $m$ до $n$ равно $n-m+1$.`,
              `$c=${b - a + 1},\\ \\dots,\\ ${a + b - 1}$; there are $n-m+1$ integers from $m$ to $n$.`,
            ),
          ],
          `[(Abs(${a}-${b})<c<${a}+${b}) for c in [${ints(1, a + b + 3)}]].count(True)`,
        );
      }
      if (kind === 1) {
        const a = r.int(2, 7);
        const b = a + r.int(1, 6);
        const c = r.int(b + 1, a + b - 1);
        const good = [a, b, c];
        const bad = [
          [a, b, a + b],
          [a, b + 1, a + b + r.int(2, 4)],
          [Math.max(1, a - 1), c, Math.max(1, a - 1) + c],
          [a + 1, b, a + b + 1 + r.int(1, 3)],
          [2, b, b + 3],
        ];
        return mc(
          T(
            'Qaysi uchta kesmadan uchburchak yasash mumkin?',
            'Из каких трёх отрезков можно составить треугольник?',
            'Which three segments can form a triangle?',
          ),
          triple(good),
          bad.map(triple),
          [
            T(
              "Har bir uchlikda eng katta kesmani qolgan ikkitasining yig'indisi bilan solishtiramiz.",
              'В каждой тройке сравниваем наибольший отрезок с суммой двух других.',
              'In each triple compare the longest segment with the sum of the other two.',
            ),
            T(
              `$${c}<${a}+${b}=${a + b}$ — uchburchak mavjud.`,
              `$${c}<${a}+${b}=${a + b}$ — треугольник существует.`,
              `$${c}<${a}+${b}=${a + b}$ — the triangle exists.`,
            ),
            T(
              `Masalan, $${a}+${b}=${a + b}$ bo'lgani uchun $${a};\\ ${b};\\ ${a + b}$ dan uchburchak chiqmaydi (tenglik — uchlar bir to'g'ri chiziqda).`,
              `Например, $${a};\\ ${b};\\ ${a + b}$ не подходит: $${a}+${b}=${a + b}$ (равенство — вершины на одной прямой).`,
              `For example, $${a},\\ ${b},\\ ${a + b}$ fails: $${a}+${b}=${a + b}$ (equality — the vertices are collinear).`,
            ),
          ],
          [
            T(
              `Har bir uchlikda faqat eng katta kesmani tekshirish kifoya: masalan, $${a};\\ ${b + 1};\\ ${bad[1]![2]}$ da $${bad[1]![2]}$ ni $${a}+${b + 1}$ bilan solishtiring.`,
              `В каждой тройке достаточно проверить наибольший отрезок: например, в $${a};\\ ${b + 1};\\ ${bad[1]![2]}$ сравните $${bad[1]![2]}$ с $${a}+${b + 1}$.`,
              `In each triple it is enough to check the longest segment: e.g. in $${a},\\ ${b + 1},\\ ${bad[1]![2]}$ compare $${bad[1]![2]}$ with $${a}+${b + 1}$.`,
            ),
            T(
              `Eng katta tomon qolgan ikkitasining yig'indisidan qat'iy kichik bo'lishi kerak: $${a};\\ ${b};\\ ${a + b}$ da tenglik $${a}+${b}=${a + b}$ — uchburchak yo'q.`,
              `Наибольшая сторона должна быть строго меньше суммы двух других: в $${a};\\ ${b};\\ ${a + b}$ равенство $${a}+${b}=${a + b}$ — треугольника нет.`,
              `The longest side must be strictly less than the sum of the other two: in $${a},\\ ${b},\\ ${a + b}$ we have $${a}+${b}=${a + b}$ — no triangle.`,
            ),
            T(
              `Qolgan uchliklarni ham shunday tekshiring, masalan: $${c}<${a}+${b}$ bajariladimi?`,
              `Остальные тройки проверьте так же, например: верно ли $${c}<${a}+${b}$?`,
              `Check the remaining triples the same way, e.g. is $${c}<${a}+${b}$?`,
            ),
          ],
          `[t[2] for t in [${[good, ...bad].map((t) => `[${t.join(',')}]`).join(',')}] if t[0]+t[1]>t[2]][0]`,
          String(c),
        );
      }
      const p = r.int(2, 9);
      const q = 2 * p + r.int(0, 6);
      const P = 2 * q + p;
      return num(
        T(
          `Teng yonli uchburchakning ikki tomoni $${p}$ va $${q}$ ga teng. Uning perimetrini toping.`,
          `Две стороны равнобедренного треугольника равны $${p}$ и $${q}$. Найдите его периметр.`,
          `Two sides of an isosceles triangle are $${p}$ and $${q}$. Find its perimeter.`,
        ),
        P,
        [
          T(
            `1-holat: yon tomonlar $${p}$. $${p}+${p}=${2 * p}\\le${q}$ — uchburchak tengsizligi bajarilmaydi.`,
            `Случай 1: боковые стороны по $${p}$. $${p}+${p}=${2 * p}\\le${q}$ — неравенство треугольника нарушено.`,
            `Case 1: legs equal to $${p}$. $${p}+${p}=${2 * p}\\le${q}$ — the triangle inequality fails.`,
          ),
          T(
            `2-holat: yon tomonlar $${q}$, asos $${p}$: $${p}<${q}+${q}$ — uchburchak bor.`,
            `Случай 2: боковые стороны по $${q}$, основание $${p}$: $${p}<${q}+${q}$ — треугольник существует.`,
            `Case 2: legs equal to $${q}$, base $${p}$: $${p}<${q}+${q}$ — the triangle exists.`,
          ),
          S(`$P=${q}+${q}+${p}=${P}$`),
        ],
        [
          T(
            `Qaysi tomon yon tomon ekanini bilmaymiz: yon tomonlar $${p}$ yoki $${q}$ — ikkala holatni ko'ring.`,
            `Неизвестно, какая сторона боковая: боковые стороны по $${p}$ или по $${q}$ — рассмотрите оба случая.`,
            `We do not know which side is a leg: the legs are $${p}$ or $${q}$ — consider both cases.`,
          ),
          T(
            `Uchburchak tengsizligi: $${p}+${p}$ ni $${q}$ bilan, $${q}+${q}$ ni $${p}$ bilan solishtiring.`,
            `Неравенство треугольника: сравните $${p}+${p}$ с $${q}$ и $${q}+${q}$ с $${p}$.`,
            `Triangle inequality: compare $${p}+${p}$ with $${q}$ and $${q}+${q}$ with $${p}$.`,
          ),
          T(
            `$${2 * p}\\le${q}$ — bu holat chiqmaydi; tomonlar $${q}$, $${q}$, $${p}$.`,
            `$${2 * p}\\le${q}$ — этот случай отпадает; стороны $${q}$, $${q}$, $${p}$.`,
            `$${2 * p}\\le${q}$ — that case fails; the sides are $${q}$, $${q}$, $${p}$.`,
          ),
        ],
        `Max(*[2*l+bb for l,bb in [[${p},${q}],[${q},${p}]] if 2*l>bb])`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(3, 15);
        let b = r.int(3, 15);
        if (b === a) b = a + r.int(1, 5);
        const big = r.int(0, 1) === 1;
        const c = big ? a + b - 1 : Math.abs(a - b) + 1;
        const P = a + b + c;
        const w = big
          ? T('eng katta', 'наибольший', 'the largest')
          : T('eng kichik', 'наименьший', 'the smallest');
        return num(
          T(
            `Uchburchakning ikki tomoni $${a}$ va $${b}$, uchinchi tomoni butun son. Uchburchakning ${w.uz} mumkin bo'lgan perimetrini toping.`,
            `Две стороны треугольника равны $${a}$ и $${b}$, третья сторона — целое число. Найдите ${w.ru} возможный периметр треугольника.`,
            `Two sides of a triangle are $${a}$ and $${b}$, and the third side is an integer. Find ${w.en} possible perimeter.`,
          ),
          P,
          [
            T(
              `$|${a}-${b}|<c<${a}+${b}$, ya'ni $${Math.abs(a - b)}<c<${a + b}$.`,
              `$|${a}-${b}|<c<${a}+${b}$, т.е. $${Math.abs(a - b)}<c<${a + b}$.`,
              `$|${a}-${b}|<c<${a}+${b}$, i.e. $${Math.abs(a - b)}<c<${a + b}$.`,
            ),
            T(
              `Tengsizlik qat'iy, demak butun $c$ ning ${w.uz} qiymati $${c}$.`,
              `Неравенство строгое, поэтому ${big ? 'наибольшее' : 'наименьшее'} целое $c$ равно $${c}$.`,
              `The inequality is strict, so ${big ? 'the largest' : 'the smallest'} integer $c$ is $${c}$.`,
            ),
            S(`$P=${a}+${b}+${c}=${P}$`),
          ],
          [
            T(
              `Avval uchinchi tomon oralig'ini toping: $|${a}-${b}|<c<${a}+${b}$.`,
              `Сначала найдите пределы третьей стороны: $|${a}-${b}|<c<${a}+${b}$.`,
              `First find the range of the third side: $|${a}-${b}|<c<${a}+${b}$.`,
            ),
            T(
              `Chegaraviy qiymatlar uchburchak bermaydi: ${big ? `$c$ — $${a}+${b}$ dan kichik eng katta butun son` : `$c$ — $|${a}-${b}|$ dan katta eng kichik butun son`}.`,
              `Граничные значения треугольника не дают: ${big ? `$c$ — наибольшее целое, меньшее $${a}+${b}$` : `$c$ — наименьшее целое, большее $|${a}-${b}|$`}.`,
              `The boundary values give no triangle: ${big ? `$c$ is the largest integer below $${a}+${b}$` : `$c$ is the smallest integer above $|${a}-${b}|$`}.`,
            ),
            S(`$c=${c}$, $P=${a}+${b}+c$`),
          ],
          `${big ? 'Max' : 'Min'}(*[${a}+${b}+c for c in [${ints(1, a + b + 2)}] if Abs(${a}-${b})<c<${a}+${b}])`,
        );
      }
      if (kind === 1) {
        const a = r.int(2, 20);
        let b = r.int(2, 20);
        if (b === a) b = a + r.int(1, 6);
        const big = r.int(0, 1) === 1;
        const ans = big ? a + b : Math.abs(a - b);
        const w = big
          ? T('eng katta', 'наибольшее', 'the largest')
          : T('eng kichik', 'наименьшее', 'the smallest');
        return num(
          T(
            `$A$, $B$, $C$ nuqtalar uchun $AB=${a}$, $BC=${b}$ (nuqtalar bir to'g'ri chiziqda yotishi ham mumkin). $AC$ ning ${w.uz} mumkin bo'lgan qiymatini toping.`,
            `Для точек $A$, $B$, $C$ известно $AB=${a}$, $BC=${b}$ (точки могут лежать и на одной прямой). Найдите ${w.ru} возможное значение $AC$.`,
            `Points $A$, $B$, $C$ satisfy $AB=${a}$, $BC=${b}$ (the points may also be collinear). Find ${w.en} possible value of $AC$.`,
          ),
          ans,
          [
            T(
              `Ixtiyoriy uch nuqta uchun $|AB-BC|\\le AC\\le AB+BC$.`,
              `Для любых трёх точек $|AB-BC|\\le AC\\le AB+BC$.`,
              `For any three points $|AB-BC|\\le AC\\le AB+BC$.`,
            ),
            T(
              `Bu yerda tenglik mumkin: nuqtalar bir to'g'ri chiziqda yotadi (${big ? '$B$ nuqta $A$ va $C$ orasida' : '$A$ nuqta $B$ va $C$ orasida yoki $C$ nuqta $A$ va $B$ orasida'}).`,
              `Здесь равенство возможно: точки лежат на одной прямой (${big ? '$B$ между $A$ и $C$' : 'одна из точек $A$, $C$ лежит между двумя другими'}).`,
              `Here equality is allowed: the points are collinear (${big ? '$B$ between $A$ and $C$' : 'one of $A$, $C$ lies between the other two points'}).`,
            ),
            S(`$AC=${big ? `${a}+${b}` : `|${a}-${b}|`}=${ans}$`),
          ],
          [
            T(
              `Bu uchburchak emas, nuqtalar haqidagi masala: $AB=${a}$, $BC=${b}$ — tenglik ham mumkin.`,
              `Это задача о точках, а не о треугольнике: $AB=${a}$, $BC=${b}$ — равенство тоже возможно.`,
              `This is about points, not a triangle: $AB=${a}$, $BC=${b}$ — equality is allowed.`,
            ),
            T(
              `Noqat'iy uchburchak tengsizligi: $|${a}-${b}|\\le AC\\le ${a}+${b}$.`,
              `Нестрогое неравенство треугольника: $|${a}-${b}|\\le AC\\le ${a}+${b}$.`,
              `The non-strict triangle inequality: $|${a}-${b}|\\le AC\\le ${a}+${b}$.`,
            ),
            T(
              `Chegaraviy holatda nuqtalar bir to'g'ri chiziqda: ${big ? '$B$ nuqta $A$ va $C$ orasida' : '$A$ yoki $C$ qolgan ikkitasi orasida'}.`,
              `В граничном случае точки на одной прямой: ${big ? '$B$ между $A$ и $C$' : '$A$ или $C$ между двумя другими'}.`,
              `In the boundary case the points are collinear: ${big ? '$B$ between $A$ and $C$' : '$A$ or $C$ between the other two'}.`,
            ),
          ],
          `${big ? 'Max' : 'Min'}(*[c for c in [${ints(0, a + b + 2)}] if Abs(${a}-${b})<=c<=${a}+${b}])`,
        );
      }
      const d = r.int(1, 6);
      const c = d + r.int(2, 14);
      const xmin = Math.floor((c - d) / 2) + 1;
      const side2 = poly([1, 'x'], [d, '']);
      return num(
        T(
          `Uchburchakning tomonlari $x$, $${side2}$ va $${c}$ ga teng. $x$ ning eng kichik butun qiymatini toping.`,
          `Стороны треугольника равны $x$, $${side2}$ и $${c}$. Найдите наименьшее целое значение $x$.`,
          `The sides of a triangle are $x$, $${side2}$ and $${c}$. Find the smallest integer value of $x$.`,
        ),
        xmin,
        [
          T(
            `$x+(${side2})>${c}$ $\\Rightarrow$ $2x>${c - d}$ $\\Rightarrow$ $x>${frac(c - d, 2)}$.`,
            `$x+(${side2})>${c}$ $\\Rightarrow$ $2x>${c - d}$ $\\Rightarrow$ $x>${frac(c - d, 2)}$.`,
            `$x+(${side2})>${c}$ $\\Rightarrow$ $2x>${c - d}$ $\\Rightarrow$ $x>${frac(c - d, 2)}$.`,
          ),
          T(
            `Qolgan ikkitasi: $x+${c}>${side2}$ ($${c}>${d}$ — doim to'g'ri) va $${c}+${side2}>x$ — doim to'g'ri.`,
            `Остальные два: $x+${c}>${side2}$ ($${c}>${d}$ — верно всегда) и $${c}+${side2}>x$ — верно всегда.`,
            `The other two: $x+${c}>${side2}$ ($${c}>${d}$ — always true) and $${c}+${side2}>x$ — always true.`,
          ),
          T(
            `$x>${frac(c - d, 2)}$ shartni qanoatlantiruvchi eng kichik butun son: $${xmin}$.`,
            `Наименьшее целое, удовлетворяющее $x>${frac(c - d, 2)}$: $${xmin}$.`,
            `The smallest integer with $x>${frac(c - d, 2)}$ is $${xmin}$.`,
          ),
        ],
        [
          T(
            `Uchala tengsizlikni $x$ orqali yozing: $x+(${side2})>${c}$, $x+${c}>${side2}$, $${c}+${side2}>x$.`,
            `Запишите все три неравенства через $x$: $x+(${side2})>${c}$, $x+${c}>${side2}$, $${c}+${side2}>x$.`,
            `Write all three inequalities in terms of $x$: $x+(${side2})>${c}$, $x+${c}>${side2}$, $${c}+${side2}>x$.`,
          ),
          T(
            `Oxirgi ikkitasi doim bajariladi; $x$ ni faqat birinchisi chegaralaydi: $2x>${c}-${d}$.`,
            `Последние два верны всегда; $x$ ограничивает только первое: $2x>${c}-${d}$.`,
            `The last two always hold; only the first restricts $x$: $2x>${c}-${d}$.`,
          ),
          T(
            `$x>${frac(c - d, 2)}$ — tengsizlik qat'iy, chegaraning o'zi yechim emas.`,
            `$x>${frac(c - d, 2)}$ — неравенство строгое, сама граница решением не является.`,
            `$x>${frac(c - d, 2)}$ — the inequality is strict, the boundary itself is not a solution.`,
          ),
        ],
        `Min(*[v for v in [${ints(1, c + 2)}] if v+(v+${d})>${c} and v+${c}>v+${d} and ${c}+v+${d}>v])`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const P = r.int(9, 40);
        let cnt = 0;
        let lo = 0;
        let hi = 0;
        for (let l = 1; l < P; l++)
          if (2 * l > P - 2 * l && P - 2 * l > 0) {
            if (!cnt) lo = l;
            hi = l;
            cnt++;
          }
        return num(
          T(
            `Perimetri $${P}$ ga teng, tomonlari butun sonlar bo'lgan nechta turli teng yonli uchburchak mavjud?`,
            `Сколько существует различных равнобедренных треугольников с целыми сторонами и периметром $${P}$?`,
            `How many different isosceles triangles with integer sides have perimeter $${P}$?`,
          ),
          cnt,
          [
            T(
              `Yon tomon $l$, asos $${P}-2l$. Shartlar: asos musbat: $${P}-2l>0$, ya'ni $l<${frac(P, 2)}$; uchburchak tengsizligi: $2l>${P}-2l$, ya'ni $l>${frac(P, 4)}$.`,
              `Боковая сторона $l$, основание $${P}-2l$. Условия: основание положительно: $${P}-2l>0$, т.е. $l<${frac(P, 2)}$; неравенство треугольника: $2l>${P}-2l$, т.е. $l>${frac(P, 4)}$.`,
              `Leg $l$, base $${P}-2l$. Conditions: positive base: $${P}-2l>0$, i.e. $l<${frac(P, 2)}$; triangle inequality: $2l>${P}-2l$, i.e. $l>${frac(P, 4)}$.`,
            ),
            T(
              `Butun $l$: $${lo},\\ \\dots,\\ ${hi}$.`,
              `Целые $l$: $${lo},\\ \\dots,\\ ${hi}$.`,
              `Integer $l$: $${lo},\\ \\dots,\\ ${hi}$.`,
            ),
            T(
              `Jami: $${hi}-${lo}+1=${cnt}$ ta uchburchak.`,
              `Всего: $${hi}-${lo}+1=${cnt}$ треугольников.`,
              `In total: $${hi}-${lo}+1=${cnt}$ triangles.`,
            ),
          ],
          [
            T(
              `Yon tomonni $l$ deb belgilang: asos $${P}-2l$.`,
              `Обозначьте боковую сторону $l$: основание $${P}-2l$.`,
              `Call the leg $l$: the base is $${P}-2l$.`,
            ),
            T(
              `Ikkita shart: asos musbat, $${P}-2l>0$, va yon tomonlar yig'indisi asosdan katta, $2l>${P}-2l$.`,
              `Два условия: основание положительно, $${P}-2l>0$, и сумма боковых сторон больше основания, $2l>${P}-2l$.`,
              `Two conditions: a positive base, $${P}-2l>0$, and the legs together exceed the base, $2l>${P}-2l$.`,
            ),
            S(`$${frac(P, 4)}<l<${frac(P, 2)}$`),
          ],
          `[(2*l > ${P}-2*l > 0) for l in [${ints(1, P)}]].count(True)`,
        );
      }
      if (kind === 1) {
        // sides 2x + q1, x + q2, c
        for (;;) {
          const q1 = r.int(-5, 5);
          const q2 = r.int(-5, 5);
          const c = r.int(6, 20);
          const ok = (x: number) => {
            const A = 2 * x + q1;
            const B = x + q2;
            return A > 0 && B > 0 && A + B > c && A + c > B && B + c > A;
          };
          const sol: number[] = [];
          for (let x = -30; x <= 60; x++) if (ok(x)) sol.push(x);
          if (sol.length < 2 || sol.length > 15) continue;
          const lo = sol[0]!;
          const hi = sol[sol.length - 1]!;
          const A = lin(2, q1);
          const B = lin(1, q2);
          return num(
            T(
              `Uchburchakning tomonlari $${A}$, $${B}$ va $${c}$ ga teng. $x$ nechta butun qiymat qabul qilishi mumkin?`,
              `Стороны треугольника равны $${A}$, $${B}$ и $${c}$. Сколько целых значений может принимать $x$?`,
              `The sides of a triangle are $${A}$, $${B}$ and $${c}$. How many integer values can $x$ take?`,
            ),
            sol.length,
            [
              T(
                `Tengsizliklar: $(${A})+(${B})>${c}$, $(${A})-(${B})<${c}$, $(${B})-(${A})<${c}$, tomonlar musbat.`,
                `Неравенства: $(${A})+(${B})>${c}$, $(${A})-(${B})<${c}$, $(${B})-(${A})<${c}$, стороны положительны.`,
                `Inequalities: $(${A})+(${B})>${c}$, $(${A})-(${B})<${c}$, $(${B})-(${A})<${c}$, positive sides.`,
              ),
              T(
                `Soddalashtiramiz: $${lin(3, q1 + q2)}>${c}$ va $|${lin(1, q1 - q2)}|<${c}$.`,
                `Упрощаем: $${lin(3, q1 + q2)}>${c}$ и $|${lin(1, q1 - q2)}|<${c}$.`,
                `Simplify: $${lin(3, q1 + q2)}>${c}$ and $|${lin(1, q1 - q2)}|<${c}$.`,
              ),
              T(
                `Barcha shartlarni qanoatlantiruvchi butun sonlar: $${lo}\\le x\\le ${hi}$, jami $${sol.length}$ ta.`,
                `Целые числа, удовлетворяющие всем условиям: $${lo}\\le x\\le ${hi}$, всего $${sol.length}$.`,
                `The integers satisfying all conditions: $${lo}\\le x\\le ${hi}$, ${sol.length} in total.`,
              ),
            ],
            [
              T(
                `Uchburchak tengsizliklari: $(${A})+(${B})>${c}$ va $|(${A})-(${B})|<${c}$; tomonlar musbat: $${A}>0$, $${B}>0$.`,
                `Неравенства треугольника: $(${A})+(${B})>${c}$ и $|(${A})-(${B})|<${c}$; стороны положительны: $${A}>0$, $${B}>0$.`,
                `Triangle inequalities: $(${A})+(${B})>${c}$ and $|(${A})-(${B})|<${c}$; positive sides: $${A}>0$, $${B}>0$.`,
              ),
              T(
                `Soddalashtiring: $${lin(3, q1 + q2)}>${c}$ va $|${lin(1, q1 - q2)}|<${c}$ — modul $x$ ni ikki tomondan chegaralaydi.`,
                `Упростите: $${lin(3, q1 + q2)}>${c}$ и $|${lin(1, q1 - q2)}|<${c}$ — модуль ограничивает $x$ с двух сторон.`,
                `Simplify: $${lin(3, q1 + q2)}>${c}$ and $|${lin(1, q1 - q2)}|<${c}$ — the modulus bounds $x$ on both sides.`,
              ),
              S(`$x>${frac(c - q1 - q2, 3)}$, $${-c - q1 + q2}<x<${c - q1 + q2}$`),
            ],
            `[(2*v${sN(q1)}>0 and v${sN(q2)}>0 and 3*v${sN(q1 + q2)}>${c} and Abs(v${sN(q1 - q2)})<${c}) for v in [${ints(lo - 3, hi + 3)}]].count(True)`,
          );
        }
      }
      const a = r.int(3, 14);
      const b = a + 2 * r.int(1, 6);
      const cnt = a - 1;
      return num(
        T(
          `$ABC$ uchburchakda $AB=${a}$, $AC=${b}$, $AM$ — mediana. Agar $AM$ butun son bo'lsa, u nechta turli qiymat qabul qilishi mumkin?`,
          `В треугольнике $ABC$ $AB=${a}$, $AC=${b}$, $AM$ — медиана. Сколько различных целых значений может принимать $AM$?`,
          `In triangle $ABC$, $AB=${a}$, $AC=${b}$ and $AM$ is a median. How many different integer values can $AM$ take?`,
        ),
        cnt,
        [
          T(
            `$AM$ ni $M$ nuqtadan o'z uzunligicha davom ettirib, $D$ nuqtani olamiz: $ABDC$ — parallelogramm, $CD=AB=${a}$, $AD=2\\,AM$.`,
            `Продлим $AM$ за точку $M$ на её длину до точки $D$: $ABDC$ — параллелограмм, $CD=AB=${a}$, $AD=2\\,AM$.`,
            `Extend $AM$ beyond $M$ by its own length to $D$: $ABDC$ is a parallelogram, $CD=AB=${a}$, $AD=2\\,AM$.`,
          ),
          T(
            `$\\triangle ACD$ da: $${b}-${a}<2\\,AM<${b}+${a}$, ya'ni $${(b - a) / 2}<AM<${(a + b) / 2}$.`,
            `В $\\triangle ACD$: $${b}-${a}<2\\,AM<${b}+${a}$, т.е. $${(b - a) / 2}<AM<${(a + b) / 2}$.`,
            `In $\\triangle ACD$: $${b}-${a}<2\\,AM<${b}+${a}$, i.e. $${(b - a) / 2}<AM<${(a + b) / 2}$.`,
          ),
          T(
            `Butun qiymatlar: $${(b - a) / 2 + 1},\\ \\dots,\\ ${(a + b) / 2 - 1}$ — jami $${cnt}$ ta.`,
            `Целые значения: $${(b - a) / 2 + 1},\\ \\dots,\\ ${(a + b) / 2 - 1}$ — всего $${cnt}$.`,
            `Integer values: $${(b - a) / 2 + 1},\\ \\dots,\\ ${(a + b) / 2 - 1}$ — ${cnt} in total.`,
          ),
        ],
        [
          T(
            `Medianani o'z uzunligicha $D$ gacha davom ettiring: $ABDC$ — parallelogramm, $CD=AB=${a}$.`,
            `Продлите медиану на её длину до точки $D$: $ABDC$ — параллелограмм, $CD=AB=${a}$.`,
            `Extend the median by its own length to $D$: $ABDC$ is a parallelogram, $CD=AB=${a}$.`,
          ),
          T(
            `$ACD$ uchburchakda $AC=${b}$, $CD=${a}$, $AD=2\\,AM$: $${b}-${a}<2\\,AM<${b}+${a}$.`,
            `В треугольнике $ACD$: $AC=${b}$, $CD=${a}$, $AD=2\\,AM$, поэтому $${b}-${a}<2\\,AM<${b}+${a}$.`,
            `In triangle $ACD$: $AC=${b}$, $CD=${a}$, $AD=2\\,AM$, so $${b}-${a}<2\\,AM<${b}+${a}$.`,
          ),
          T(
            `Ikkiga bo'ling: $${(b - a) / 2}<AM<${(a + b) / 2}$.`,
            `Разделите на два: $${(b - a) / 2}<AM<${(a + b) / 2}$.`,
            `Divide by two: $${(b - a) / 2}<AM<${(a + b) / 2}$.`,
          ),
        ],
        `[(Abs(${b}-${a}) < 2*v < ${a}+${b}) for v in [${ints(1, a + b)}]].count(True)`,
      );
    },
  },
};

/* =====================================================================
 * Equations and inequalities with absolute value; graphs of y = |f(x)| (grade 8)
 * ===================================================================== */
const modulus: SkillDef = {
  id: 'g8-modulus',
  title: T(
    'Modul qatnashgan tenglama va tengsizliklar',
    'Уравнения и неравенства с модулем',
    'Equations and inequalities with absolute value',
  ),
  theory: T(
    `Sonning moduli: $|x|=x$, agar $x\\ge0$ bo'lsa, va $|x|=-x$, agar $x<0$ bo'lsa. Geometrik ma'nosi — son o'qida $x$ nuqtadan $0$ gacha masofa; $|x-a|$ esa $x$ va $a$ nuqtalar orasidagi masofa. Shuning uchun $|x-3|=5$ tenglama «$3$ dan $5$ birlik uzoqlikdagi nuqtalar»ni so'raydi: $x=8$ yoki $x=-2$. Asosiy turlar. 1) $|f(x)|=c$: $c<0$ bo'lsa yechim yo'q, $c=0$ bo'lsa $f(x)=0$, $c>0$ bo'lsa $f(x)=c$ yoki $f(x)=-c$. 2) $|f(x)|=|g(x)|$ $\\iff$ $f(x)=g(x)$ yoki $f(x)=-g(x)$. 3) $|f(x)|=g(x)$: avval $g(x)\\ge0$ shart, so'ng $f(x)=\\pm g(x)$; topilgan ildizlarni shu shart bilan tekshiring. 4) $|f(x)|<c$ $\\iff$ $-c<f(x)<c$ (masofa $c$ dan kichik — oraliq); $|f(x)|>c$ $\\iff$ $f(x)<-c$ yoki $f(x)>c$ (ikki nur). Misol: $|2x-1|\\le5$ $\\iff$ $-5\\le2x-1\\le5$ $\\iff$ $-2\\le x\\le3$. 5) Bir nechta modul bo'lsa, intervallar usuli: har bir modul ichidagi ifodaning nollari son o'qini oraliqlarga bo'ladi, har bir oraliqda modullar ishorasi bilan ochiladi. Masalan, $|x-1|+|x-5|$ — $x$ nuqtadan $1$ va $5$ gacha masofalar yig'indisi; u $[1;5]$ da $4$ ga teng va eng kichik qiymati $4$. Grafiklar: $y=|x|$ — uchi $(0;0)$ da bo'lgan «burchak»; $y=|x-a|+b$ uning $(a;b)$ ga surilgani. $y=|f(x)|$ grafigini yasash uchun $y=f(x)$ grafigining $Ox$ o'qidan pastdagi qismlari o'qqa nisbatan simmetrik ravishda yuqoriga aks ettiriladi. Masalan, $y=|x^2-4x|$ grafigi va $y=m$ to'g'ri chiziq: $0<m<4$ da $4$ ta, $m=4$ da $3$ ta, $m>4$ da $2$ ta umumiy nuqta. Tipik xatolar: $|x|=-3$ ga ildiz topish; $|f|=g$ da $g\\ge0$ tekshiruvini unutish; $|x|>c$ ni $-c<x<c$ deb yozish; $|a+b|=|a|+|b|$ deb hisoblash.`,
    `Модуль числа: $|x|=x$ при $x\\ge0$ и $|x|=-x$ при $x<0$. Геометрический смысл — расстояние на числовой прямой от точки $x$ до $0$; $|x-a|$ — расстояние между точками $x$ и $a$. Поэтому уравнение $|x-3|=5$ спрашивает о точках, удалённых от $3$ на $5$: $x=8$ или $x=-2$. Основные типы. 1) $|f(x)|=c$: при $c<0$ решений нет, при $c=0$ $f(x)=0$, при $c>0$ $f(x)=c$ или $f(x)=-c$. 2) $|f(x)|=|g(x)|$ $\\iff$ $f(x)=g(x)$ или $f(x)=-g(x)$. 3) $|f(x)|=g(x)$: сначала условие $g(x)\\ge0$, затем $f(x)=\\pm g(x)$; найденные корни проверяют этим условием. 4) $|f(x)|<c$ $\\iff$ $-c<f(x)<c$ (расстояние меньше $c$ — промежуток); $|f(x)|>c$ $\\iff$ $f(x)<-c$ или $f(x)>c$ (два луча). Пример: $|2x-1|\\le5$ $\\iff$ $-5\\le2x-1\\le5$ $\\iff$ $-2\\le x\\le3$. 5) Если модулей несколько — метод интервалов: нули подмодульных выражений делят прямую на промежутки, на каждом модули раскрываются со своим знаком. Например, $|x-1|+|x-5|$ — сумма расстояний от $x$ до $1$ и до $5$; на $[1;5]$ она равна $4$, и это её наименьшее значение. Графики: $y=|x|$ — «уголок» с вершиной $(0;0)$; $y=|x-a|+b$ — его сдвиг в точку $(a;b)$. Чтобы построить $y=|f(x)|$, части графика $y=f(x)$, лежащие ниже оси $Ox$, симметрично отражают вверх. Например, график $y=|x^2-4x|$ и прямая $y=m$: при $0<m<4$ — $4$ общие точки, при $m=4$ — $3$, при $m>4$ — $2$. Типичные ошибки: искать корни у $|x|=-3$; забыть проверку $g\\ge0$ в $|f|=g$; записать $|x|>c$ как $-c<x<c$; считать, что $|a+b|=|a|+|b|$.`,
    `Absolute value: $|x|=x$ for $x\\ge0$ and $|x|=-x$ for $x<0$. Geometrically it is the distance on the number line from $x$ to $0$, and $|x-a|$ is the distance between the points $x$ and $a$. So $|x-3|=5$ asks for the points at distance $5$ from $3$: $x=8$ or $x=-2$. Main types. 1) $|f(x)|=c$: no solutions for $c<0$; $f(x)=0$ for $c=0$; $f(x)=c$ or $f(x)=-c$ for $c>0$. 2) $|f(x)|=|g(x)|$ $\\iff$ $f(x)=g(x)$ or $f(x)=-g(x)$. 3) $|f(x)|=g(x)$: first require $g(x)\\ge0$, then $f(x)=\\pm g(x)$; check the roots against that condition. 4) $|f(x)|<c$ $\\iff$ $-c<f(x)<c$ (distance less than $c$ — one interval); $|f(x)|>c$ $\\iff$ $f(x)<-c$ or $f(x)>c$ (two rays). Example: $|2x-1|\\le5$ $\\iff$ $-5\\le2x-1\\le5$ $\\iff$ $-2\\le x\\le3$. 5) With several absolute values use intervals: the zeros of the expressions inside split the line, and on each piece every absolute value opens with its own sign. For example, $|x-1|+|x-5|$ is the sum of the distances from $x$ to $1$ and to $5$; it equals $4$ on $[1,5]$, and that is its minimum. Graphs: $y=|x|$ is a "V" with vertex $(0,0)$; $y=|x-a|+b$ is the same V moved to $(a,b)$. To draw $y=|f(x)|$, reflect the parts of $y=f(x)$ below the $x$-axis upwards. For example, $y=|x^2-4x|$ and the line $y=m$ meet in $4$ points for $0<m<4$, in $3$ for $m=4$ and in $2$ for $m>4$. Typical mistakes: finding roots of $|x|=-3$; skipping the check $g\\ge0$ in $|f|=g$; writing $|x|>c$ as $-c<x<c$; assuming $|a+b|=|a|+|b|$.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.int(1, 4);
        const x0 = r.int(-6, 6);
        const d = r.int(1, 7);
        const b = -a * x0;
        const c = a * d;
        const f = lin(a, b);
        const big = r.int(0, 1) === 1;
        const ans = big ? x0 + d : x0 - d;
        return num(
          T(
            `$|${f}|=${c}$ tenglamaning ${big ? 'katta' : 'kichik'} ildizini toping.`,
            `Найдите ${big ? 'больший' : 'меньший'} корень уравнения $|${f}|=${c}$.`,
            `Find the ${big ? 'larger' : 'smaller'} root of $|${f}|=${c}$.`,
          ),
          ans,
          [
            T(
              `$${c}>0$, demak $${f}=${c}$ yoki $${f}=-${c}$.`,
              `$${c}>0$, поэтому $${f}=${c}$ или $${f}=-${c}$.`,
              `$${c}>0$, so $${f}=${c}$ or $${f}=-${c}$.`,
            ),
            S(`$x_1=${x0 + d}$, $x_2=${x0 - d}$`),
            T(
              `${big ? 'Katta' : 'Kichik'} ildiz: $${ans}$.`,
              `${big ? 'Больший' : 'Меньший'} корень: $${ans}$.`,
              `The ${big ? 'larger' : 'smaller'} root is $${ans}$.`,
            ),
          ],
          [
            T(
              "Modul ichidagi ifoda $c$ ga yoki $-c$ ga teng bo'lishi mumkin.",
              'Подмодульное выражение может равняться $c$ или $-c$.',
              'The expression inside can equal $c$ or $-c$.',
            ),
            T(
              'Ikkita chiziqli tenglamani yeching.',
              'Решите два линейных уравнения.',
              'Solve two linear equations.',
            ),
            T('Ildizlarni solishtiring.', 'Сравните корни.', 'Compare the roots.'),
          ],
          `${big ? 'Max' : 'Min'}(*(solve(${a}*x${sN(b)}-${c},x)+solve(${a}*x${sN(b)}+${c},x)))`,
        );
      }
      if (kind === 1) {
        const a = r.nz(-6, 6);
        const c = r.int(1, 6);
        const strict = r.int(0, 1) === 1;
        const lt = strict ? '<' : '\\le ';
        const f = lin(1, -a);
        const L = a - c;
        const R = a + c;
        const br = (o: boolean) => (o ? ['(', ')'] : ['[', ']']);
        const [lb, rb] = br(strict);
        const [lb2, rb2] = br(!strict);
        const iv = (l: number, rr: number, p = lb, q = rb) => `$${p}${l}, ${rr}${q}$`;
        return mc(
          T(
            `$|${f}|${lt}${c}$ tengsizlikni yeching.`,
            `Решите неравенство $|${f}|${lt}${c}$.`,
            `Solve $|${f}|${lt}${c}$.`,
          ),
          iv(L, R),
          [
            iv(-a - c, -a + c),
            `$(-\\infty, ${L}${rb}\\cup${lb}${R}, +\\infty)$`,
            iv(L, R, lb2, rb2),
            iv(-c, c),
            iv(a, a + c),
          ],
          [
            T(
              `$|${f}|${lt}${c}$ $\\iff$ $-${c}${lt}${f}${lt}${c}$.`,
              `$|${f}|${lt}${c}$ $\\iff$ $-${c}${lt}${f}${lt}${c}$.`,
              `$|${f}|${lt}${c}$ $\\iff$ $-${c}${lt}${f}${lt}${c}$.`,
            ),
            T(
              a > 0
                ? `Har bir qismga $${a}$ ni qo'shamiz: $${L}${lt}x${lt}${R}$.`
                : `Har bir qismdan $${-a}$ ni ayiramiz: $${L}${lt}x${lt}${R}$.`,
              a > 0
                ? `Прибавим $${a}$ ко всем частям: $${L}${lt}x${lt}${R}$.`
                : `Вычтем $${-a}$ из всех частей: $${L}${lt}x${lt}${R}$.`,
              a > 0
                ? `Add $${a}$ to every part: $${L}${lt}x${lt}${R}$.`
                : `Subtract $${-a}$ from every part: $${L}${lt}x${lt}${R}$.`,
            ),
            T(
              `Geometrik ma'no: $x$ dan $${a}$ gacha masofa $${c}$ dan ${strict ? 'kichik' : 'katta emas'}.`,
              `Геометрически: расстояние от $x$ до $${a}$ ${strict ? 'меньше' : 'не больше'} $${c}$.`,
              `Geometrically: the distance from $x$ to $${a}$ is ${strict ? 'less than' : 'at most'} $${c}$.`,
            ),
          ],
          [
            T(
              '«Modul $c$ dan kichik» — ikki tomonlama tengsizlik.',
              '«Модуль меньше $c$» — двойное неравенство.',
              '"Absolute value less than $c$" is a double inequality.',
            ),
            T(
              `$|x-a|$ — $x$ va $a$ nuqtalar orasidagi masofa.`,
              `$|x-a|$ — расстояние между точками $x$ и $a$.`,
              `$|x-a|$ is the distance between the points $x$ and $a$.`,
            ),
            T(
              `Tengsizlik ${strict ? "qat'iy — chetki nuqtalar kirmaydi" : "noqat'iy — chetki nuqtalar kiradi"}.`,
              `Неравенство ${strict ? 'строгое — концы не входят' : 'нестрогое — концы входят'}.`,
              `The inequality is ${strict ? 'strict — the ends are excluded' : 'non-strict — the ends are included'}.`,
            ),
          ],
          `Max(*[v for v in [${ints(L - 3, R + 3)}] if Abs(v${sN(-a)}) ${strict ? '<' : '<='} ${c}])${strict ? '+1' : ''}`,
          String(R),
        );
      }
      const a = r.int(1, 5);
      const b = r.int(-12, 12);
      const k = r.int(-6, 6);
      const f = lin(a, -b);
      const ans = fracPlain(b, a);
      return num(
        T(
          `$y=|${f}|${k === 0 ? '' : sN(k)}$ funksiya eng kichik qiymatini $x$ ning qaysi qiymatida qabul qiladi?`,
          `При каком значении $x$ функция $y=|${f}|${k === 0 ? '' : sN(k)}$ принимает наименьшее значение?`,
          `For which $x$ does $y=|${f}|${k === 0 ? '' : sN(k)}$ take its smallest value?`,
        ),
        b / a,
        [
          T(
            `$|${f}|\\ge0$, eng kichik qiymat $0$ — modul ichi nolga teng bo'lganda.`,
            `$|${f}|\\ge0$, наименьшее значение $0$ — когда подмодульное выражение равно нулю.`,
            `$|${f}|\\ge0$, and its minimum $0$ is reached where the inside is zero.`,
          ),
          S(`$${f}=0 \\Rightarrow x=${frac(b, a)}$`),
          T(
            `Grafik — uchi $\\left(${frac(b, a)}; ${k}\\right)$ nuqtada bo'lgan «burchak».`,
            `График — «уголок» с вершиной $\\left(${frac(b, a)}; ${k}\\right)$.`,
            `The graph is a V with vertex $\\left(${frac(b, a)}, ${k}\\right)$.`,
          ),
        ],
        [
          T(
            `$|${f}|$ hech qachon manfiy bo'lmaydi — eng kichik qiymati $0$.`,
            `$|${f}|$ никогда не бывает отрицательным — его наименьшее значение $0$.`,
            `$|${f}|$ is never negative — its smallest value is $0$.`,
          ),
          T(
            k === 0
              ? "Qo'shiluvchi son yo'q — minimum modul nolga aylangan nuqtada."
              : `Qo'shiluvchi $${k}$ eng kichik qiymat nuqtasiga ta'sir qilmaydi.`,
            k === 0
              ? 'Слагаемого нет — минимум там, где модуль равен нулю.'
              : `Слагаемое $${k}$ не влияет на точку минимума.`,
            k === 0
              ? 'There is no added constant — the minimum is where the modulus vanishes.'
              : `The added constant $${k}$ does not move the point of the minimum.`,
          ),
          T(
            `Modul ichidagi ifodani nolga tenglang: $${f}=0$.`,
            `Приравняйте подмодульное выражение к нулю: $${f}=0$.`,
            `Set the expression inside the absolute value to zero: $${f}=0$.`,
          ),
        ],
        `solve(${a}*x${sN(-b)},x)[0]`,
        ans,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        // |a1 x + b1| = |a2 x + b2| with integer roots r1 (f = g) and r2 (f = -g)
        for (;;) {
          const a1 = r.int(1, 5);
          const a2 = r.int(1, 5);
          if (a1 === a2 || a1 === -a2) continue;
          const r1 = r.int(-6, 6);
          const r2 = r.int(-6, 6);
          if (r1 === r2) continue;
          const P = (a1 - a2) * r1;
          const Q = -(a1 + a2) * r2;
          if ((P + Q) % 2 !== 0) continue;
          const b2 = (P + Q) / 2;
          const b1 = (Q - P) / 2;
          if (b1 === 0 && b2 === 0) continue;
          const f = lin(a1, b1);
          const g = lin(a2, b2);
          return num(
            T(
              `$|${f}|=|${g}|$ tenglama ildizlarining yig'indisini toping.`,
              `Найдите сумму корней уравнения $|${f}|=|${g}|$.`,
              `Find the sum of the roots of $|${f}|=|${g}|$.`,
            ),
            r1 + r2,
            [
              T(
                `$|f|=|g|$ $\\iff$ $f=g$ yoki $f=-g$.`,
                `$|f|=|g|$ $\\iff$ $f=g$ или $f=-g$.`,
                `$|f|=|g|$ $\\iff$ $f=g$ or $f=-g$.`,
              ),
              S(`$${f}=${g} \\Rightarrow ${lin(a1 - a2, 0)}=${P} \\Rightarrow x=${r1}$`),
              S(`$${f}=-(${g}) \\Rightarrow ${lin(a1 + a2, 0)}=${-Q} \\Rightarrow x=${r2}$`),
              T(
                `Yig'indi: $${r1}${sN(r2)}=${r1 + r2}$.`,
                `Сумма: $${r1}${sN(r2)}=${r1 + r2}$.`,
                `Sum: $${r1}${sN(r2)}=${r1 + r2}$.`,
              ),
            ],
            [
              T(
                "Ikki sonning modullari teng bo'lsa, sonlar teng yoki qarama-qarshi.",
                'Если модули двух чисел равны, числа равны или противоположны.',
                'Equal absolute values mean the numbers are equal or opposite.',
              ),
              T(
                "Ikkita chiziqli tenglama hosil bo'ladi.",
                'Получатся два линейных уравнения.',
                'You get two linear equations.',
              ),
              T(
                "Ikkala tenglamaning ildizlarini qo'shing.",
                'Сложите корни обоих уравнений.',
                'Add the roots of both equations.',
              ),
            ],
            `(lambda s: s[0]+s[1])(solve(${a1}*x${sN(b1)}-(${a2}*x${sN(b2)}),x)+solve(${a1}*x${sN(b1)}+${a2}*x${sN(b2)},x))`,
          );
        }
      }
      if (kind === 1) {
        // |x - a| = k x + b with exactly one valid root
        for (;;) {
          const k = r.int(2, 3);
          const a = r.int(-8, 8);
          const b = r.int(-10, 10);
          if ((a + b) % (1 - k) !== 0 || (a - b) % (1 + k) !== 0) continue;
          const x1 = (a + b) / (1 - k);
          const x2 = (a - b) / (1 + k);
          const ok1 = k * x1 + b >= 0;
          const ok2 = k * x2 + b >= 0;
          if (ok1 === ok2 || x1 === x2) continue;
          const good = ok1 ? x1 : x2;
          const bad = ok1 ? x2 : x1;
          const g = lin(k, b);
          return num(
            T(
              `Tenglamani yeching: $|${lin(1, -a)}|=${g}$.`,
              `Решите уравнение $|${lin(1, -a)}|=${g}$.`,
              `Solve $|${lin(1, -a)}|=${g}$.`,
            ),
            good,
            [
              T(
                `Modul manfiy emas, shuning uchun shart: $${g}\\ge0$.`,
                `Модуль неотрицателен, поэтому условие: $${g}\\ge0$.`,
                `An absolute value is non-negative, so we need $${g}\\ge0$.`,
              ),
              T(
                `$${lin(1, -a)}=${g}$ dan $x=${x1}$; $${lin(1, -a)}=-(${g})$ dan $x=${x2}$.`,
                `Из $${lin(1, -a)}=${g}$: $x=${x1}$; из $${lin(1, -a)}=-(${g})$: $x=${x2}$.`,
                `From $${lin(1, -a)}=${g}$: $x=${x1}$; from $${lin(1, -a)}=-(${g})$: $x=${x2}$.`,
              ),
              T(
                `$x=${bad}$ da $${g}=${k * bad + b}<0$ — chet ildiz. Javob: $x=${good}$.`,
                `При $x=${bad}$ $${g}=${k * bad + b}<0$ — посторонний корень. Ответ: $x=${good}$.`,
                `At $x=${bad}$, $${g}=${k * bad + b}<0$ — extraneous. Answer: $x=${good}$.`,
              ),
            ],
            [
              T(
                `O'ng tomon $${g}$ manfiy bo'lishi mumkin emas — shart: $${g}\\ge0$.`,
                `Правая часть $${g}$ не может быть отрицательной — условие: $${g}\\ge0$.`,
                `The right side $${g}$ cannot be negative — the condition is $${g}\\ge0$.`,
              ),
              T(
                `Modulni ikki usulda oching: $${lin(1, -a)}=${g}$ yoki $${lin(1, -a)}=-(${g})$.`,
                `Раскройте модуль двумя способами: $${lin(1, -a)}=${g}$ или $${lin(1, -a)}=-(${g})$.`,
                `Open the absolute value both ways: $${lin(1, -a)}=${g}$ or $${lin(1, -a)}=-(${g})$.`,
              ),
              T(
                `Ildizlar $${x1}$ va $${x2}$ — har birini $${g}\\ge0$ shart bilan tekshiring.`,
                `Корни $${x1}$ и $${x2}$ — проверьте каждый условием $${g}\\ge0$.`,
                `The roots are $${x1}$ and $${x2}$ — check each against $${g}\\ge0$.`,
              ),
            ],
            `Max(*[v for v in solve(x${sN(-a)}-(${k}*x${sN(b)}),x)+solve(${a}-x-(${k}*x${sN(b)}),x) if ${k}*v${sN(b)}>=0])`,
          );
        }
      }
      const a = r.int(2, 4);
      const b = r.int(-9, 9);
      const c = r.int(3, 11);
      const gt = r.int(0, 1) === 1;
      const f = lin(a, b);
      const vals = Array.from({ length: 21 }, (_, i) => i - 10);
      const cnt = vals.filter((v) =>
        gt ? Math.abs(a * v + b) > c : Math.abs(a * v + b) <= c,
      ).length;
      return num(
        gt
          ? T(
              `$|${f}|>${c}$ tengsizlikning $[-10; 10]$ kesmadagi butun yechimlari sonini toping.`,
              `Найдите количество целых решений неравенства $|${f}|>${c}$ на отрезке $[-10; 10]$.`,
              `How many integer solutions of $|${f}|>${c}$ lie in $[-10, 10]$?`,
            )
          : T(
              `$|${f}|\\le${c}$ tengsizlik nechta butun yechimga ega?`,
              `Сколько целых решений имеет неравенство $|${f}|\\le${c}$?`,
              `How many integer solutions does $|${f}|\\le${c}$ have?`,
            ),
        cnt,
        [
          gt
            ? T(
                `$${f}<-${c}$ yoki $${f}>${c}$, ya'ni $x<${frac(-c - b, a)}$ yoki $x>${frac(c - b, a)}$.`,
                `$${f}<-${c}$ или $${f}>${c}$, т.е. $x<${frac(-c - b, a)}$ или $x>${frac(c - b, a)}$.`,
                `$${f}<-${c}$ or $${f}>${c}$, i.e. $x<${frac(-c - b, a)}$ or $x>${frac(c - b, a)}$.`,
              )
            : T(
                `$-${c}\\le${f}\\le${c}$, ya'ni $${frac(-c - b, a)}\\le x\\le${frac(c - b, a)}$.`,
                `$-${c}\\le${f}\\le${c}$, т.е. $${frac(-c - b, a)}\\le x\\le${frac(c - b, a)}$.`,
                `$-${c}\\le${f}\\le${c}$, i.e. $${frac(-c - b, a)}\\le x\\le${frac(c - b, a)}$.`,
              ),
          gt
            ? T(
                'Bu nurlardagi butun sonlarni $[-10; 10]$ kesmada sanaymiz.',
                'Считаем целые числа этих лучей на отрезке $[-10; 10]$.',
                'Count the integers of these rays inside $[-10, 10]$.',
              )
            : T(
                'Bu kesmadagi butun sonlarni sanaymiz.',
                'Считаем целые числа этого отрезка.',
                'Count the integers in this segment.',
              ),
          T(`Javob: $${cnt}$.`, `Ответ: $${cnt}$.`, `Answer: $${cnt}$.`),
        ],
        [
          gt
            ? T(
                '«Modul $c$ dan katta» — ikki nur, ikki tomonlama tengsizlik emas.',
                '«Модуль больше $c$» — два луча, а не двойное неравенство.',
                '"Absolute value greater than $c$" means two rays, not a double inequality.',
              )
            : T(
                '«Modul $c$ dan katta emas» — ikki tomonlama tengsizlik.',
                '«Модуль не больше $c$» — двойное неравенство.',
                '"Absolute value at most $c$" is a double inequality.',
              ),
          T(
            `Hamma qismlarni $${a}$ ga bo'lishda ishora o'zgarmaydi ($${a}>0$).`,
            `При делении на $${a}>0$ знаки неравенства сохраняются.`,
            `Dividing by $${a}>0$ keeps the inequality signs.`,
          ),
          T(
            "Chegaralar kasr bo'lsa, ularga eng yaqin butun sonlarni diqqat bilan tanlang.",
            'Если границы дробные, аккуратно выберите ближайшие целые числа.',
            'If the bounds are fractions, choose the nearest integers carefully.',
          ),
        ],
        `[(Abs(${a}*v${sN(b)}) ${gt ? '>' : '<='} ${c}) for v in [${vals.join(',')}]].count(True)`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        // number of roots of |(x-p)(x-q)| = m
        const p = r.int(-6, 4);
        const q = p + 2 * r.int(1, 3);
        const h = ((q - p) / 2) ** 2;
        const m = r.pick([h, h, h - r.int(1, Math.max(1, h - 1)), h + r.int(1, 5), 0]);
        const cnt = m === 0 ? 2 : m < h ? 4 : m === h ? 3 : 2;
        const fx = poly([1, 'x^2'], [-(p + q), 'x'], [p * q, '']);
        const v = (p + q) / 2;
        return num(
          T(
            `$|${fx}|=${m}$ tenglama nechta ildizga ega?`,
            `Сколько корней имеет уравнение $|${fx}|=${m}$?`,
            `How many roots does $|${fx}|=${m}$ have?`,
          ),
          cnt,
          [
            T(
              `$y=${fx}$ — parabola, nollari $x=${p}$ va $x=${q}$, uchi $(${v}; ${-h})$.`,
              `$y=${fx}$ — парабола с нулями $x=${p}$ и $x=${q}$ и вершиной $(${v}; ${-h})$.`,
              `$y=${fx}$ is a parabola with zeros $x=${p}$, $x=${q}$ and vertex $(${v}, ${-h})$.`,
            ),
            T(
              `$y=|${fx}|$ grafigida $Ox$ dan pastdagi yoy yuqoriga aks etadi: uning uchi $(${v}; ${h})$ ga o'tadi.`,
              `В графике $y=|${fx}|$ дуга под осью $Ox$ отражается вверх: её вершина переходит в $(${v}; ${h})$.`,
              `In $y=|${fx}|$ the arc below the $x$-axis is reflected up: its vertex moves to $(${v}, ${h})$.`,
            ),
            m === 0
              ? T(
                  `$y=0$ to'g'ri chiziq grafikka faqat nollarda tegadi: $${cnt}$ ta ildiz.`,
                  `Прямая $y=0$ касается графика только в нулях: $${cnt}$ корня.`,
                  `The line $y=0$ meets the graph only at the zeros: ${cnt} roots.`,
                )
              : T(
                  `$y=${m}$ to'g'ri chiziq ${m < h ? `$0<${m}<${h}$ bo'lgani uchun har bir shoxni va aks etgan yoyni kesadi` : m === h ? "aks etgan yoyning uchidan o'tadi" : 'aks etgan yoydan yuqorida, faqat ikki shoxni kesadi'}: $${cnt}$ ta ildiz.`,
                  `Прямая $y=${m}$ ${m < h ? `($0<${m}<${h}$) пересекает обе ветви и отражённую дугу` : m === h ? 'проходит через вершину отражённой дуги' : 'лежит выше отражённой дуги и пересекает только две ветви'}: $${cnt}$ корня.`,
                  `The line $y=${m}$ ${m < h ? `($0<${m}<${h}$) crosses both branches and the reflected arc` : m === h ? 'passes through the vertex of the reflected arc' : 'is above the reflected arc and crosses only the two branches'}: ${cnt} roots.`,
                ),
          ],
          [
            T(
              '$y=|f(x)|$ grafigini yasang: $Ox$ dan pastdagi qismni yuqoriga aks ettiring.',
              'Постройте график $y=|f(x)|$: отразите часть под осью $Ox$ вверх.',
              'Sketch $y=|f(x)|$: reflect the part below the $x$-axis upwards.',
            ),
            T(
              'Aks etgan yoyning eng yuqori nuqtasi balandligini toping.',
              'Найдите высоту верхней точки отражённой дуги.',
              'Find the height of the top of the reflected arc.',
            ),
            T(
              "$y=m$ gorizontal to'g'ri chiziq grafikni necha nuqtada kesishini sanang.",
              'Посчитайте, в скольких точках горизонтальная прямая $y=m$ пересекает график.',
              'Count where the horizontal line $y=m$ meets the graph.',
            ),
          ],
          `[1 for s in solve(((x${sN(-p)})*(x${sN(-q)}))**2-${m * m},x) if s.is_real].count(1)`,
        );
      }
      if (kind === 1) {
        const a = r.int(-8, 4);
        const b = a + r.int(2, 8);
        let c = b - a + r.int(1, 10);
        if ((a + b + c) % 2 !== 0) c++;
        const big = r.int(0, 1) === 1;
        const ans = big ? (a + b + c) / 2 : (a + b - c) / 2;
        const e = `|${lin(1, -a)}|+|${lin(1, -b)}|`;
        return num(
          T(
            `$${e}=${c}$ tenglamaning ${big ? 'katta' : 'kichik'} ildizini toping.`,
            `Найдите ${big ? 'больший' : 'меньший'} корень уравнения $${e}=${c}$.`,
            `Find the ${big ? 'larger' : 'smaller'} root of $${e}=${c}$.`,
          ),
          ans,
          [
            T(
              `Nollar $x=${a}$ va $x=${b}$ son o'qini uch oraliqqa bo'ladi. $${a}\\le x\\le${b}$ da yig'indi $${b - a}\\ne${c}$ — ildiz yo'q.`,
              `Нули $x=${a}$ и $x=${b}$ делят прямую на три промежутка. При $${a}\\le x\\le${b}$ сумма равна $${b - a}\\ne${c}$ — корней нет.`,
              `The zeros $x=${a}$ and $x=${b}$ split the line into three parts. For $${a}\\le x\\le${b}$ the sum is $${b - a}\\ne${c}$ — no roots.`,
            ),
            T(
              `$x>${b}$: $2x${sN(-(a + b))}=${c} \\Rightarrow x=${(a + b + c) / 2}$; $x<${a}$: $${a + b}-2x=${c} \\Rightarrow x=${(a + b - c) / 2}$.`,
              `$x>${b}$: $2x${sN(-(a + b))}=${c} \\Rightarrow x=${(a + b + c) / 2}$; $x<${a}$: $${a + b}-2x=${c} \\Rightarrow x=${(a + b - c) / 2}$.`,
              `$x>${b}$: $2x${sN(-(a + b))}=${c} \\Rightarrow x=${(a + b + c) / 2}$; $x<${a}$: $${a + b}-2x=${c} \\Rightarrow x=${(a + b - c) / 2}$.`,
            ),
            T(
              `Ikkala son o'z oralig'ida yotadi. ${big ? 'Katta' : 'Kichik'} ildiz: $${ans}$.`,
              `Оба числа лежат в своих промежутках. ${big ? 'Больший' : 'Меньший'} корень: $${ans}$.`,
              `Both numbers lie in their own intervals. The ${big ? 'larger' : 'smaller'} root is $${ans}$.`,
            ),
          ],
          [
            T(
              `Modullar ichidagi ifodalarning nollari $x=${a}$ va $x=${b}$ son o'qini uch oraliqqa bo'ladi.`,
              `Нули подмодульных выражений $x=${a}$ и $x=${b}$ делят прямую на три промежутка.`,
              `The zeros of the expressions inside, $x=${a}$ and $x=${b}$, split the line into three intervals.`,
            ),
            T(
              `Geometrik ma'no: $x$ dan $${a}$ va $${b}$ gacha masofalar yig'indisi; ular orasida u $${b - a}$ ga teng, $${c}$ esa kattaroq.`,
              `Геометрически это сумма расстояний от $x$ до $${a}$ и $${b}$; между ними она равна $${b - a}$, а $${c}$ больше.`,
              `Geometrically: the sum of distances from $x$ to $${a}$ and $${b}$; between them it equals $${b - a}$, which is less than $${c}$.`,
            ),
            T(
              big
                ? `$x>${b}$ da modullarni oching: $2x${sN(-(a + b))}=${c}$.`
                : `$x<${a}$ da modullarni oching: $${a + b}-2x=${c}$.`,
              big
                ? `При $x>${b}$ раскройте модули: $2x${sN(-(a + b))}=${c}$.`
                : `При $x<${a}$ раскройте модули: $${a + b}-2x=${c}$.`,
              big
                ? `For $x>${b}$ open the absolute values: $2x${sN(-(a + b))}=${c}$.`
                : `For $x<${a}$ open the absolute values: $${a + b}-2x=${c}$.`,
            ),
          ],
          `${big ? 'Max' : 'Min'}(*[v for v in [${ints((a + b - c) / 2 - 2, (a + b + c) / 2 + 2)}] if Abs(v${sN(-a)})+Abs(v${sN(-b)})==${c}])`,
        );
      }
      const a = r.int(-7, 3);
      const b = a + r.int(1, 6);
      const c = b - a + r.int(0, 8);
      const lo = Math.ceil((a + b - c) / 2);
      const hi = Math.floor((a + b + c) / 2);
      const cnt = hi - lo + 1;
      const e = `|${lin(1, -a)}|+|${lin(1, -b)}|`;
      return num(
        T(
          `$${e}\\le${c}$ tengsizlik nechta butun yechimga ega?`,
          `Сколько целых решений имеет неравенство $${e}\\le${c}$?`,
          `How many integer solutions does $${e}\\le${c}$ have?`,
        ),
        cnt,
        [
          T(
            `$${a}\\le x\\le${b}$ da chap tomon $${b - a}\\le${c}$ — bu oraliq to'liq yechim.`,
            `При $${a}\\le x\\le${b}$ левая часть равна $${b - a}\\le${c}$ — весь отрезок входит в решение.`,
            `For $${a}\\le x\\le${b}$ the left side is $${b - a}\\le${c}$ — the whole segment is a solution.`,
          ),
          T(
            `$x>${b}$: $2x${sN(-(a + b))}\\le${c}$, $x\\le${frac(a + b + c, 2)}$; $x<${a}$: $${a + b}-2x\\le${c}$, $x\\ge${frac(a + b - c, 2)}$.`,
            `$x>${b}$: $2x${sN(-(a + b))}\\le${c}$, $x\\le${frac(a + b + c, 2)}$; $x<${a}$: $${a + b}-2x\\le${c}$, $x\\ge${frac(a + b - c, 2)}$.`,
            `$x>${b}$: $2x${sN(-(a + b))}\\le${c}$, $x\\le${frac(a + b + c, 2)}$; $x<${a}$: $${a + b}-2x\\le${c}$, $x\\ge${frac(a + b - c, 2)}$.`,
          ),
          T(
            `Yechim: $\\left[${frac(a + b - c, 2)}; ${frac(a + b + c, 2)}\\right]$, butun sonlar $${lo}$ dan $${hi}$ gacha — $${cnt}$ ta.`,
            `Решение: $\\left[${frac(a + b - c, 2)}; ${frac(a + b + c, 2)}\\right]$, целые числа от $${lo}$ до $${hi}$ — $${cnt}$.`,
            `Solution: $\\left[${frac(a + b - c, 2)}, ${frac(a + b + c, 2)}\\right]$, integers from $${lo}$ to $${hi}$ — ${cnt} of them.`,
          ),
        ],
        [
          T(
            "Modullar nollari bo'yicha son o'qini uch oraliqqa bo'ling.",
            'Разбейте прямую на три промежутка нулями подмодульных выражений.',
            'Split the line into three intervals at the zeros inside the absolute values.',
          ),
          T(
            "O'rta oraliqda masofalar yig'indisi o'zgarmas ekaniga e'tibor bering.",
            'Обратите внимание: на среднем промежутке сумма расстояний постоянна.',
            'Notice that on the middle interval the sum of distances is constant.',
          ),
          T(
            'Uchala oraliqdagi yechimlarni birlashtiring va butun sonlarni sanang.',
            'Объедините решения на трёх промежутках и посчитайте целые числа.',
            'Combine the solutions on the three intervals and count the integers.',
          ),
        ],
        `[(Abs(v${sN(-a)})+Abs(v${sN(-b)}) <= ${c}) for v in [${ints(lo - 2, hi + 2)}]].count(True)`,
      );
    },
  },
};

/* =====================================================================
 * The function y = k/x and the hyperbola (grade 8)
 * ===================================================================== */
/** k/x with the sign in front: -\frac{6}{x} rather than \frac{-6}{x} */
const kx = (k: number) => (k < 0 ? `-\\frac{${-k}}{x}` : `\\frac{${k}}{x}`);
const divisorsOf = (n: number) => {
  const out: number[] = [];
  for (let d = 1; d <= Math.abs(n); d++) if (n % d === 0) out.push(d, -d);
  return out;
};

const inverseVariation: SkillDef = {
  id: 'g8-inverse-variation',
  title: T(
    'y = k/x funksiya va giperbola',
    'Функция y = k/x и гипербола',
    'The function y = k/x and the hyperbola',
  ),
  theory: T(
    `Ikki kattalikning ko'paytmasi o'zgarmas bo'lsa, ular teskari proporsional: $xy=k$, ya'ni $y=\\frac{k}{x}$ ($k\\ne0$, $k$ — proporsionallik koeffitsiyenti). Masalan, $120$ km yo'lda tezlik $v$ va vaqt $t$ uchun $vt=120$: tezlik $2$ marta oshsa, vaqt $2$ marta kamayadi. $y=\\frac{k}{x}$ funksiyaning aniqlanish sohasi $x\\ne0$, qiymatlar sohasi $y\\ne0$; grafigi — giperbola, u ikki shoxdan iborat va koordinata o'qlariga cheksiz yaqinlashadi, lekin ularni kesmaydi (o'qlar — asimptotalar). $k>0$ da shoxlar I va III choraklarda, funksiya $(-\\infty;0)$ va $(0;+\\infty)$ oraliqlarning har birida kamayadi; $k<0$ da shoxlar II va IV choraklarda, har bir oraliqda o'sadi. Diqqat: butun aniqlanish sohasida «kamayuvchi» deyish noto'g'ri — masalan, $\\frac1{-1}<\\frac11$. Giperbola koordinatalar boshiga nisbatan simmetrik (funksiya toq), $y=x$ va $y=-x$ to'g'ri chiziqlar uning simmetriya o'qlari. $k$ ni topish: grafik $(2;-6)$ nuqtadan o'tsa, $k=xy=-12$. Grafikdagi nuqtadan o'qlarga perpendikulyarlar tushirilsa, yuzi $|k|$ ga teng to'g'ri to'rtburchak hosil bo'ladi. Giperbola va to'g'ri chiziqning kesishishi: $\\frac{k}{x}=mx+b$ $\\iff$ $mx^2+bx-k=0$ ($x\\ne0$) — nechta ildiz bo'lsa, shuncha umumiy nuqta. Masalan, $y=\\frac6x$ va $y=x+1$: $x^2+x-6=0$, $x=2$ yoki $x=-3$, nuqtalar $(2;3)$ va $(-3;-2)$. $y=\\frac{k}{x-a}+b$ grafigi — markazi $(a;b)$ ga surilgan giperbola, asimptotalari $x=a$ va $y=b$. Tipik xatolar: $k$ ni $\\frac{y}{x}$ deb hisoblash (bu to'g'ri proporsionallik); $k<0$ da shoxlarni I va III choraklarga chizish; kesmada eng katta qiymatni monotonlikni hisobga olmay tanlash.`,
    `Две величины обратно пропорциональны, если их произведение постоянно: $xy=k$, т.е. $y=\\frac{k}{x}$ ($k\\ne0$ — коэффициент обратной пропорциональности). Например, на пути $120$ км скорость $v$ и время $t$ связаны так: $vt=120$; увеличим скорость в $2$ раза — время уменьшится в $2$ раза. Область определения функции $y=\\frac{k}{x}$ — $x\\ne0$, множество значений — $y\\ne0$; график — гипербола из двух ветвей, которые неограниченно приближаются к осям координат, но не пересекают их (оси — асимптоты). При $k>0$ ветви в I и III четвертях, и функция убывает на каждом из промежутков $(-\\infty;0)$ и $(0;+\\infty)$; при $k<0$ ветви во II и IV четвертях, и функция возрастает на каждом промежутке. Внимание: говорить «убывает на всей области определения» неверно — например, $\\frac1{-1}<\\frac11$. Гипербола симметрична относительно начала координат (функция нечётная), прямые $y=x$ и $y=-x$ — её оси симметрии. Как найти $k$: если график проходит через $(2;-6)$, то $k=xy=-12$. Перпендикуляры из точки графика на оси образуют прямоугольник площади $|k|$. Пересечение гиперболы с прямой: $\\frac{k}{x}=mx+b$ $\\iff$ $mx^2+bx-k=0$ ($x\\ne0$) — сколько корней, столько общих точек. Например, $y=\\frac6x$ и $y=x+1$: $x^2+x-6=0$, $x=2$ или $x=-3$, точки $(2;3)$ и $(-3;-2)$. График $y=\\frac{k}{x-a}+b$ — гипербола с центром в $(a;b)$ и асимптотами $x=a$, $y=b$. Типичные ошибки: считать $k=\\frac{y}{x}$ (это прямая пропорциональность); при $k<0$ рисовать ветви в I и III четвертях; выбирать наибольшее значение на отрезке без учёта монотонности.`,
    `Two quantities are inversely proportional when their product is constant: $xy=k$, i.e. $y=\\frac{k}{x}$ ($k\\ne0$ is the constant of proportionality). For example, on a $120$ km trip speed $v$ and time $t$ satisfy $vt=120$: doubling the speed halves the time. The domain of $y=\\frac{k}{x}$ is $x\\ne0$ and its range is $y\\ne0$; the graph is a hyperbola with two branches that approach the coordinate axes without ever crossing them (the axes are asymptotes). For $k>0$ the branches lie in quadrants I and III and the function decreases on each of $(-\\infty,0)$ and $(0,+\\infty)$; for $k<0$ they lie in quadrants II and IV and the function increases on each interval. Careful: "decreasing on the whole domain" is wrong — for example $\\frac1{-1}<\\frac11$. The hyperbola is symmetric about the origin (the function is odd), and the lines $y=x$, $y=-x$ are its axes of symmetry. Finding $k$: if the graph passes through $(2,-6)$, then $k=xy=-12$. Perpendiculars from a point of the graph to the axes form a rectangle of area $|k|$. Intersection with a line: $\\frac{k}{x}=mx+b$ $\\iff$ $mx^2+bx-k=0$ ($x\\ne0$) — as many roots, as many common points. For example, $y=\\frac6x$ and $y=x+1$: $x^2+x-6=0$, $x=2$ or $x=-3$, points $(2,3)$ and $(-3,-2)$. The graph of $y=\\frac{k}{x-a}+b$ is the hyperbola moved so that its centre is $(a,b)$, with asymptotes $x=a$ and $y=b$. Typical mistakes: computing $k=\\frac{y}{x}$ (that is direct proportion); drawing the branches in quadrants I and III when $k<0$; picking the largest value on a segment without using monotonicity.`,
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.nz(-36, 36);
        const ds = divisorsOf(k).filter((d) => Math.abs(d) > 1 || Math.abs(k) < 4);
        const x1 = r.pick(ds);
        const y1 = k / x1;
        let x2 = r.pick(ds);
        if (x2 === x1) x2 = -x1;
        const y2 = k / x2;
        return num(
          T(
            `$y=\\frac{k}{x}$ funksiya grafigi $A(${x1}; ${y1})$ nuqtadan o'tadi. $x=${x2}$ da $y$ ning qiymatini toping.`,
            `График функции $y=\\frac{k}{x}$ проходит через точку $A(${x1}; ${y1})$. Найдите значение $y$ при $x=${x2}$.`,
            `The graph of $y=\\frac{k}{x}$ passes through $A(${x1}, ${y1})$. Find $y$ when $x=${x2}$.`,
          ),
          y2,
          [S(`$k=xy=${pN(x1)}\\cdot ${pN(y1)}=${k}$`), S(`$y=\\frac{${k}}{${x2}}=${y2}$`)],
          [
            T(
              `Teskari proporsionallikda $xy$ o'zgarmas: $${pN(x2)}\\cdot y=${pN(x1)}\\cdot ${pN(y1)}$.`,
              `При обратной пропорциональности $xy$ постоянно: $${pN(x2)}\\cdot y=${pN(x1)}\\cdot ${pN(y1)}$.`,
              `In inverse proportion $xy$ is constant: $${pN(x2)}\\cdot y=${pN(x1)}\\cdot ${pN(y1)}$.`,
            ),
            T(
              `Avval $A(${x1}; ${y1})$ dan $k=xy$ ni toping, so'ng uni $${x2}$ ga bo'ling.`,
              `Сначала найдите $k=xy$ по точке $A(${x1}; ${y1})$, затем разделите его на $${x2}$.`,
              `First find $k=xy$ from $A(${x1}, ${y1})$, then divide it by $${x2}$.`,
            ),
            S(`$k=${k}$, $y=\\frac{${k}}{${x2}}$`),
          ],
          `(lambda k: k/${pN(x2)})(${x1}*${pN(y1)})`,
        );
      }
      if (kind === 1) {
        const k = r.nz(-30, 30);
        const ds = divisorsOf(k);
        const px = r.pick(ds.filter((d) => d !== 1 && d !== -1).concat(ds.length < 4 ? [1] : []));
        const py = k / px;
        const cands: [number, number][] = [
          [px, -py],
          [-px, py],
          [py === 0 ? 1 : py, px],
          [px, py + (py > 0 ? 1 : -1)],
          [px + 1, py],
        ];
        const pt = (p: [number, number]) => `$(${p[0]}, ${p[1]})$`;
        const pts: [number, number][] = [[px, py], ...cands];
        // keep distractors that are NOT on the graph
        const dis = cands.filter((p) => p[0] * p[1] !== k);
        return mc(
          T(
            `Qaysi nuqta $y=${kx(k)}$ funksiya grafigiga tegishli?`,
            `Какая точка принадлежит графику функции $y=${kx(k)}$?`,
            `Which point lies on the graph of $y=${kx(k)}$?`,
          ),
          pt([px, py]),
          dis.map(pt),
          [
            T(
              "Nuqta grafikka tegishli $\\iff$ uning koordinatalari ko'paytmasi $k$ ga teng.",
              'Точка лежит на графике $\\iff$ произведение её координат равно $k$.',
              'A point is on the graph $\\iff$ the product of its coordinates equals $k$.',
            ),
            S(`$${pN(px)}\\cdot ${pN(py)}=${k}$`),
            T(
              "Qolgan nuqtalarda ko'paytma boshqacha — ular grafikda yotmaydi.",
              'У остальных точек произведение другое — они не на графике.',
              'For the other points the product is different — they are not on the graph.',
            ),
          ],
          [
            T(
              `$y=${kx(k)}$ $\\iff$ $xy=${k}$ ($x\\ne0$): har bir nuqtada koordinatalarni ko'paytiring.`,
              `$y=${kx(k)}$ $\\iff$ $xy=${k}$ ($x\\ne0$): перемножьте координаты каждой точки.`,
              `$y=${kx(k)}$ $\\iff$ $xy=${k}$ ($x\\ne0$): multiply the coordinates of each point.`,
            ),
            T(
              `Masalan, $${pN(px)}\\cdot ${pN(-py)}=${-k}\\ne${k}$ — bu nuqta grafikda yotmaydi.`,
              `Например, $${pN(px)}\\cdot ${pN(-py)}=${-k}\\ne${k}$ — эта точка не на графике.`,
              `For example, $${pN(px)}\\cdot ${pN(-py)}=${-k}\\ne${k}$ — that point is not on the graph.`,
            ),
            T(
              `Ishoralarga e'tibor bering: $k=${k}${k > 0 ? '>' : '<'}0$, demak $x$ va $y$ ${k > 0 ? 'bir xil' : 'har xil'} ishorali.`,
              `Следите за знаками: $k=${k}${k > 0 ? '>' : '<'}0$, значит, $x$ и $y$ ${k > 0 ? 'одного знака' : 'разных знаков'}.`,
              `Watch the signs: $k=${k}${k > 0 ? '>' : '<'}0$, so $x$ and $y$ have ${k > 0 ? 'the same sign' : 'opposite signs'}.`,
            ),
          ],
          `[p[1] for p in [${pts.map((p) => `[${p[0]},${p[1]}]`).join(',')}] if p[0]*p[1]==${k}][0]`,
          String(py),
        );
      }
      const v1 = r.pick([40, 50, 60, 80, 90, 100, 120]);
      const t1 = r.int(2, 6);
      const d = v1 * t1;
      const divs = divisorsOf(d).filter((x) => x > 20 && x < 200 && x !== v1 && (d / x) % 1 === 0);
      const v2 = r.pick(divs.length ? divs : [v1 * 2]);
      const t2 = d / v2;
      return num(
        T(
          `Avtomobil masofani $${v1}$ km/soat tezlik bilan $${t1}$ soatda bosib o'tdi. Shu masofani $${v2}$ km/soat tezlik bilan necha soatda bosib o'tadi?`,
          `Автомобиль проехал расстояние со скоростью $${v1}$ км/ч за $${t1}$ ч. За сколько часов он проедет это же расстояние со скоростью $${v2}$ км/ч?`,
          `A car covers a distance at $${v1}$ km/h in $${t1}$ h. How many hours does the same distance take at $${v2}$ km/h?`,
        ),
        t2,
        [
          T(
            `Masofa o'zgarmas: $vt=${v1}\\cdot ${t1}=${d}$ — tezlik va vaqt teskari proporsional.`,
            `Расстояние постоянно: $vt=${v1}\\cdot ${t1}=${d}$ — скорость и время обратно пропорциональны.`,
            `The distance is fixed: $vt=${v1}\\cdot ${t1}=${d}$ — speed and time are inversely proportional.`,
          ),
          S(`$t=\\frac{${d}}{${v2}}=${t2}$`),
        ],
        [
          T(
            `Tezlik $${v1}$ dan $${v2}$ km/soatga o'zgaradi, masofa esa o'sha — tezlik va vaqt teskari proporsional.`,
            `Скорость меняется с $${v1}$ на $${v2}$ км/ч, а расстояние то же — скорость и время обратно пропорциональны.`,
            `The speed changes from $${v1}$ to $${v2}$ km/h over the same distance — speed and time are inversely proportional.`,
          ),
          T(
            `Masofa — tezlik va vaqt ko'paytmasi: $${v1}\\cdot ${t1}$ km, u o'zgarmaydi.`,
            `Расстояние — произведение скорости и времени: $${v1}\\cdot ${t1}$ км, оно не меняется.`,
            `The distance is speed times time: $${v1}\\cdot ${t1}$ km, and it does not change.`,
          ),
          S(`$t=\\frac{${d}}{${v2}}$`),
        ],
        `Rational(${v1}*${t1},${v2})`,
        fracPlain(d, v2),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        for (;;) {
          const m = r.nz(-3, 3);
          const x1 = r.nz(-6, 6);
          const x2 = r.nz(-6, 6);
          if (x1 === x2) continue;
          const b = -m * (x1 + x2);
          const k = -m * x1 * x2;
          if (k === 0) continue;
          const y1 = k / x1;
          const y2 = k / x2;
          const askX = r.int(0, 1) === 0;
          const ans = askX ? x1 + x2 : y1 + y2;
          const line = b === 0 ? cv(m, 'x') : poly([m, 'x'], [b, '']);
          return num(
            T(
              `$y=${kx(k)}$ va $y=${line}$ grafiklari kesishish nuqtalarining ${askX ? 'abssissalari' : 'ordinatalari'} yig'indisini toping.`,
              `Найдите сумму ${askX ? 'абсцисс' : 'ординат'} точек пересечения графиков $y=${kx(k)}$ и $y=${line}$.`,
              `Find the sum of the ${askX ? 'x-coordinates' : 'y-coordinates'} of the intersection points of $y=${kx(k)}$ and $y=${line}$.`,
            ),
            ans,
            [
              T(
                `$${kx(k)}=${line}$ ni $x\\ne0$ ga ko'paytiramiz: $${poly([m, 'x^2'], [b, 'x'], [-k, ''])}=0$.`,
                `Умножаем $${kx(k)}=${line}$ на $x\\ne0$: $${poly([m, 'x^2'], [b, 'x'], [-k, ''])}=0$.`,
                `Multiply $${kx(k)}=${line}$ by $x\\ne0$: $${poly([m, 'x^2'], [b, 'x'], [-k, ''])}=0$.`,
              ),
              T(
                `Ildizlar: $x_1=${x1}$, $x_2=${x2}$; ordinatalar: $y_1=${y1}$, $y_2=${y2}$.`,
                `Корни: $x_1=${x1}$, $x_2=${x2}$; ординаты: $y_1=${y1}$, $y_2=${y2}$.`,
                `Roots: $x_1=${x1}$, $x_2=${x2}$; ordinates: $y_1=${y1}$, $y_2=${y2}$.`,
              ),
              S(askX ? `$x_1+x_2=${x1}${sN(x2)}=${ans}$` : `$y_1+y_2=${y1}${sN(y2)}=${ans}$`),
            ],
            [
              T(
                `Kesishish nuqtasida qiymatlar teng: $${kx(k)}=${line}$.`,
                `В точке пересечения значения равны: $${kx(k)}=${line}$.`,
                `At an intersection point the values are equal: $${kx(k)}=${line}$.`,
              ),
              T(
                `$x\\ne0$ ga ko'paytiring: $${poly([m, 'x^2'], [b, 'x'], [-k, ''])}=0$.`,
                `Умножьте на $x\\ne0$: $${poly([m, 'x^2'], [b, 'x'], [-k, ''])}=0$.`,
                `Multiply by $x\\ne0$: $${poly([m, 'x^2'], [b, 'x'], [-k, ''])}=0$.`,
              ),
              askX
                ? T(
                    `Viyet teoremasi: $x_1+x_2=-\\frac{b}{a}$, bu yerda $a=${m}$.`,
                    `По теореме Виета $x_1+x_2=-\\frac{b}{a}$, здесь $a=${m}$.`,
                    `By Vieta $x_1+x_2=-\\frac{b}{a}$, here $a=${m}$.`,
                  )
                : T(
                    `Ildizlar $${x1}$ va $${x2}$; har biri uchun ordinatani $y=${kx(k)}$ dan hisoblang.`,
                    `Корни $${x1}$ и $${x2}$; для каждого найдите ординату из $y=${kx(k)}$.`,
                    `The roots are $${x1}$ and $${x2}$; compute each ordinate from $y=${kx(k)}$.`,
                  ),
            ],
            askX
              ? `(lambda s: s[0]+s[1])(solve(${k}-x*(${m}*x${sN(b)}),x))`
              : `(lambda s: ${k}/s[0]+${k}/s[1])(solve(${k}-x*(${m}*x${sN(b)}),x))`,
          );
        }
      }
      if (kind === 1) {
        const S0 = r.int(2, 24);
        const quad = r.pick([1, 2, 3, 4]);
        const k = quad === 1 || quad === 3 ? S0 : -S0;
        const ds = divisorsOf(k).filter((d) => (quad === 1 || quad === 4 ? d > 0 : d < 0));
        const x0 = r.pick(ds);
        const y0 = k / x0;
        const qn = ['I', 'II', 'III', 'IV'][quad - 1]!;
        return num(
          T(
            `$y=\\frac{k}{x}$ giperbola ${qn} chorakdan o'tadi. Grafikdagi ixtiyoriy nuqtadan koordinata o'qlariga tushirilgan perpendikulyarlar o'qlar bilan yuzi $${S0}$ ga teng to'g'ri to'rtburchak hosil qiladi. $x=${x0}$ da $y$ ni toping.`,
            `Гипербола $y=\\frac{k}{x}$ проходит через ${qn} четверть. Перпендикуляры, опущенные из любой её точки на оси, образуют с осями прямоугольник площади $${S0}$. Найдите $y$ при $x=${x0}$.`,
            `The hyperbola $y=\\frac{k}{x}$ passes through quadrant ${qn}. Perpendiculars from any of its points to the axes form, with the axes, a rectangle of area $${S0}$. Find $y$ at $x=${x0}$.`,
          ),
          y0,
          [
            T(
              `To'g'ri to'rtburchak tomonlari $|x|$ va $|y|$, yuzi $|xy|=|k|=${S0}$.`,
              `Стороны прямоугольника $|x|$ и $|y|$, площадь $|xy|=|k|=${S0}$.`,
              `The rectangle has sides $|x|$ and $|y|$, area $|xy|=|k|=${S0}$.`,
            ),
            T(
              `${qn} chorakda $x$ va $y$ ${k > 0 ? 'bir xil' : 'har xil'} ishorali, demak $k=${k}$.`,
              `В ${qn} четверти $x$ и $y$ ${k > 0 ? 'одного' : 'разных'} знак${k > 0 ? 'а' : 'ов'}, поэтому $k=${k}$.`,
              `In quadrant ${qn}, $x$ and $y$ have ${k > 0 ? 'the same sign' : 'opposite signs'}, so $k=${k}$.`,
            ),
            S(`$y=\\frac{${k}}{${x0}}=${y0}$`),
          ],
          [
            T(
              `To'g'ri to'rtburchak tomonlari $|x|$ va $|y|$, yuzi $|xy|=|k|=${S0}$.`,
              `Стороны прямоугольника $|x|$ и $|y|$, площадь $|xy|=|k|=${S0}$.`,
              `The rectangle has sides $|x|$ and $|y|$, so its area is $|xy|=|k|=${S0}$.`,
            ),
            T(
              `Ishorani chorak aniqlaydi: ${qn} chorakda $x$ va $y$ ${k > 0 ? 'bir xil' : 'har xil'} ishorali.`,
              `Знак определяет четверть: в ${qn} четверти $x$ и $y$ ${k > 0 ? 'одного знака' : 'разных знаков'}.`,
              `The quadrant decides the sign: in quadrant ${qn}, $x$ and $y$ have ${k > 0 ? 'the same sign' : 'opposite signs'}.`,
            ),
            S(`$k=${k}$, $y=\\frac{${k}}{${x0}}$`),
          ],
          `Rational(${k},${x0})`,
        );
      }
      const k = r.nz(-24, 24);
      const a = r.int(1, 6);
      const b = a + r.int(1, 6);
      const big = r.int(0, 1) === 1;
      // k>0: decreasing on [a,b] → max at a, min at b; k<0: increasing → max at b, min at a
      const at = (big ? k > 0 : k < 0) ? a : b;
      const ans = k / at;
      return num(
        T(
          `$y=${kx(k)}$ funksiyaning $[${a}; ${b}]$ kesmadagi eng ${big ? 'katta' : 'kichik'} qiymatini toping.`,
          `Найдите ${big ? 'наибольшее' : 'наименьшее'} значение функции $y=${kx(k)}$ на отрезке $[${a}; ${b}]$.`,
          `Find the ${big ? 'largest' : 'smallest'} value of $y=${kx(k)}$ on $[${a}, ${b}]$.`,
        ),
        ans,
        [
          T(
            `$k=${k}${k > 0 ? '>' : '<'}0$, demak $x>0$ da funksiya ${k > 0 ? 'kamayadi' : "o'sadi"}.`,
            `$k=${k}${k > 0 ? '>' : '<'}0$, значит, при $x>0$ функция ${k > 0 ? 'убывает' : 'возрастает'}.`,
            `$k=${k}${k > 0 ? '>' : '<'}0$, so the function ${k > 0 ? 'decreases' : 'increases'} for $x>0$.`,
          ),
          T(
            `Eng ${big ? 'katta' : 'kichik'} qiymat $x=${at}$ da: $y=\\frac{${k}}{${at}}=${frac(k, at)}$.`,
            `${big ? 'Наибольшее' : 'Наименьшее'} значение при $x=${at}$: $y=\\frac{${k}}{${at}}=${frac(k, at)}$.`,
            `The ${big ? 'largest' : 'smallest'} value is at $x=${at}$: $y=\\frac{${k}}{${at}}=${frac(k, at)}$.`,
          ),
        ],
        [
          T(
            `$k=${k}${k > 0 ? '>' : '<'}0$: $x>0$ da funksiya ${k > 0 ? 'kamayadi' : "o'sadi"}.`,
            `$k=${k}${k > 0 ? '>' : '<'}0$: при $x>0$ функция ${k > 0 ? 'убывает' : 'возрастает'}.`,
            `$k=${k}${k > 0 ? '>' : '<'}0$: for $x>0$ the function ${k > 0 ? 'decreases' : 'increases'}.`,
          ),
          T(
            `Monoton funksiya eng katta va eng kichik qiymatlarini kesma uchlarida — $x=${a}$ va $x=${b}$ da qabul qiladi.`,
            `Монотонная функция принимает наибольшее и наименьшее значения на концах — при $x=${a}$ и $x=${b}$.`,
            `A monotonic function takes its extreme values at the ends, $x=${a}$ and $x=${b}$.`,
          ),
          T(
            `Eng ${big ? 'katta' : 'kichik'} qiymat $x=${at}$ da: $y=\\frac{${k}}{${at}}$.`,
            `${big ? 'Наибольшее' : 'Наименьшее'} значение при $x=${at}$: $y=\\frac{${k}}{${at}}$.`,
            `The ${big ? 'largest' : 'smallest'} value is at $x=${at}$: $y=\\frac{${k}}{${at}}$.`,
          ),
        ],
        `${big ? 'Max' : 'Min'}(Rational(${k},${a}),Rational(${k},${b}))`,
        fracPlain(k, at),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const a = r.nz(-5, 5);
        const b = r.nz(-5, 5);
        const k = r.nz(-12, 12);
        let px = a + r.nz(-4, 4);
        if (px === a) px = a + 1;
        const qy = b + k / (px - a);
        if (!Number.isInteger(qy)) {
          // pick a point that gives an integer ordinate
          px = a + (k > 0 ? 1 : -1);
        }
        const yv = b + k / (px - a);
        const fx = `\\frac{k}{${lin(1, -a)}}${sN(b)}`;
        return num(
          T(
            `$y=${fx}$ funksiya grafigi $(${px}; ${yv})$ nuqtadan o'tadi. $k$ ni toping.`,
            `График функции $y=${fx}$ проходит через точку $(${px}; ${yv})$. Найдите $k$.`,
            `The graph of $y=${fx}$ passes through $(${px}, ${yv})$. Find $k$.`,
          ),
          k,
          [
            T(
              `Koordinatalarni qo'yamiz: $${yv}=\\frac{k}{${px}${sN(-a)}}${sN(b)}$.`,
              `Подставляем координаты: $${yv}=\\frac{k}{${px}${sN(-a)}}${sN(b)}$.`,
              `Substitute the coordinates: $${yv}=\\frac{k}{${px}${sN(-a)}}${sN(b)}$.`,
            ),
            S(
              `$\\frac{k}{${px - a}}=${yv - b} \\Rightarrow k=${pN(yv - b)}\\cdot ${pN(px - a)}=${k}$`,
            ),
            T(
              `Grafik — markazi $(${a}; ${b})$ bo'lgan giperbola, asimptotalari $x=${a}$, $y=${b}$.`,
              `График — гипербола с центром $(${a}; ${b})$ и асимптотами $x=${a}$, $y=${b}$.`,
              `The graph is a hyperbola centred at $(${a}, ${b})$ with asymptotes $x=${a}$, $y=${b}$.`,
            ),
          ],
          [
            T(
              `Nuqta grafikda yotadi — $x=${px}$, $y=${yv}$ ni qo'ying: $${yv}=\\frac{k}{${px}${sN(-a)}}${sN(b)}$.`,
              `Точка лежит на графике — подставьте $x=${px}$, $y=${yv}$: $${yv}=\\frac{k}{${px}${sN(-a)}}${sN(b)}$.`,
              `The point is on the graph — substitute $x=${px}$, $y=${yv}$: $${yv}=\\frac{k}{${px}${sN(-a)}}${sN(b)}$.`,
            ),
            T(
              `Ozod hadni chapga o'tkazing: $${yv}${sN(-b)}=\\frac{k}{${px}${sN(-a)}}$.`,
              `Перенесите свободный член влево: $${yv}${sN(-b)}=\\frac{k}{${px}${sN(-a)}}$.`,
              `Move the constant term to the left: $${yv}${sN(-b)}=\\frac{k}{${px}${sN(-a)}}$.`,
            ),
            S(`$k=${pN(yv - b)}\\cdot ${pN(px - a)}$`),
          ],
          `solve(k/(${px}${sN(-a)})${sN(b)}-${pN(yv)},k)[0]`,
        );
      }
      if (kind === 1) {
        // line y = m x + c tangent to y = k/x: c^2 + 4mk = 0
        const s = r.int(1, 6);
        const m = r.pick([-4, -1, 1, 4, -9, 9].filter((v) => Math.abs(v) <= 9));
        const mm = Math.abs(m);
        const root = Math.sqrt(mm);
        // need -m k = (c/2)^2 → choose c = 2 * s * root, k = -(c^2)/(4m)
        const c = 2 * s * root;
        const k = -(c * c) / (4 * m);
        const line = `${cv(m, 'x')}+c`;
        return num(
          T(
            `$y=${line}$ to'g'ri chiziq $y=${kx(k)}$ giperbola bilan yagona umumiy nuqtaga ega. $c$ ning musbat qiymatini toping.`,
            `Прямая $y=${line}$ имеет с гиперболой $y=${kx(k)}$ ровно одну общую точку. Найдите положительное значение $c$.`,
            `The line $y=${line}$ has exactly one common point with the hyperbola $y=${kx(k)}$. Find the positive value of $c$.`,
          ),
          c,
          [
            T(
              `$${kx(k)}=${line}$ $\\Rightarrow$ $${poly([m, 'x^2'], [1, 'cx'], [-k, ''])}=0$ ($x\\ne0$).`,
              `$${kx(k)}=${line}$ $\\Rightarrow$ $${poly([m, 'x^2'], [1, 'cx'], [-k, ''])}=0$ ($x\\ne0$).`,
              `$${kx(k)}=${line}$ $\\Rightarrow$ $${poly([m, 'x^2'], [1, 'cx'], [-k, ''])}=0$ ($x\\ne0$).`,
            ),
            T(
              `Yagona ildiz — diskriminant nolga teng: $c^2-4\\cdot ${pN(m)}\\cdot ${pN(-k)}=c^2-${c * c}=0$.`,
              `Единственный корень — дискриминант равен нулю: $c^2-4\\cdot ${pN(m)}\\cdot ${pN(-k)}=c^2-${c * c}=0$.`,
              `A single root means a zero discriminant: $c^2-4\\cdot ${pN(m)}\\cdot ${pN(-k)}=c^2-${c * c}=0$.`,
            ),
            T(
              `$c=\\pm${c}$, musbati $c=${c}$ (ildiz $x\\ne0$, chunki $k\\ne0$).`,
              `$c=\\pm${c}$, положительное $c=${c}$ (корень $x\\ne0$, так как $k\\ne0$).`,
              `$c=\\pm${c}$, the positive one is $c=${c}$ (the root is non-zero since $k\\ne0$).`,
            ),
          ],
          [
            T(
              `Umumiy nuqtalar — $${kx(k)}=${line}$ tenglamaning yechimlari.`,
              `Общие точки — решения уравнения $${kx(k)}=${line}$.`,
              `The common points are the solutions of $${kx(k)}=${line}$.`,
            ),
            T(
              `$x$ ga ko'paytiring: $${poly([m, 'x^2'], [1, 'cx'], [-k, ''])}=0$ — yagona ildiz uchun diskriminant nolga teng.`,
              `Умножьте на $x$: $${poly([m, 'x^2'], [1, 'cx'], [-k, ''])}=0$ — для единственного корня дискриминант равен нулю.`,
              `Multiply by $x$: $${poly([m, 'x^2'], [1, 'cx'], [-k, ''])}=0$ — a single root needs a zero discriminant.`,
            ),
            S(`$D=c^2-4\\cdot ${pN(m)}\\cdot ${pN(-k)}=c^2-${c * c}$`),
          ],
          `Max(*solve(c**2-4*${pN(m)}*${pN(-k)},c))`,
        );
      }
      for (;;) {
        const k = r.pick([6, 8, 12, 18, 24, 30, 36, -6, -8, -12, -18, -24]);
        const ds = divisorsOf(k).filter((d) => d > 0);
        const x1 = r.pick(ds);
        const x2 = r.pick(ds);
        if (x1 === x2) continue;
        const y1 = k / x1;
        const y2 = k / x2;
        const area2 = Math.abs(x1 * y2 - x2 * y1);
        return num(
          T(
            `$A$ va $B$ nuqtalar $y=${kx(k)}$ grafigida yotadi, ularning abssissalari $${x1}$ va $${x2}$. $O$ — koordinatalar boshi. $OAB$ uchburchak yuzini toping.`,
            `Точки $A$ и $B$ лежат на графике $y=${kx(k)}$, их абсциссы $${x1}$ и $${x2}$. $O$ — начало координат. Найдите площадь треугольника $OAB$.`,
            `Points $A$ and $B$ lie on $y=${kx(k)}$ with x-coordinates $${x1}$ and $${x2}$; $O$ is the origin. Find the area of triangle $OAB$.`,
          ),
          area2 / 2,
          [
            T(
              `$A(${x1}; ${y1})$, $B(${x2}; ${y2})$.`,
              `$A(${x1}; ${y1})$, $B(${x2}; ${y2})$.`,
              `$A(${x1}, ${y1})$, $B(${x2}, ${y2})$.`,
            ),
            T(
              `$S=\\frac12|x_Ay_B-x_By_A|=\\frac12|${x1}\\cdot ${pN(y2)}-${x2}\\cdot ${pN(y1)}|$.`,
              `$S=\\frac12|x_Ay_B-x_By_A|=\\frac12|${x1}\\cdot ${pN(y2)}-${x2}\\cdot ${pN(y1)}|$.`,
              `$S=\\frac12|x_Ay_B-x_By_A|=\\frac12|${x1}\\cdot ${pN(y2)}-${x2}\\cdot ${pN(y1)}|$.`,
            ),
            S(`$S=\\frac12\\cdot ${area2}=${frac(area2, 2)}$`),
          ],
          [
            T(
              `Avval ordinatalarni toping: $y_A=\\frac{${k}}{${x1}}$, $y_B=\\frac{${k}}{${x2}}$.`,
              `Сначала найдите ординаты: $y_A=\\frac{${k}}{${x1}}$, $y_B=\\frac{${k}}{${x2}}$.`,
              `First find the ordinates: $y_A=\\frac{${k}}{${x1}}$, $y_B=\\frac{${k}}{${x2}}$.`,
            ),
            T(
              `Uchi koordinatalar boshida bo'lgan uchburchak yuzi: $S=\\frac12|x_Ay_B-x_By_A|$, $x_A=${x1}$, $x_B=${x2}$.`,
              `Площадь треугольника с вершиной в начале координат: $S=\\frac12|x_Ay_B-x_By_A|$, $x_A=${x1}$, $x_B=${x2}$.`,
              `A triangle with a vertex at the origin has area $S=\\frac12|x_Ay_B-x_By_A|$ with $x_A=${x1}$, $x_B=${x2}$.`,
            ),
            T(
              `$A(${x1}; ${y1})$, $B(${x2}; ${y2})$: $S=\\frac12|${x1}\\cdot ${pN(y2)}-${x2}\\cdot ${pN(y1)}|$.`,
              `$A(${x1}; ${y1})$, $B(${x2}; ${y2})$: $S=\\frac12|${x1}\\cdot ${pN(y2)}-${x2}\\cdot ${pN(y1)}|$.`,
              `$A(${x1}, ${y1})$, $B(${x2}, ${y2})$: $S=\\frac12|${x1}\\cdot ${pN(y2)}-${x2}\\cdot ${pN(y1)}|$.`,
            ),
          ],
          `Abs(${x1}*Rational(${k},${x2})-${x2}*Rational(${k},${x1}))/2`,
          fracPlain(area2, 2),
        );
      }
    },
  },
};

export const dts7_8Skills: SkillDef[] = [triangleIneq, modulus, inverseVariation];
