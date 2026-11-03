import { expect, test } from '@playwright/test';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { login } from './helpers';

async function textbook(): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const page = (lines: string[]) => {
    const p = pdf.addPage([420, 595]);
    lines.forEach((l, i) => p.drawText(l, { x: 40, y: 540 - i * 22, size: 13, font }));
  };
  page(['Geometriya 9', 'Darslik']);
  page([
    'Mundarija',
    '1. Vektorlar ........ 1',
    '2. Vektorlarni qo`shish ........ 3',
    '3. Skalyar ko`paytma ........ 5',
  ]);
  page(['1. Vektorlar', 'Vektor - yo`nalishga ega kesma. Uning uzunligi va yo`nalishi bor.']);
  page([
    'Vektorlar haqida davomi va misollar.',
    'Mashqlar',
    '1) AB vektorning uzunligini toping.',
    '2) Ikki vektor qachon teng bo`ladi?',
  ]);
  page(['2. Vektorlarni qo`shish', 'Uchburchak qoidasi va parallelogramm qoidasi.']);
  page(['Qo`shishga doir mashqlar.']);
  page(['3. Skalyar ko`paytma', 'a*b = |a||b|cos(phi) formulasi.']);
  return Buffer.from(await pdf.save());
}

test('admin uploads a textbook: the TOC becomes the plan, a course is created and lessons use the book text', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1366, height: 900 });
  await login(page, 'admin@onlinemath.uz', 'uz');
  await page.goto('/uz/admin/books');
  await page.getByTestId('book-file').setInputFiles({
    name: 'geometriya-9.pdf',
    mimeType: 'application/pdf',
    buffer: await textbook(),
  });
  await page.locator('#b-title').fill(`Geometriya 9 ${Date.now()}`);
  await page.getByTestId('book-upload').click();
  await expect(page.getByTestId('book-status')).toHaveText('Tahlil qilindi', { timeout: 30_000 });
  await expect(page.getByTestId('plan-source')).toContainText('mundarija');
  await expect(page.getByTestId('book-plan').locator('li')).toHaveCount(3);
  await expect(page.getByTestId('book-plan').locator('li').first()).toContainText('3–4');
  // the book is mapped onto the knowledge base: "1. Vektorlar" → the existing grade-9 concept (no copy)
  await expect(page.getByTestId('book-concepts')).toContainText('Vektorlar', { timeout: 30_000 });
  // lessons 1–2 both teach vectors → one link spanning their pages
  await expect(
    page.getByTestId('book-concepts').locator('a[href$="/admin/kb/g9-vectors"]'),
  ).toHaveCount(1);

  // …and it learns how the book teaches them (methodology for the AI teacher)
  await expect(page.getByTestId('book-methods')).not.toContainText(' 0 ', { timeout: 30_000 });

  // every exercise gets a full worked solution (demo mode: the exercises are found, solutions are placeholders)
  await page.getByTestId('book-solve').click();
  await expect(page.getByTestId('book-solved')).toContainText('2 ta masala', { timeout: 30_000 });
  await page.getByTestId('book-solutions-link').click();
  await expect(page.getByTestId('book-problem')).toHaveCount(2);
  await expect(page.getByTestId('book-problem').first()).toContainText('AB vektorning uzunligini');
  await page.getByTestId('book-solution').first().locator('summary').click();
  await expect(page.getByTestId('book-solution').first()).toContainText('Javob');
  await page.goBack();

  await page.getByTestId('book-create-course').click();
  await expect(page.getByTestId('plan-list').locator('li')).toHaveCount(3);
  await page.getByTestId('plan-list').locator('li').first().getByRole('link').click();
  await expect(page.getByTestId('stage-material')).toContainText('yo`nalishga ega kesma', {
    timeout: 90_000,
  });
  // the lesson links to its pages' worked solutions
  await page.getByTestId('lesson-solutions').click();
  await expect(page.getByTestId('book-problem')).toHaveCount(2);
});
