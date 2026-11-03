import { describe, expect, it } from 'vitest';
import {
  MockProvider,
  mockRemedial,
  remedialSchema,
  writeRemedial,
  workPhotoReviewSchema,
} from '../src';
import { reviewWorkPhoto } from '../src/features/whiteboard';

const check = {
  question: '$2+3=$?',
  choices: ['$6$', '$5$'],
  answerIndex: 1,
  explanation: '$2+3=5$',
};

describe('adaptive detour and notebook photo', () => {
  it('the demo detour starts a new board page and ends with a check', async () => {
    const input = { locale: 'uz' as const, lessonTitle: 'L', context: 'c', check, picked: 0 };
    const r = await writeRemedial(new MockProvider(), input, () => mockRemedial(input));
    const d = remedialSchema.parse(r.data);
    expect(d.steps[0]!.board[0]).toEqual({ type: 'newPage' });
    expect(d.steps.at(-1)!.check?.answerIndex).toBe(1);
  });

  it('the demo photo review is schema-valid', async () => {
    const r = await reviewWorkPhoto(new MockProvider(), {
      locale: 'ru',
      imageBase64: 'AAAA',
      mediaType: 'image/jpeg',
      problem: '2x=6',
      answer: '3',
    });
    expect(workPhotoReviewSchema.parse(r.data).verdict).toBe('partial');
  });
});
