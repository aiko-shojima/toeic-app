# TOEIC Part5 ドリル

短い空き時間にTOEIC Part5の文法問題を解き、間違えた問題を効率的に復習するためのブラウザアプリです。React + TypeScript + Viteで構成され、サーバーやログインを必要としません。

## 主な機能

- 全問題または復習対象のみを出題
- 解答後に正誤と解説を表示
- 解答数と正答率を表示
- ブラウザのローカルストレージに学習記録を保存
- 直近の解答が不正解の問題だけを復習対象として抽出
- 正解すると復習リストから外れる

## 動作環境

- Node.js 20以上
- npm

## セットアップ

```bash
npm install
npm run dev
```

Viteが表示するURL（通常は `http://localhost:5173`）をブラウザで開いてください。

## コマンド

| コマンド | 説明 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm test` | Vitestでテストを実行 |
| `npm run build` | TypeScriptの型チェックと本番ビルドを実行 |

テストは `src/logic.test.ts`、本番ビルドの出力先は `dist/`です。

## 利用方法

1. 「全N問を解く」を押して問題を開始します。
2. 選択肢を押すと正誤と解説が表示されます。
3. 「次の問題へ」で次の問題に進みます。
4. 復習対象がある場合は、「間違えたN問を復習する」で復習を開始できます。

学習記録はブラウザごとに保存されます。ブラウザの保存データを削除すると記録も消えます。

## 技術構成

- React 18
- TypeScript 5
- Vite 5
- Vitest 2

## ディレクトリ構成

```text
src/
├── App.tsx          # 画面と出題フロー
├── logic.ts         # 正答率・復習リストのロジック
├── logic.test.ts    # ロジックのテスト
├── storage.ts       # localStorageへの保存・読み込み
├── questions.json   # 問題データ
├── main.tsx         # Reactエントリーポイント
└── style.css        # スタイル
```

## 問題データの追加

問題は `src/questions.json` に追加します。各問題は以下の形式です。

```json
{
  "id": "p5-006",
  "part": 5,
  "category": "品詞",
  "text": "問題文",
  "choices": ["選択肢A", "選択肢B", "選択肢C", "選択肢D"],
  "answerIndex": 1,
  "explanation": "解説"
}
```

- `id`：問題ごとの一意な識別子
- `answerIndex`：正解選択肢のインデックス（0〜3）
- `choices`：4つの選択肢
- `explanation`：解答後に表示する解説

## 学習記録の保存形式

学習記録はlocalStorageの `toeic-records` キーに保存されます。

```json
{
  "version": 1,
  "attempts": [
    {
      "questionId": "p5-001",
      "correct": true,
      "seconds": 12.5,
      "answeredAt": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

復習対象は各問題について直近の解答が不正解であるものです。正解すると復習リストから外れます。

## ビルドと公開

```bash
npm run build
```

`dist/`に生成された静的ファイルを任意の静的ホスティング先へ配置できます。Viteの設定では相対パスを使用しているため、サブディレクトリへの配置にも対応します。