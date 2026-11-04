import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { AiRefusalError, getAiProvider, lessonChat, type Locale } from '@mathuz/ai';
import { getCurrentUser } from '@/lib/auth/session';
import { AiLimitError, assertWithinLimit, recordUsage } from '@/lib/ai/usage';
import { loadStage, stageContext } from '@/lib/services/stage';
import { textStream } from '@/lib/ai/stream';
import '@/lib/services/courses';
import '@/lib/services/concept-lessons';

export const dynamic = 'force-dynamic';

const schema = z.object({
  source: z.object({ kind: z.enum(['topic', 'course', 'concept']), id: z.string().min(1) }),
  step: z.number().int().min(0),
  question: z.string().trim().min(1).max(1000),
  locale: z.enum(['uz', 'ru', 'en']),
});

/** The student interrupts the board lesson with a question; the answer streams back in the lesson's context. */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  const { source, step, question, locale } = parsed.data;
  try {
    await assertWithinLimit(user.id);
  } catch (e) {
    if (e instanceof AiLimitError)
      return NextResponse.json(
        { error: 'limit', limit: e.limit, reason: e.reason },
        { status: 429 },
      );
    throw e;
  }
  const lesson = await loadStage(source, locale as Locale, user.id);
  if (!lesson) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  async function* run(): AsyncGenerator<string> {
    try {
      for await (const ev of lessonChat(getAiProvider(), {
        locale: locale as Locale,
        topicTitle: lesson!.title,
        lessonContext: stageContext(lesson!, step),
        history: [],
        question,
      })) {
        if (ev.type === 'text') yield ev.text;
        else await recordUsage(user!.id, ev.usage);
      }
    } catch (e) {
      if (!(e instanceof AiRefusalError)) throw e;
      yield ' …';
    }
  }
  return textStream(run());
}
