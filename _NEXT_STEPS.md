# 🌅 妳起床後的 routine

**狀態**：35 個檔案 ready in `atomly-app/`。**Phase 1 全部完成**（Tier 1 + 2 + 3 full）。
**目標**：3 步驟、~ 30-40 分鐘、deploy 出**功能完整 v0**——含 Counter View、Visualization、Mark toolbar、Inline Quiz、2-tab feed、Sticky pill、PostHog tracking。

---

## 🎯 妳明早會做的 3 件事

| Step | 動作 | 時間 |
|---|---|---|
| 1 | 跑 3 個 SQL migrations 進 Supabase | 7 min |
| 2 | 在 GitHub 建 `atomly-web` repo + 上傳整個 atomly-app/ 內容 | 10 min |
| 3 | Vercel 連結 + 加 8 個 env vars + Deploy | 10 min |

完成後、`atomly-web-xxxxx.vercel.app` 上線、有 5 篇可滑、有 atom 互動、可登入、有分析追蹤的真產品 v0。

---

## Step 1：跑 Supabase Migrations（7 min）

詳細步驟見 [`atomly-app/supabase/README.md`](./supabase/README.md)。

**簡版**：
1. 開 https://supabase.com → 妳的 atomly project → SQL Editor → New query
2. **依序跑 3 個 migrations**（每個都複製整個檔案內容、貼到 SQL Editor、Run）：
   - [`0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql) — 5 表 + RLS + triggers
   - [`0002_seed_golden_samples.sql`](./supabase/migrations/0002_seed_golden_samples.sql) — 5 atoms + 5 pieces
   - [`0003_seed_counter_view_and_viz.sql`](./supabase/migrations/0003_seed_counter_view_and_viz.sql) — Counter View + Visualization 補資料
3. 在 Table Editor 確認看到 5 個表 + atoms/pieces 各 5 筆 ✓

---

## Step 2：上傳到 GitHub（10 min）

### 2a. 建新 repo `atomly-web`

去 https://github.com/new

填：
- **Owner**: `jennifer19970829-source`
- **Repository name**: `atomly-web`
- **Description**: `Atomly — production app (Next.js + Supabase)`
- **Public** ✓
- ☐ **不要**勾 Add README / .gitignore / license

點 **Create repository**

### 2b. 上傳整個資料夾的內容

新 repo 頁面、貼這個 URL：
```
https://github.com/jennifer19970829-source/atomly-web/upload/main
```

⚠️ **關鍵**：是上傳 `atomly-app/` 資料夾**裡面的東西**、不是資料夾本身。

**做法**：
1. Finder 開 `~/Documents/Claude/Projects/蘇格拉底的孤島/atomly-app/`
2. **Cmd + Shift + .** 切換顯示隱藏檔（要看到 `.gitignore` `.env.local.example`）
3. **Cmd + A** 全選所有檔案 + 子資料夾（package.json, src/, supabase/ 等共 10+ 個 items）
4. **拖** 到 GitHub upload 頁面的灰框
5. 等 30-60 秒上傳

⚠️ **如果 GitHub 報「too many files」**：分兩批。先傳 root + `src/`、commit。再 upload 第二次傳 `supabase/`。

頁面下方：
- Commit message：`feat: Phase 1 complete (Tier 1 + 2 + 3 full)`
- 點 **Commit changes** 綠色按鈕

成功後 repo 應該顯示：~ 35 個檔案、含 src/ + supabase/ + 多個 root level 檔案

---

## Step 3：Vercel 連 + Deploy（10 min）

### 3a. Import repo

去 https://vercel.com/new

右側「Import Git Repository」找 `atomly-web`、點 **Import**。

### 3b. Configure Project

Vercel 會自動偵測 **Next.js** ✓
- **Project Name**: `atomly-web`
- **Framework Preset**: Next.js（已自動）
- **Root Directory**: `./`

### 3c. Environment Variables（重要、不加會 build 失敗）

點開「Environment Variables」、加以下 **8 個**（從 `.env.local` 複製值）：

| Key | 值 |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | 從 `.env.local` 的 `SUPABASE_URL=` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 從 `SUPABASE_ANON_KEY=` |
| `SUPABASE_SERVICE_ROLE_KEY` | 從 `SUPABASE_SERVICE_ROLE_KEY=` |
| `RESEND_API_KEY` | 從 `RESEND_API_KEY=` |
| `NEXT_PUBLIC_POSTHOG_KEY` | 從 `POSTHOG_API_KEY=` |
| `NEXT_PUBLIC_POSTHOG_HOST` | `https://us.i.posthog.com` |
| `NEXT_PUBLIC_SENTRY_DSN` | 從 `SENTRY_DSN=` |
| `ANTHROPIC_API_KEY` | 從 `ANTHROPIC_API_KEY=` |

⚠️ **`NEXT_PUBLIC_` prefix** 會被 inject 到瀏覽器 JS、不能改名。

### 3d. Deploy

點底部綠色 **Deploy**。~ 60-90 秒 build 完成、給妳 URL：`https://atomly-web-xxxxx.vercel.app/`

---

## ✅ 驗證 deploy 成功的 7 個 check

打開 URL、依序確認：

1. **首頁** `/`：「Atomly.」+ tagline + 「查看今日 atoms」CTA
2. **Feed** `/feed`：5 篇 piece cards、有 2 個 tab（新推薦 / 我關注的 atom）
3. **Tab 切換**：點「我關注的 atom」、未登入會看到「登入後可以看」提示
4. **Piece 內頁**：點任一篇、看到完整：
   - Mark toolbar（4 個 emoji 按鈕）
   - 紫底 Atom Hero Card
   - **Visualization SVG**（Spectrum / Payoff Matrix / Loop / Power Curve）
   - 6 步 DNA Chain
   - **黃底 Counter View**（Munger 反方論點）
   - 文章內容
   - References 折疊
   - **Inline Quiz** accordion（點開答題、有 feedback）
   - **Swipe Bar**（← 略過 / 第 N/M / + 加入 ›）
5. **Sticky pill**：滑下去後、底部會浮現 「🧬 atom 名」pill
6. **Auth**：右上「登入」→ magic link 寄信、點連結回站、自動登入
7. **Analytics**：開 PostHog dashboard → Activity → 應該看到 `app_open` / `piece_view` events 進來

7 個都 ✓ = **Atomly v0 完整版上線**。

---

## Step 4：跟我說「v0 上線了 + URL」

我接著開 **Phase 2**：
- News ingestion cron（每日抓 7 個 RSS source）
- LLM piece generation pipeline（Claude API → 自動生 piece + DNA chain + Counter View + Viz）
- 50 atom seed library（mental models 種子庫）
- Tag controlled vocabulary table

→ 預估 ~ 18-25 hrs Claude time、可分多個 session 做。

---

## ❓ Troubleshooting

**Q: Vercel build 失敗 / 「Cannot find module」**
A: 八成 package.json 上傳失敗。重新 upload 那個檔案到 repo root。

**Q: 進到 / 看到「relation 'pieces' does not exist」**
A: Supabase 0001 沒跑。回 Step 1。

**Q: /feed 看到「還沒有 piece 上線」**
A: 0002 沒跑（只跑了 0001）。

**Q: Counter View / Visualization 沒顯示**
A: 0003 沒跑。

**Q: 點登入沒收到信**
A: Resend domain DNS 還在 propagate（5-30 min）。或 Supabase 有預設 email throttle（1 小時 4 封）。

**Q: PostHog dashboard 看不到 events**
A: 檢查 `NEXT_PUBLIC_POSTHOG_KEY` 在 Vercel 設了沒、key 對不對。

---

## 📦 完整檔案清單（35 個檔案）

```
atomly-app/
├── package.json / next.config.mjs / tsconfig.json
├── tailwind.config.ts / postcss.config.js
├── .gitignore / .env.local.example
├── README.md / _NEXT_STEPS.md（這份）
├── supabase/
│   ├── README.md
│   └── migrations/
│       ├── 0001_initial_schema.sql           ← 5 表 + RLS
│       ├── 0002_seed_golden_samples.sql      ← 5 atoms + 5 pieces
│       └── 0003_seed_counter_view_and_viz.sql ← Counter View + Viz 資料
└── src/
    ├── middleware.ts                          ← EU geo-block + anonymous session
    ├── lib/
    │   ├── anon-session.ts
    │   ├── analytics/posthog.ts               ← PostHog client + 17 event types
    │   └── supabase/
    │       ├── client.ts / server.ts / types.ts
    ├── components/
    │   ├── AnalyticsProvider.tsx              ← 在 layout 初始化 PostHog
    │   ├── CounterView.tsx                    ← Munger inversion 元件
    │   ├── Visualization.tsx                  ← 4 種 viz SVG renderer
    │   ├── MarkToolbar.tsx                    ← 4 個 mark 按鈕
    │   ├── SwipeBar.tsx                       ← 略過 / 第 N/M / 加入
    │   ├── StickyAtomPill.tsx                 ← scroll 觸發 floating pill
    │   ├── InlineQuiz.tsx                     ← 5 個 demo quiz
    │   └── FeedTabs.tsx                       ← 新推薦 / 我關注的 切換
    └── app/
        ├── layout.tsx                         ← + AnalyticsProvider
        ├── page.tsx                           ← 首頁
        ├── globals.css
        ├── api/health/route.ts
        ├── feed/page.tsx                      ← 2-tab feed
        ├── piece/[id]/page.tsx                ← 完整互動 piece detail
        └── auth/
            ├── sign-in/page.tsx
            ├── check-email/page.tsx
            ├── callback/route.ts
            └── sign-out/route.ts
```

---

晚安 🌙
