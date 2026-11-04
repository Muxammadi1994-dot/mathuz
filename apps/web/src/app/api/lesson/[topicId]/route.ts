import { NextResponse, type NextRequest } from 'next/server';
import type { Lesson, Locale } from '@mathuz/ai';
import { getCurrentUser } from '@/lib/auth/session';
import { getOrCreateLesson } from '@/lib/services/lessons';
import { AiLimitError } from '@/lib/ai/usage';
import { ndjsonStream } from '@/lib/ai/stream';

export const dynamic = 'force-dynamic';

export type LessonEvent =
  | { type: 'meta'; cached: boolean; variant: number; title: string; basic?: string }
  | { type: 'intro'; text: string }
  | { type: 'step'; index: number; heading: string; text: string }
  | { type: 'example'; index: number; example: Lesson['examples'][number] }
  | { type: 'check'; index: number; check: Lesson['checks'][number] }
  | { type: 'summary'; text: string }
  | { type: 'done' }
  | { type: 'error'; message: string };

/** Streams a (cached or freshly generated) lesson section by section as NDJSON. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ topicId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { topicId } = await params;
  const locale = (
    ['uz', 'ru', 'en'].includes(req.nextUrl.searchParams.get('locale') ?? '')
      ? req.nextUrl.searchParams.get('locale')
      : user.locale
  ) as Locale;
  const variant = Number(req.nextUrl.searchParams.get('variant') ?? 0) || 0;

  let result;
  try {
    result = await getOrCreateLesson({ topicId, locale, variant, userId: user.id });
  } catch (e) {
    if (e instanceof AiLimitError)
      return NextResponse.json(
        { error: 'limit', limit: e.limit, reason: e.reason },
        { status: 429 },
      );
    throw e;
  }
  const { lesson, cached, basic } = result;
  const pause = (ms: number) => new Promise((r) => setTimeout(r, cached ? 0 : ms));

  async function* events(): AsyncGenerator<LessonEvent> {
    yield { type: 'meta', cached, variant, title: lesson.title, basic };
    yield { type: 'intro', text: lesson.intro };
    for (const [index, s] of lesson.steps.entries()) {
      await pause(60);
      yield { type: 'step', index, heading: s.heading, text: s.text };
    }
    for (const [index, example] of lesson.examples.entries())
      yield { type: 'example', index, example };
    for (const [index, check] of lesson.checks.entries()) yield { type: 'check', index, check };
    yield { type: 'summary', text: lesson.summary };
    yield { type: 'done' };
  }
  return ndjsonStream(events(), req.signal);
}
