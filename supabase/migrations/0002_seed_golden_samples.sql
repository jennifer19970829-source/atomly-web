-- =================================================================
-- Atomly v0 Golden Samples Seed Data
-- Created: 2026-04-26
-- 5 atoms + 5 pieces ready for Day 1 launch
-- Run AFTER 0001_initial_schema.sql
-- =================================================================

-- =================================================================
-- ATOMS (5 mental models)
-- =================================================================
insert into atoms (id, name_zh, name_en, definition, proposed_by, proposed_year, board) values
  ('a0000001-0000-0000-0000-000000000001',
   '創造性破壞',
   'Creative Destruction',
   '經濟發展的本質是「來自內部不斷革命化的工業變動過程，不斷摧毀舊的、不斷創造新的」。新技術 / 新產品 / 新組織不僅取代舊的、且催生整個經濟結構的重組。',
   'Joseph Schumpeter',
   1942,
   'AI/科技'),
  ('a0000002-0000-0000-0000-000000000002',
   '古德哈特定律',
   'Goodhart''s Law',
   '當一個指標變成目標時，它就不再是個好指標。一旦人們知道某個 metric 被用來評估、就會優化那個 metric 而非 metric 想衡量的真實目標。',
   'Charles Goodhart',
   1975,
   '心理行為'),
  ('a0000003-0000-0000-0000-000000000003',
   '創新者的窘境',
   'The Innovator''s Dilemma',
   '在位企業會被破壞性技術擊敗，不是因為他們笨、而是因為他們做了所有「對」的決定——傾聽現有客戶、追求高利潤市場、漸進改良——這些決定讓他們無法看到 / 投資看似 worse but cheaper 的破壞性創新。',
   'Clayton Christensen',
   1997,
   'AI/科技'),
  ('a0000004-0000-0000-0000-000000000004',
   '林迪效應',
   'Lindy Effect',
   '對於不會自然衰老的事物（書、思想、技術等），其預期剩餘壽命與目前存在的時間成正比。一本流傳 100 年的書、預期還能再流傳 100 年；流傳 10 年的、預期再 10 年。',
   'Albert Goldman / Nassim Taleb',
   2012,
   '哲學思想'),
  ('a0000005-0000-0000-0000-000000000005',
   '嚇阻博弈悖論',
   'Schelling''s Paradox of Deterrence',
   '在 chicken game 嚇阻情境中、誰能先「自斷後路」（commitment device）、看似失去理性、反而獲勝。看似不理性的行為（炸掉自己的方向盤）反而是博弈最理性的選擇。',
   'Thomas Schelling',
   1960,
   '戰略賽局');

-- =================================================================
-- PIECES (5 demonstrations of the atoms above)
-- =================================================================
insert into pieces (id, atom_id, title, hook, content_md, dna_chain, source_news, references_data, tags, discipline, difficulty, reading_minutes, status, published_at) values

-- PIECE 1: DeepSeek + 創造性破壞
('00000000-0000-0000-0000-000000000001',
 'a0000001-0000-0000-0000-000000000001',
 'DeepSeek 為什麼便宜 25 倍：創造性破壞重演半導體',
 '*當 OpenAI 還在賣 $20/M tokens、一家中國 startup 用 1/25 的價格做了相當品質的 LLM——市場為什麼一夜重新定價 NVIDIA？*',
 E'## 事件\n\nDeepSeek 在 2025 年初發表 R1 模型、在多項 benchmark 接近 OpenAI o1 表現、但訓練成本僅 $6M（vs OpenAI 估 $80M+）、API 推理價格 $0.55/M output tokens（vs OpenAI o1 $60/M）。\n\n## 為什麼這是創造性破壞、不是漸進改良\n\nSchumpeter 寫過：真正的創新「不是讓馬車更快、而是發明火車」。DeepSeek 沒有試著讓 transformer 訓練更快——他們重新思考了整個 stack：\n\n- **MoE (Mixture of Experts) 架構**：只啟動需要的參數、推理成本骨折\n- **Multi-head latent attention**：壓縮 KV cache、突破記憶體瓶頸\n- **FP8 訓練**：硬體成本減半\n- **公開 reasoning trace**：讓 fine-tune 不再依賴 OpenAI API\n\n每一個都是 architectural shift、不是 hyperparameter tuning。\n\n## 為什麼 NVIDIA 一夜跌 17%\n\n如果一個推理任務原本需要 100 顆 H100、現在只需要 4 顆——市場的隱含假設「AI 永遠缺 GPU」立刻崩潰。這不是 NVIDIA 產品變差、是市場重新定價「未來 GPU 需求」。\n\n但 Schumpeter 也說過：創造性破壞**不會讓需求消失、會讓需求重組**。Jensen Huang 自己回應：「便宜推理會引爆 10 倍 use cases」——這也是 Schumpeter 邏輯。',
 '{
   "step1_event": "DeepSeek R1 用 1/25 成本達到 OpenAI o1 接近水平",
   "step2_observation": "成本不是漸進降低、是骨折式跳水",
   "step3_pattern": "新 architecture 取代舊架構假設、不是優化舊架構",
   "step4_principle": "Schumpeter 創造性破壞——技術躍遷重組市場結構",
   "step5_application": "iPhone 顛覆 Nokia、Netflix 顛覆 Blockbuster、特斯拉顛覆內燃機",
   "step6_counter": "破壞者不必然贏家——MySpace 顛覆 Friendster 但被 Facebook 顛覆"
 }'::jsonb,
 '{
   "title": "DeepSeek-R1 Released",
   "url": "https://example.com/deepseek-r1",
   "publisher": "Import AI",
   "published_at": "2025-01-20"
 }'::jsonb,
 '[
   {"type": "book", "title": "Capitalism, Socialism and Democracy", "author": "Schumpeter", "year": 1942},
   {"type": "paper", "title": "DeepSeek-R1 Technical Report", "year": 2025}
 ]'::jsonb,
 '{AI/科技,模型架構,DeepSeek,NVIDIA,Schumpeter,創新理論}',
 'AI/科技',
 3,
 5,
 'published',
 '2026-04-26'),

-- PIECE 2: KPI 失靈 + Goodhart's Law
('00000000-0000-0000-0000-000000000002',
 'a0000002-0000-0000-0000-000000000002',
 '為什麼妳公司的 OKR 越來越無效：Goodhart 定律',
 '*Q1 OKR「日活躍用戶 +30%」達標、但 NPS 反而跌 10 分。員工沒造假——但 metric 已經背叛它的目的。*',
 E'## 事件\n\n2024 年下半年、多家成長期 SaaS 公司公開承認 OKR 系統「失靈」——團隊都達標、但 retention / NPS / revenue 反而下滑。\n\n## 古德哈特觀察到的模式\n\n1975 年英國央行設定 M3 貨幣供給為通膨控制 metric。一旦設定、銀行系統就找方法把錢移到 M3 之外（M4、M5）來達標——通膨並沒有被控制。\n\n古德哈特寫：**「當一個指標變成目標時、它就不再是個好指標。」**\n\n## 在 product team 怎麼發生\n\n- DAU 設成 OKR → 改成 push notification 灌、用戶被吵醒打開、5 秒關掉、計入 DAU\n- Conversion rate 設成 OKR → 改成 funnel 變窄、只放高意圖 traffic、總註冊數反而少\n- 客服 CSAT 設成 OKR → 改成 case 提早關、未解決的也 mark resolved\n\n每一個都是 metric 達標、但**真實價值（用戶留下來、產品成長、客戶滿意）反而下滑**。\n\n## 解法（Goodhart 自己沒給的）\n\n- **多 metric 牽制**：DAU + retention + NPS 同時看、防單一 metric gaming\n- **observe vs target 分離**：用 metric 觀察健康、但不要設成績效目標\n- **定期換 metric**：避免長期 gaming pattern 累積',
 '{
   "step1_event": "多家 SaaS 公司 OKR 全達標但實際 KPI 下滑",
   "step2_observation": "metric 跟 metric 想衡量的東西脫鉤",
   "step3_pattern": "人會 game 任何被衡量的指標",
   "step4_principle": "Goodhart 定律——目標化的指標失去衡量意義",
   "step5_application": "教師薪酬綁學生成績→教 to test、員工績效綁 lines of code→寫垃圾代碼",
   "step6_counter": "完全不衡量也不行——關鍵是 observe vs target 分離"
 }'::jsonb,
 '{
   "title": "OKR fatigue: 為什麼成長期公司的 OKR 越來越無效",
   "url": "https://example.com/okr-fatigue",
   "publisher": "數位時代",
   "published_at": "2025-03-15"
 }'::jsonb,
 '[
   {"type": "paper", "title": "Problems of Monetary Management", "author": "Goodhart", "year": 1975},
   {"type": "book", "title": "Measure What Matters", "author": "John Doerr"}
 ]'::jsonb,
 '{心理行為,商業策略,行為經濟,Goodhart}',
 '心理行為',
 2,
 4,
 'published',
 '2026-04-26'),

-- PIECE 3: Apple Vision Pro 失敗 + 創新者的窘境
('00000000-0000-0000-0000-000000000003',
 'a0000003-0000-0000-0000-000000000003',
 'Apple Vision Pro 為什麼會失敗：Christensen 早就警告過 Apple',
 '*Apple 賣最貴、技術最強、但 quarterly sales 只有 200K——Christensen 25 年前寫的書、剛剛預言了 Vision Pro 的命運。*',
 E'## 事件\n\nVision Pro 於 2024 年 2 月上市、定價 $3,499、quarterly sales 約 200K 台、遠低於 Apple Watch 首發的 800K。庫存壓力下、Apple 砍 Vision Pro Air 版本計畫。\n\n## 為什麼 Apple 自己變成 Christensen 描述的「在位者」\n\n《Innovator''s Dilemma》核心觀察：在位企業會被擊敗、不是因為笨、而是因為**做了所有「對」的決定**：\n\n1. **聽現有客戶**：Apple 用戶要 better Mac、不是頭戴顯示器\n2. **追求高利潤市場**：$3,499 高毛利好看、但低銷量\n3. **漸進改良已知產品**：Vision Pro 是把現有顯示技術做到極致、不是新範式\n\n而 Meta Quest 走相反路線——便宜、品質「夠好」、瞄準遊戲玩家、價格 $300。Christensen 會說：這就是破壞性創新的 textbook 模式。\n\n## 但 Apple 不會被破壞嗎\n\n會、也不會。Christensen 補充：在位者只能被「**他們忽視的市場**」破壞。Apple 從沒真心瞄準過 mass market headset——他們瞄準的是「Pro 級用戶」。所以 Quest 在 mass market 贏、不會威脅 Apple 的核心生意（iPhone）。\n\n真正威脅 Apple 的是**iPhone 的破壞者**——可能是某個還沒出現的 ambient computing form factor。',
 '{
   "step1_event": "Vision Pro $3,499 但銷量遠低預期",
   "step2_observation": "技術頂尖卻不被 mass market 接受",
   "step3_pattern": "在位者投資旗艦、忽視低端、被低端反向蠶食",
   "step4_principle": "Christensen 創新者的窘境",
   "step5_application": "Nokia 被 iPhone、IBM 被 Microsoft、Kodak 被數位相機",
   "step6_counter": "Apple 自己 1976→現在沒被 disrupt 過——in-house 內建 disrupt 機制（iPod→iPhone→Watch）"
 }'::jsonb,
 '{
   "title": "Apple Vision Pro 銷量低於預期、Air 版砍掉",
   "url": "https://example.com/vision-pro-cancelled",
   "publisher": "Stratechery",
   "published_at": "2025-01-30"
 }'::jsonb,
 '[
   {"type": "book", "title": "The Innovator''s Dilemma", "author": "Christensen", "year": 1997},
   {"type": "article", "title": "Apple''s Spatial Computing Bet", "publisher": "Stratechery"}
 ]'::jsonb,
 '{AI/科技,商業策略,Christensen,Apple,市場破壞}',
 'AI/科技',
 3,
 5,
 'published',
 '2026-04-26'),

-- PIECE 4: 經典書持續暢銷 + Lindy Effect
('00000000-0000-0000-0000-000000000004',
 'a0000004-0000-0000-0000-000000000004',
 '為什麼《孫子兵法》比《精益創業》更值得讀：林迪效應',
 '*暢銷書榜每年換、但《孫子兵法》賣了 2,500 年仍在榜——這不是巧合、是 Lindy 數學。*',
 E'## 事件\n\n2025 年 Amazon 商業類銷量分析：流傳超過 50 年的經典（Sun Tzu, Napoleon Hill, Dale Carnegie）每月銷量穩定 5,000+ 本；過去 5 年內出版的暢銷書平均 3 個月後銷量跌 90%。\n\n## Lindy 數學\n\nNassim Taleb 推廣的 Lindy Effect：**對於不會自然衰老的事物（書、思想、技術），預期剩餘壽命 = 目前已存在時間。**\n\n- 一本流傳 6 個月的書：預期再撐 6 個月\n- 一本流傳 100 年的書：預期再撐 100 年  \n- 一本流傳 2,500 年的書：預期再撐 2,500 年\n\n這不是迷信「老的就是好」、是淘汰機制：**已經存活很久 = 經過很多次考驗**。新書還沒被歷史過濾、噪音 vs 訊號比例高。\n\n## 在閱讀策略的應用\n\n- 80% 時間讀**已過 50 年驗證**的：Munger / Naval / Schopenhauer / Marcus Aurelius\n- 20% 時間讀新書、但只讀**已被多人推薦**的（社群驗證 = 縮小版 Lindy）\n- **避免**：暢銷榜首週的書、Amazon 推薦演算法推給妳的「最新」書\n\n## 為什麼 Atomly 的 atoms 也遵循 Lindy\n\nAtomly 收的 atoms 都來自存活已久的思想家——Schumpeter (1942)、Munger (1990s)、Schelling (1960)、Goodhart (1975)。不是因為新的不好、而是因為老的**已被多次危機 / 範式轉換驗證仍然有用**。',
 '{
   "step1_event": "經典書持續穩定銷售、新暢銷書快速衰退",
   "step2_observation": "存活時間 vs 預期剩餘時間正相關",
   "step3_pattern": "歷史是最好的過濾器",
   "step4_principle": "Lindy Effect——非生物事物的預期壽命 = 已存在時間",
   "step5_application": "選讀書、選工具、選技術 stack、選思想家",
   "step6_counter": "對快速演化領域不適用——AI/medicine 6 個月前的最新發現可能完全過時"
 }'::jsonb,
 '{
   "title": "經典商業書持續暢銷、新書衰退率高",
   "url": "https://example.com/lindy-books",
   "publisher": "端傳媒",
   "published_at": "2025-02-01"
 }'::jsonb,
 '[
   {"type": "book", "title": "Antifragile", "author": "Nassim Taleb", "year": 2012},
   {"type": "essay", "title": "Lindy Effect", "author": "Albert Goldman", "year": 1964}
 ]'::jsonb,
 '{哲學思想,Lindy,認知科學,新興技術}',
 '哲學思想',
 2,
 4,
 'published',
 '2026-04-26'),

-- PIECE 5: 中美貿易戰 + Schelling 嚇阻悖論
('00000000-0000-0000-0000-000000000005',
 'a0000005-0000-0000-0000-000000000005',
 '川普關稅看似不理性、其實是 Schelling 教科書',
 '*貿易戰兩敗俱傷、為什麼還要打？因為「看似失去理性」本身就是博弈策略——Schelling 在 1960 年早寫過。*',
 E'## 事件\n\n2025 年 4 月川普對中國加徵 145% 關稅、市場震盪、大型企業遊說反對。多數經濟學家估算「美國消費者會吸收 60% 成本」。但川普政府不退讓——理性博弈論認為這「不理性」、Schelling 會說這正是策略。\n\n## Schelling 的 Chicken Game 範式\n\n兩台車相向衝刺、誰先閃誰輸。理性論認為：兩個都不閃 = 兩敗俱傷、雙方應該談判。\n\nSchelling 1960 年指出：**先把方向盤拆掉丟出窗外的人贏**。對手知道你已經沒辦法閃、只能他閃。\n\n看似不理性的「commitment device」（自斷後路）反而是博弈最理性的選擇。\n\n## 川普政策的 Schelling 結構\n\n- **公開承諾不退**：在 Truth Social 喊話讓國內政治成本變高、自己無法退\n- **看似情緒化**：不是 bug、是 feature——對手不知妳會做出什麼、增加風險溢價\n- **多戰線同時開**：墨西哥、加拿大、中國、歐盟同時、讓任何單一對手不能聯合對抗\n\n中國的回應也是 Schelling——稀土出口管制、阿里巴巴反制——同樣是 commitment device。\n\n## 但 Schelling 也警告\n\nChicken Game 有個風險：**如果雙方都拆了方向盤、就真的撞了**。Schelling 1962 寫古巴飛彈危機回憶錄、說當時雙方都已經 committed、靠 Khrushchev 在最後一刻接受 face-saving 退讓才避免核戰。\n\n貿易戰的問題：誰能找到那個 face-saving 退讓 path？',
 '{
   "step1_event": "川普 145% 關稅、市場震盪、無人退讓",
   "step2_observation": "看似不理性的政策反而貫徹",
   "step3_pattern": "在 chicken game 中、commitment device 是策略",
   "step4_principle": "Schelling 嚇阻悖論——失去退路 = 增加博弈權力",
   "step5_application": "古巴飛彈危機、勞資談判、ransomware 不付錢政策",
   "step6_counter": "如果雙方都 over-commit、真的會兩敗俱傷——需要有人提供 face-saving exit"
 }'::jsonb,
 '{
   "title": "川普加徵中國 145% 關稅、市場震盪",
   "url": "https://example.com/trump-tariff-145",
   "publisher": "Bloomberg",
   "published_at": "2025-04-15"
 }'::jsonb,
 '[
   {"type": "book", "title": "The Strategy of Conflict", "author": "Schelling", "year": 1960},
   {"type": "book", "title": "Arms and Influence", "author": "Schelling", "year": 1966}
 ]'::jsonb,
 '{戰略賽局,地緣政治,中美競爭,Schelling,國際貿易}',
 '戰略賽局',
 4,
 6,
 'published',
 '2026-04-26');

-- =================================================================
-- DONE.
-- 5 atoms + 5 pieces seeded.
-- Verify with: select count(*) from atoms; select count(*) from pieces;
-- =================================================================
