import type { Attempt } from './logic';
const KEY = 'toeic-records';
export function load(): Attempt[] {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return d?.version === 1 ? d.attempts : [];
  } catch { return []; }
}
export function save(attempts: Attempt[]) {
  try { localStorage.setItem(KEY, JSON.stringify({ version: 1, attempts })); } catch { /* 保存できない環境 */ }
}
