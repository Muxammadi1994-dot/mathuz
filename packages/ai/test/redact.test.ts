import { describe, expect, it } from 'vitest';
import { MockProvider } from '../src/mock-provider';
import { lessonChat, socraticReply } from '../src/features/tutor';
import { redact } from '../src/redact';
import type { AiProvider, StreamRequest, StructuredRequest } from '../src/types';

describe('contact details never reach the AI provider', () => {
  it('removes phones, e-mails and cards', () => {
    expect(redact('raqamim +998 90 123-45-67, yoki 998901234567')).toBe(
      'raqamim [phone], yoki [phone]',
    );
    expect(redact('telefon: 90 123 45 67.')).toBe('telefon: [phone].');
    expect(redact('(93) 123-45-67 ga yozing')).toBe('[phone] ga yozing');
    expect(redact('ali.vali@mail.uz ga yozing')).toBe('[e-mail] ga yozing');
    expect(redact('karta 8600 1234 5678 9012')).toBe('karta [card]');
  });

  it('leaves mathematics alone', () => {
    for (const s of [
      '$2x + 998 = 1000$, $x = 1$',
      '12 345 67 89',
      '99 - 123 - 45 - 67',
      '$90-123-45-67=-145$',
      '123456789012345678',
      '998 901 234 567 sonini yaxlitlang',
      '$998901234567 \\cdot 2$',
      '3,14159265 va 0.998901234567',
      '1998 yil, 2026-12-26',
      '$f(90) = 123$',
    ])
      expect(redact(s), s).toBe(s);
  });

  it('is applied to what the student typed', async () => {
    const seen: string[] = [];
    const mock = new MockProvider();
    const spy = {
      stream: (r: StreamRequest) => (seen.push(JSON.stringify(r)), mock.stream(r)),
      structured: (r: StructuredRequest<unknown>) => (
        seen.push(JSON.stringify(r)),
        mock.structured(r)
      ),
    } as unknown as AiProvider;
    lessonChat(spy, {
      locale: 'uz',
      topicTitle: 'T',
      lessonContext: 'C',
      history: [{ role: 'user', content: 'a@b.uz' }],
      question: 'telefonim 90 123 45 67',
    });
    await socraticReply(spy, {
      locale: 'uz',
      stem: '1+1',
      correctAnswer: '2',
      solutionSteps: [],
      hints: ['?'],
      studentAnswer: '+998901234567',
      attemptNo: 1,
      history: [],
    } as never);
    expect(seen).toHaveLength(2);
    expect(seen.join()).not.toMatch(/a@b\.uz|123 45 67|998901234567/);
  });
});
