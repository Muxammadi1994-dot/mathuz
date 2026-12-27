import 'server-only';
import {
  AiRefusalError,
  getAiProvider,
  mockSocratic,
  socraticReply,
  type AiMessage,
  type Locale,
} from '@mathuz/ai';
import { db } from '../db';
import { assertWithinLimit, recordUsage } from '../ai/usage';
import { loc, locList } from '../utils';
import { attemptsSoFar, displayAnswer, stemWithFigure } from './practice';

/** Socratic guidance after a wrong answer (SPEC 5.2). Conversation is stored per question. */
export async function socraticHelp(opts: {
  userId: string;
  questionId: string;
  studentAnswer: string;
  locale: Locale;
}) {
  await assertWithinLimit(opts.userId);
  const q = await db.question.findUniqueOrThrow({ where: { id: opts.questionId } });
  const attemptNo = Math.max(1, await attemptsSoFar(opts.userId, q.id));
  const conv =
    (await db.aiConversation.findFirst({
      where: { userId: opts.userId, kind: 'practice', contextId: q.id },
      orderBy: { createdAt: 'desc' },
    })) ??
    (await db.aiConversation.create({
      data: { userId: opts.userId, kind: 'practice', contextId: q.id },
    }));
  const past = await db.aiMessage.findMany({
    where: { conversationId: conv.id },
    orderBy: { createdAt: 'asc' },
    take: 10,
  });
  const history: AiMessage[] = past.map((m) => ({
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }));
  const input = {
    locale: opts.locale,
    stem: stemWithFigure(q, opts.locale),
    correctAnswer: displayAnswer(q, opts.locale),
    solutionSteps: locList(q.solutionSteps, opts.locale),
    hints: ((q.hints as unknown[]) ?? []).map((h) => loc(h, opts.locale)),
    studentAnswer: opts.studentAnswer,
    attemptNo,
    history,
  };
  let message: string;
  let errorType: string;
  try {
    const res = await socraticReply(getAiProvider(), input);
    await recordUsage(opts.userId, res.usage);
    message = res.data.message;
    errorType = res.data.errorType;
  } catch (e) {
    if (!(e instanceof AiRefusalError)) throw e;
    ({ message, errorType } = mockSocratic(input));
  }
  await db.aiMessage.createMany({
    data: [
      { conversationId: conv.id, role: 'user', content: `Answer: ${opts.studentAnswer}` },
      { conversationId: conv.id, role: 'assistant', content: message },
    ],
  });
  return { message, errorType };
}
