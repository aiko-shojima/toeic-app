import { useState } from 'react';
import data from './questions.json';
import { accuracy, reviewList, type Question } from './logic';
import { load, save } from './storage';

const all = data as Question[];

export default function App() {
  const [attempts, setAttempts] = useState(load);
  const [queue, setQueue] = useState<Question[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [start, setStart] = useState(0);
  const q = queue[i];
  const review = reviewList(all, attempts);

  const begin = (list: Question[]) => { setQueue(list); setI(0); setPicked(null); setStart(Date.now()); };
  const answer = (n: number) => {
    const next = [...attempts, { questionId: q.id, correct: n === q.answerIndex, seconds: (Date.now() - start) / 1000, answeredAt: new Date().toISOString() }];
    setPicked(n); setAttempts(next); save(next);
  };

  if (!q) return (
    <main>
      <h1>Part5 文法ドリル</h1>
      <p>解答数 {attempts.length}、正答率 {accuracy(attempts) ?? '-'}%</p>
      <button onClick={() => begin(all)}>全{all.length}問を解く</button>
      <button disabled={!review.length} onClick={() => begin(review)}>間違えた{review.length}問を復習する</button>
    </main>
  );
  return (
    <main>
      <p>{i + 1} / {queue.length}({q.category})</p>
      <h2 lang="en">{q.text}</h2>
      {q.choices.map((c, n) => (
        <button key={c} className={picked === null ? '' : n === q.answerIndex ? 'ok' : n === picked ? 'ng' : ''}
          disabled={picked !== null} onClick={() => answer(n)}>
          <span className="mark">{'ABCD'[n]}</span>{c}
        </button>
      ))}
      {picked !== null && (
        <section aria-live="polite">
          <p><strong>{picked === q.answerIndex ? '正解' : '不正解'}</strong> {q.explanation}</p>
          <button onClick={() => { setI(i + 1); setPicked(null); setStart(Date.now()); }}>
            {i + 1 < queue.length ? '次の問題へ' : '結果を見る'}
          </button>
        </section>
      )}
    </main>
  );
}
