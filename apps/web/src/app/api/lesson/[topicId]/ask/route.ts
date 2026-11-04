import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getAiProvider, lessonChat, AiRefusalError, type AiMessage, type Locale } from '@mathuz/ai';
import { getCurrentUser } from '@/lib/auth/session';
import { db } from '@/lib/db';
import { AiLimitError, assertWithinLimit, recordUsage } from '@/lib/ai/usage';
import { getOrCreateLesson, lessonToContext } from '@/lib/services/lessons';
import { meteredText, textStream } from '@/lib/ai/stream';

export const dynamic = 'force-dynamic';

const bodySchema = z.object({
  question: z.string().trim().min(1).max(1000),
  locale: z.enum(['uz', 'ru', 'en']),
  variant: z.number().int().min(0).max(3).default(0),
});

/** Answers a student's question inside a lesson, streamed as plain text. History is persisted. */
export async function POST(req: NextRequest, { params }: { params: Promise<{ topicId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  const { topicId } = await params;
  const { question, locale, variant } = parsed.data;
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
  const { lesson } = await getOrCreateLesson({
    topicId,
    locale: locale as Locale,
    variant,
    userId: user.id,
  });

  const conv =
    (await db.aiConversation.findFirst({
      where: { userId: user.id, kind: 'lesson', contextId: topicId },
      orderBy: { createdAt: 'desc' },
    })) ??
    (await db.aiConversation.create({
      data: { userId: user.id, kind: 'lesson', contextId: topicId },
    }));
  const past = await db.aiMessage.findMany({
    where: { conversationId: conv.id },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });
  const history: AiMessage[] = past
    .reverse()
    .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }));
  await db.aiMessage.create({ data: { conversationId: conv.id, role: 'user', content: question } });

  async function* run(): AsyncGenerator<string> {
    let answer = '';
    try {
      const events = lessonChat(getAiProvider(), {
        locale: locale as Locale,
        topicTitle: lesson.title,
        lessonContext: lessonToContext(lesson),
        history,
        question,
      });
      for await (const text of meteredText(events, (u) => recordUsage(user!.id, u))) {
        answer += text;
        yield text;
      }
    } catch (e) {
      if (!(e instanceof AiRefusalError)) throw e;
      answer += ' …';
      yield ' …';
    }
    await db.aiMessage.create({
      data: { conversationId: conv.id, role: 'assistant', content: answer },
    });
  }
  return textStream(run(), req.signal);
}
