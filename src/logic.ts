export type Question = { id: string; part: number; category: string; text: string; choices: string[]; answerIndex: number; explanation: string };
export type Attempt = { questionId: string; correct: boolean; seconds: number; answeredAt: string };

export function reviewList(questions: Question[], attempts: Attempt[]) {
  const latest = new Map(attempts.map(a => [a.questionId, a.correct]));
  return questions.filter(q => latest.get(q.id) === false);
}
export function accuracy(attempts: Attempt[]) {
  return attempts.length ? Math.round(100 * attempts.filter(a => a.correct).length / attempts.length) : null;
}
