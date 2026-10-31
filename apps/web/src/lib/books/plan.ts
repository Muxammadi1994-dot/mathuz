/**
 * Lesson-plan detection for uploaded textbooks (pure, unit-tested).
 * 1) Table of contents ("Mundarija", "Содержание", "Contents" …) → entries with printed page numbers,
 *    mapped to PDF pages by locating each title in the body (page-number offset).
 * 2) Otherwise headings at the top of pages ("§ 5.", "12-mavzu", "Тема 3", "Lesson 4", "Chapter 2" …).
 * 3) Otherwise fixed-size chunks.
 */
export interface PlanEntry {
  title: string;
  pageFrom: number;
  pageTo: number;
  objectives: string[];
}

export interface DetectedPlan {
  source: 'toc' | 'headings' | 'chunks';
  lessons: PlanEntry[];
}

const TOC_KEYWORDS = /(mundarija|мундарижа|содержание|оглавление|contents|table of contents)/i;
const TOC_LINE = /^(.{3,140}?)[\s.·…_-]{2,}(\d{1,4})\s*$/;
const TOC_LINE_LOOSE = /^((?:§\s*)?\d+(?:\.\d+)*[.)]?\s+.{3,140}?)\s+(\d{1,4})\s*$/;
const HEADING =
  /^\s*(§\s*\d+[.)]?\s*.+|\d+\s*[-–]\s*(?:mavzu|dars)\b.*|(?:mavzu|тема|урок|lesson|chapter|глава|bob)\s*\d+[.:)]?\s*.*)$/i;

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

function cleanTitle(t: string) {
  return t
    .replace(/[.·…_\s-]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Parses TOC lines from the first/last pages. Returns entries with printed page numbers. */
export function parseToc(pages: string[]): { title: string; printed: number }[] {
  const candidates = [
    ...pages.slice(0, 12).map((t, i) => [t, i] as const),
    ...pages.slice(-8).map((t, i) => [t, pages.length - 8 + i] as const),
  ];
  let best: { title: string; printed: number }[] = [];
  for (const [text] of candidates) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const entries = lines
      .map((l) => TOC_LINE.exec(l) ?? TOC_LINE_LOOSE.exec(l))
      .filter((m): m is RegExpExecArray => !!m)
      .map((m) => ({ title: cleanTitle(m[1]!), printed: Number(m[2]) }))
      .filter((e) => e.title.length >= 3 && !/^\d+$/.test(e.title));
    const keyword = TOC_KEYWORDS.test(text);
    if (entries.length >= (keyword ? 3 : 6) && entries.length > best.length) best = entries;
  }
  // keep a non-decreasing sequence of page numbers (drop noise)
  const out: typeof best = [];
  for (const e of best) if (!out.length || e.printed >= out[out.length - 1]!.printed) out.push(e);
  return out;
}

/** Finds the PDF page (1-based) where a title appears as a line, searching after `from`. */
function locate(pages: string[], title: string, from: number): number | null {
  const key = norm(title).slice(0, 40);
  if (key.length < 4) return null;
  for (let i = from; i < pages.length; i++) {
    const lines = pages[i]!.split(/\r?\n/).slice(0, 12).map(norm);
    if (lines.some((l) => l.includes(key))) return i + 1;
  }
  return null;
}

/** Most common offset between printed page numbers and real PDF pages. */
export function pageOffset(
  pages: string[],
  toc: { title: string; printed: number }[],
  tocPage: number,
): number {
  const counts = new Map<number, number>();
  for (const e of toc.slice(0, 15)) {
    const real = locate(pages, e.title, tocPage + 1);
    if (real) counts.set(real - e.printed, (counts.get(real - e.printed) ?? 0) + 1);
  }
  let best = 0;
  let n = 0;
  for (const [off, c] of counts) if (c > n) [best, n] = [off, c];
  return best;
}

function rangesFromStarts(
  starts: { title: string; page: number }[],
  pageCount: number,
): PlanEntry[] {
  const sorted = starts.filter((s) => s.page >= 1 && s.page <= pageCount);
  return sorted.map((s, i) => ({
    title: s.title,
    pageFrom: s.page,
    pageTo: Math.max(s.page, Math.min(pageCount, (sorted[i + 1]?.page ?? pageCount + 1) - 1)),
    objectives: [],
  }));
}

export function detectPlan(pages: string[], chunkSize = 4): DetectedPlan {
  const pageCount = pages.length;
  const toc = parseToc(pages);
  if (toc.length >= 3) {
    const tocPage = Math.max(
      0,
      pages.findIndex((p) => TOC_KEYWORDS.test(p)),
    );
    const off = pageOffset(pages, toc, tocPage);
    return {
      source: 'toc',
      lessons: rangesFromStarts(
        toc.map((e) => ({ title: e.title, page: e.printed + off })),
        pageCount,
      ),
    };
  }
  const headings: { title: string; page: number }[] = [];
  pages.forEach((text, i) => {
    const top = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 4);
    const h = top.find((l) => HEADING.test(l) && l.length <= 140);
    if (h) headings.push({ title: cleanTitle(h), page: i + 1 });
  });
  if (headings.length >= 2)
    return { source: 'headings', lessons: rangesFromStarts(headings, pageCount) };
  const lessons: PlanEntry[] = [];
  for (let p = 1; p <= pageCount; p += chunkSize) {
    const first = pages[p - 1]
      ?.split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.length > 3 && l.length < 100);
    lessons.push({
      title: first ? cleanTitle(first) : `${p}–${Math.min(pageCount, p + chunkSize - 1)}`,
      pageFrom: p,
      pageTo: Math.min(pageCount, p + chunkSize - 1),
      objectives: [],
    });
  }
  return { source: 'chunks', lessons };
}

/** Pages with (almost) no text → the PDF is probably scanned and needs OCR. */
export function looksScanned(pages: string[]): boolean {
  if (pages.length === 0) return true;
  const empty = pages.filter((p) => p.replace(/\s/g, '').length < 30).length;
  return empty / pages.length > 0.6;
}
