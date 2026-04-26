# Atomly Supabase Migrations

How to set up the database schema + seed data.

---

## 一次性 setup（妳明早做這個）

### Step 1：開 Supabase Studio

1. 去 [supabase.com](https://supabase.com)、登入
2. 點 atomly project
3. 左側 sidebar 點 **「SQL Editor」**（資料庫圖示）
4. 點右上「**New query**」按鈕

### Step 2：跑 0001 migration（建表 + RLS）

1. Finder 開 `~/Documents/Claude/Projects/蘇格拉底的孤島/atomly-app/supabase/migrations/0001_initial_schema.sql`
2. 用 TextEdit / Cursor 開、**Cmd+A 全選**、**Cmd+C 複製**
3. 回 Supabase Studio SQL Editor、貼進去
4. 點右下綠色 **「Run」**（或 Cmd+Enter）
5. 看到 `Success. No rows returned.` = ✅ 完成

⚠️ 如果報錯：截圖丟給我、九成是某個 ENUM 已存在、要先 DROP

### Step 3：跑 0002 migration（5 黃金樣本 seed data）

1. 同樣：開 `0002_seed_golden_samples.sql`、複製、貼到 SQL Editor 新查詢、Run
2. 看到 `Success. No rows returned.` = ✅
3. **驗證**：跑這個 query
   ```sql
   select count(*) as atoms from atoms;
   select count(*) as pieces from pieces;
   ```
   應該看到：`atoms: 5` / `pieces: 5`

### Step 4：在 Supabase Studio 直接看資料

1. 左側 sidebar 點 **「Table Editor」**
2. 看到 5 個表：`atoms` / `pieces` / `user_events` / `recommendations` / `user_profiles`
3. 點 `pieces`、右側看到 5 篇 sample pieces ✓

---

## 之後 schema 改動 routine

每改一次 schema、寫新的 migration file（不要改舊的）：

```
supabase/migrations/
├── 0001_initial_schema.sql       ← never modify
├── 0002_seed_golden_samples.sql  ← never modify
├── 0003_add_quiz_questions.sql   ← new
└── ...
```

跑 SQL Editor 同樣方式 paste + run。

---

## RLS Policy 說明（給未來的妳）

| Table | Read | Write |
|---|---|---|
| `atoms` | Public（任何人）| Service role only |
| `pieces` | Public if status='published' | Service role only |
| `user_events` | Own only | Own insert（含 anonymous） |
| `recommendations` | Own only | Service role only |
| `user_profiles` | Own only | Own update / insert |

**意義**：
- 前端 anon key 可以讀所有 published pieces + atoms（沒 secret leak）
- 用戶資料嚴格隔離（即使 SQL injection 也只能拿到自己的）
- 寫 pieces / recommendations 用 service role key（後端 only、絕不放前端）

---

## Troubleshooting

**Q: SQL 報錯 `relation "atoms" already exists`**
A: 表已經建過了。要重來：在 SQL Editor 跑
   ```sql
   drop table if exists user_profiles cascade;
   drop table if exists recommendations cascade;
   drop table if exists user_events cascade;
   drop table if exists pieces cascade;
   drop table if exists atoms cascade;
   drop type if exists piece_status;
   drop type if exists swipe_direction;
   drop type if exists mark_type;
   ```
   然後再跑 0001。

**Q: Insert sample data 報 foreign key 錯誤**
A: 0001 沒先跑。先跑 0001、再跑 0002。

**Q: 我想清掉 sample data 重新 seed**
A: 在 SQL Editor 跑 `delete from pieces; delete from atoms;`、然後重跑 0002。
