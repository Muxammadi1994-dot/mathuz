import { describe, expect, it } from 'vitest';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { detectPlan, looksScanned, parseToc } from '@/lib/books/plan';
import { extractPages } from '@/lib/books/extract';

const body = (title: string) =>
  `${title}\nText about ${title.toLowerCase()} with examples and exercises.`;

describe('plan detection', () => {
  it('uses the table of contents and maps printed pages to PDF pages', () => {
    const pages = [
      'Algebra 10\nTextbook',
      'Mundarija\n1. Natural sonlar ........ 3\n2. Kasrlar ........ 5\n3. Tenglamalar ........ 8\n4. Funksiyalar ........ 10',
      'Kirish',
      body('1. Natural sonlar'), // printed page 3 = PDF page 4 (offset 1)
      'davomi',
      body('2. Kasrlar'),
      'davomi',
      'davomi',
      body('3. Tenglamalar'),
      'davomi',
      body('4. Funksiyalar'),
      'oxiri',
    ];
    const plan = detectPlan(pages);
    expect(plan.source).toBe('toc');
    expect(plan.lessons.map((l) => [l.title, l.pageFrom, l.pageTo])).toEqual([
      ['1. Natural sonlar', 4, 5],
      ['2. Kasrlar', 6, 8],
      ['3. Tenglamalar', 9, 10],
      ['4. Funksiyalar', 11, 12],
    ]);
  });
  it('reads Russian TOCs', () => {
    expect(
      parseToc([
        'Содержание\n§ 1. Векторы ..... 4\n§ 2. Координаты ..... 9\n§ 3. Скалярное произведение ..... 15',
      ]),
    ).toHaveLength(3);
  });
  it('falls back to page headings when there is no TOC', () => {
    const pages = [
      '§ 1. Vektorlar\nmatn',
      'davomi',
      '§ 2. Koordinatalar\nmatn',
      'davomi',
      'davomi',
      '12-mavzu. Skalyar ko‘paytma\nmatn',
    ];
    const plan = detectPlan(pages);
    expect(plan.source).toBe('headings');
    expect(plan.lessons.map((l) => [l.pageFrom, l.pageTo])).toEqual([
      [1, 2],
      [3, 5],
      [6, 6],
    ]);
  });
  it('chunks pages when nothing else is found', () => {
    const plan = detectPlan(
      Array.from({ length: 10 }, (_, i) => `Sahifa matni ${i}`),
      4,
    );
    expect(plan.source).toBe('chunks');
    expect(plan.lessons.map((l) => [l.pageFrom, l.pageTo])).toEqual([
      [1, 4],
      [5, 8],
      [9, 10],
    ]);
  });
  it('detects scanned books', () => {
    expect(looksScanned(['', ' ', 'abc', ''])).toBe(true);
    expect(
      looksScanned([
        'a long enough page of text here for sure',
        'another long enough page of text here',
      ]),
    ).toBe(false);
  });
});

describe('PDF text extraction', () => {
  it('extracts text per page with line breaks', async () => {
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    for (const [a, b] of [
      ['Contents', '1. Vectors ..... 2'],
      ['1. Vectors', 'A vector has length and direction.'],
    ] as [string, string][]) {
      const p = pdf.addPage([400, 400]);
      p.drawText(a, { x: 40, y: 350, size: 14, font });
      p.drawText(b, { x: 40, y: 320, size: 12, font });
    }
    const pages = await extractPages(await pdf.save());
    expect(pages).toHaveLength(2);
    expect(pages[0]).toContain('Contents');
    expect(pages[1]!.split('\n')[0]).toBe('1. Vectors');
  });
});
