import { expect, test } from 'vitest';
import { reviewList, type Question } from './logic';
import data from './questions.json';

const qs = data as Question[];
const at = (correct: boolean) => ({ questionId: qs[0].id, correct, seconds: 1, answeredAt: '' });

test('AC3: 不正解は復習に入り、正解すると外れる', () => {
  expect(reviewList(qs, [at(false)])).toHaveLength(1);
  expect(reviewList(qs, [at(false), at(true)])).toHaveLength(0);
});
test('問題データが正しい形式', () => {
  expect(new Set(qs.map(q => q.id)).size).toBe(qs.length);
  for (const q of qs) {
    expect(q.choices).toHaveLength(4);
    expect([0, 1, 2, 3]).toContain(q.answerIndex);
    expect(q.explanation).not.toBe('');
  }
});
