# Uranai Daily (বেসিক ভার্সন): বাংলা গাইড

এই ভার্সনে Docker নেই, আর কোড যতটা সম্ভব সহজ রাখা হয়েছে। Zod, test, CI, ইংরেজি ভাষা বা controller/service-এর মতো আলাদা layer নেই। শুধু Express-এর route, `pg` দিয়ে সরাসরি SQL, আর React-এর `useState` ও `useEffect`।

---

## ১. যা ইনস্টল করতে হবে

1. **Node.js 22 বা নতুন:** nodejs.org থেকে LTS ভার্সন নামান
2. **PostgreSQL:** postgresql.org/download থেকে Windows বা Mac-এর installer নামান। ইনস্টলের সময় **pgAdmin**-ও সাথে আসে। যে password দেবেন সেটা মনে রাখবেন, কারণ এটা `postgres` ইউজারের password।
3. **VS Code** আর **Git**

> PostgreSQL ইনস্টল করতে না চাইলে লোকালেও **Neon** (ফ্রি ক্লাউড DB) ব্যবহার করতে পারেন। নিচে ধাপ ৩-এ "Neon দিয়ে" অংশটা দেখুন।

---

## ২. Database বানানো (pgAdmin দিয়ে)

1. pgAdmin খুলুন। বাঁ দিকে **Servers → PostgreSQL** চাপলে password চাইবে।
2. **Databases**-এ রাইট ক্লিক করে **Create → Database…** বাছুন। নাম দিন `uranai`, তারপর **Save**।
3. `uranai` ডাটাবেসে রাইট ক্লিক করে **Query Tool** খুলুন।
4. `server/schema.sql` ফাইলের পুরো লেখা কপি করে পেস্ট করুন, তারপর ▶ (Execute) চাপুন।
5. **Schemas → public → Tables**-এ `omikuji_draws` দেখা গেলে টেবিল তৈরি হয়ে গেছে।

---

## ৩. Backend চালানো

```bash
cd uranai-daily/server
npm install
```

`.env.example` ফাইলটা কপি করে নাম দিন `.env`। তারপর ভেতরের লেখা নিজের তথ্য দিয়ে বদলান:

```
PORT=5000
DATABASE_URL=postgres://postgres:আপনার-password@localhost:5432/uranai
CLIENT_URL=
```

```bash
npm run dev
```

`Server running on http://localhost:5000` লেখা এলে ব্রাউজারে `http://localhost:5000/api/ranking` খুলুন। JSON দেখা গেলে সব ঠিক আছে।

**Neon দিয়ে চালাতে চাইলে:** neon.tech-এ প্রজেক্ট বানিয়ে SQL Editor-এ `schema.sql` চালান। তারপর `.env`-এর `DATABASE_URL`-এ Neon-এর connection string বসান।

---

## ৪. Frontend চালানো (আরেকটা টার্মিনালে)

```bash
cd uranai-daily/client
npm install
npm run dev
```

ব্রাউজারে `http://localhost:5173` খুলুন। backend যদি 5000 ছাড়া অন্য পোর্টে চলে, তাহলে `client/.env` ফাইলে `VITE_API_URL=http://localhost:পোর্ট` লিখে দিন।

---

## ৫. Deploy (Vercel + Neon, সব ফ্রি)

1. **GitHub:** নতুন repo বানিয়ে push করুন
   ```bash
   cd uranai-daily
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/<username>/uranai-daily.git
   git push -u origin main
   ```
2. **Neon:** প্রজেক্ট বানান, SQL Editor-এ `server/schema.sql` চালান, তারপর connection string কপি করুন।
3. **Vercel, backend:** **Add New → Project** থেকে repo import করুন। Root Directory দিন `server`, আর Environment Variables-এ `DATABASE_URL` = Neon-এর connection string। তারপর **Deploy**। শেষ হলে `<URL>/api/ranking` খুলে দেখুন JSON আসছে কি না।
4. **Vercel, frontend:** আবার একই repo import করুন। Root Directory দিন `client`, আর Environment Variables-এ `VITE_API_URL` = backend-এর URL (শেষে `/` ছাড়া)। তারপর **Deploy**। **এই URL-টাই আপনার live লিংক।**
5. **নিরাপত্তা:** backend প্রজেক্টে `CLIENT_URL` = frontend-এর URL যোগ করে **Redeploy** করুন।

---

## ৬. প্রতিটা ফাইলের কাজ

### Backend (`server/`)

| ফাইল | কাজ |
| --- | --- |
| `schema.sql` | টেবিল তৈরি। `UNIQUE (visitor_id, draw_date)` থাকায় একজন দিনে একবারই টানতে পারে |
| `src/server.ts` | লোকালে সার্ভার চালু করে (`app.listen`) |
| `src/app.ts` | Express app: cors, json, route আর 404। Vercel এই ফাইলটা ব্যবহার করে |
| `src/db.ts` | PostgreSQL-এর সাথে connection (`Pool`) |
| `src/data.ts` | স্থির ডেটা: ১২ রাশি, lucky color আর item, মেসেজ, おみくじ-র ৬টা ফল |
| `src/fortune.ts` | মূল লজিক (নিচে বিস্তারিত) |
| `src/routes/ranking.ts` | `GET /api/ranking` আর `GET /api/ranking/sign` |
| `src/routes/omikuji.ts` | `GET /api/omikuji` আর `POST /api/omikuji` |

**`fortune.ts`-এর ফাংশনগুলো:**
- `todayInJapan()`: জাপানের আজকের তারিখ দেয়, যেমন `"2026-12-01"`
- `getSign(birthday)`: জন্মতারিখের `"MM-DD"` অংশটা রাশির শুরুর তারিখের সাথে string হিসেবে তুলনা করে। যেমন `"04-05" >= "03-21"` হলে মেষ (おひつじ座)
- `createRandom(seed)`: একটা সহজ random generator। একই seed দিলে সবসময় একই সংখ্যার সিরিজ দেয়
- `getRanking(date)`: `"2026-12-01"`-কে `20261201` সংখ্যা বানিয়ে seed হিসেবে নেয়। প্রতিটা রাশিকে একটা random score দেয়, তারপর বড় থেকে ছোট ক্রমে সাজায়
- `drawFortune()`: `Math.random() * 100` দিয়ে একটা সংখ্যা নেয়। 10-এর কম হলে 大吉, 30-এর কম হলে 中吉, এভাবে বাকিগুলো

### Frontend (`client/src/`)

| ফাইল | কাজ |
| --- | --- |
| `main.tsx` | শুরুর ফাইল। এখানে router-এ সব পেজ ঠিক করা আছে |
| `api.ts` | type আর backend-কে ডাকার সব `fetch`। おみくじ টানার পর visitorId localStorage-এ সেভ করে |
| `utils.ts` | তারিখ জাপানি রীতিতে দেখানো (`2026年12月1日(火)`), রঙের বিন্দু |
| `components/Layout.tsx` | সব পেজের কমন অংশ: লোগো, মেনু, `<Outlet />`, footer |
| `components/RankingCard.tsx` | একটা রাশির ফল। `big` থাকলে ১-৩ নম্বরের বড় কার্ড, না থাকলে তালিকার সারি |
| `pages/Home.tsx` | `useEffect` দিয়ে র‍্যাংকিং আনে |
| `pages/MySign.tsx` | ফর্ম জমা দিলে রাশি আনে। জন্মতারিখ localStorage-এ মনে রাখে |
| `pages/Omikuji.tsx` | পেজ খুললে আজকের ফল আনে, বাটনে চাপ দিলে টানে, আর শেয়ার লিংক দেখায় |
| `pages/NotFound.tsx` | 404 পেজ |
| `index.css` | রং, ফন্ট, daisyUI থিম, 縦書き আর অ্যানিমেশন |
| `vercel.json` | রিফ্রেশ করলে যাতে 404 না হয় |

---

## ৭. おみくじ যেভাবে কাজ করে

```
"おみくじを引く" ক্লিক
  → POST /api/omikuji (header: X-Visitor-Id, যদি থাকে)
  → সার্ভার: ID না থাকলে নতুন UUID বানায়
  → drawFortune() দিয়ে ফল বের করে
  → INSERT ... ON CONFLICT DO NOTHING
       নতুন row ঢুকেছে  → নতুন ফল পাঠায়
       আগেই আছে        → আগের ফলটাই পাঠায়
  → React: visitorId সেভ করে, তারপর ফল দেখায়
```

---

## ৮. এরপর কী শিখে যোগ করবেন (কোর্সের সাথে মিলিয়ে)

- **Zod:** ইনপুট যাচাই সহজ করতে
- **Test (Vitest):** `getSign` আর `getRanking`-এর test
- **Docker:** কোর্সের Docker মডিউলের পর
- **LINE Bot, AI:** কোর্সের শেষ দিকে
