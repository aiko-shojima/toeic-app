# 設計(How)
- React + TypeScript + Vite、サーバーなし
- 画面(App.tsx)→ ロジック(logic.ts)→ データ(questions.json / storage.ts)
- 記録: localStorage `{version:1, attempts:[...]}`
- 復習対象: 直近の解答が不正解の問題
- テスト: Vitest。公開: GitHub Actions → GitHub Pages
