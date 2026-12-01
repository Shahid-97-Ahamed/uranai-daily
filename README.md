# ⛩ 占いデイリー (Uranai Daily)

日本の朝のテレビ番組のような「今日の12星座ランキング」と、1日1回だけ引ける「おみくじ」のWebアプリです。
A web app with a daily 12-sign zodiac ranking (like Japanese morning TV) and a once-a-day omikuji.

**Demo:** https://your-app.vercel.app <!-- デプロイ後に更新 -->

## 機能 / Features

- **今日のランキング** — 12星座の1〜12位、ラッキーカラー・ラッキーアイテム付き
- **わたしの星座** — 誕生日から星座と今日の運勢を表示
- **おみくじ** — 1日1回だけ引ける。結果はデータベースに保存し、X・LINEでシェアできる

## 技術 / Tech

| | |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router, Tailwind CSS, daisyUI |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL (`pg`) |
| Hosting | Vercel + Neon |

## 工夫した点 / Points

1. **日付を使ったランキング** — 日本時間の日付（例: 20261201）を乱数のシードにしているので、同じ日は全員が同じランキングになり、次の日は自動で変わります。ランキングはデータベースに保存しません。
2. **おみくじは1日1回** — テーブルの `UNIQUE (visitor_id, draw_date)` と `ON CONFLICT DO NOTHING` で、同時にリクエストが来ても1日1件しか保存されません。
3. **ログイン不要** — ランダムなID（UUID）を `localStorage` に保存して、ヘッダーで送ります。
4. **日本時間** — サーバーがどこにあっても `Asia/Tokyo` で日付を計算します。

## API

| Method | URL | 説明 |
| --- | --- | --- |
| GET | `/api/ranking` | 今日のランキング |
| GET | `/api/ranking/sign?birthday=1998-04-05` | 誕生日の星座と今日の結果 |
| GET | `/api/omikuji` | 今日のおみくじ結果 |
| POST | `/api/omikuji` | おみくじを引く |

## 動かし方 / Run locally

PostgreSQLで `uranai` データベースを作り、`server/schema.sql` を実行してから:

```bash
cd server
npm install
cp .env.example .env   # DATABASE_URL を自分の環境に合わせる
npm run dev            # http://localhost:5000

cd client              # 別のターミナルで
npm install
npm run dev            # http://localhost:5173
```

詳しい手順（ベンガル語）: [docs/GUIDE_bn.md](docs/GUIDE_bn.md)
