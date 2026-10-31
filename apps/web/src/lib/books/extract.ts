import { extractText, getDocumentProxy } from 'unpdf';

/** Extracts text per page (1 string per page). Lines are kept so headings/TOC lines can be detected. */
export async function extractPages(pdf: Uint8Array): Promise<string[]> {
  const doc = await getDocumentProxy(new Uint8Array(pdf));
  const out: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    // rebuild lines from text items using their vertical position
    let lastY: number | null = null;
    let line = '';
    const lines: string[] = [];
    for (const item of content.items as { str: string; transform: number[]; hasEOL?: boolean }[]) {
      const y = Math.round(item.transform[5] ?? 0);
      if (lastY !== null && Math.abs(y - lastY) > 2) {
        lines.push(line.trim());
        line = '';
      }
      line += item.str + (item.hasEOL ? '\n' : '');
      lastY = y;
    }
    if (line.trim()) lines.push(line.trim());
    out.push(lines.join('\n').replace(/\n{3,}/g, '\n\n'));
  }
  return out;
}

export { extractText };
