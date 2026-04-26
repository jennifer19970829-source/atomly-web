-- =================================================================
-- Atomly v0 — Backfill Counter View + Visualization for 5 samples
-- Run AFTER 0002_seed_golden_samples.sql
-- =================================================================

-- PIECE 1: DeepSeek + 創造性破壞
update pieces set
  counter_view = '{
    "arguments": [
      {"claim": "便宜推理會引爆 10 倍 use cases、NVIDIA 需求被 GPU 軟性消化", "attribution": "Jensen Huang"},
      {"claim": "DeepSeek 的 $6M 數字可能不含先期實驗、真實成本接近 OpenAI", "attribution": "Sam Altman"},
      {"claim": "中國 LLM 受出口管制、長期計算 ceiling 仍在美國手上", "attribution": "Stratechery"}
    ],
    "open_question": "如果 inference cost 持續骨折跳水、未來的競爭護城河會在 model 還是 distribution？"
  }'::jsonb,
  visualization = '{
    "type": "spectrum",
    "caption": "推理成本譜系：OpenAI 高端 → DeepSeek 重建底層",
    "data": {
      "left_label": "OpenAI o1 ($60/M)",
      "right_label": "DeepSeek R1 ($0.55/M)",
      "ratio": 109
    }
  }'::jsonb
where id = '00000000-0000-0000-0000-000000000001';

-- PIECE 2: Goodhart's Law
update pieces set
  counter_view = '{
    "arguments": [
      {"claim": "完全不衡量也不行——關鍵是 observe vs target 分離", "attribution": "OKR critic"},
      {"claim": "Goodhart 描述的是「人會優化指標」、不是「指標永遠錯」", "attribution": "Charles Goodhart 本人"},
      {"claim": "好的 metric 設計可以抗 gaming——例如 leading + lagging indicator combined", "attribution": "Andrew Grove"}
    ],
    "open_question": "如果妳手上的 OKR 已經被 gamed、是換 metric、改評估方式、還是放棄量化？"
  }'::jsonb,
  visualization = '{
    "type": "loop",
    "caption": "Gaming 循環：指標→目標→優化→脫鉤",
    "data": {
      "nodes": ["設指標", "員工努力達標", "找捷徑優化", "達標但價值流失", "再換指標"]
    }
  }'::jsonb
where id = '00000000-0000-0000-0000-000000000002';

-- PIECE 3: Apple Vision Pro + 創新者的窘境
update pieces set
  counter_view = '{
    "arguments": [
      {"claim": "Apple 從 1976 至今沒被 disrupt 過——in-house 內建 disrupt 機制（iPod→iPhone→Watch）", "attribution": "Ben Thompson"},
      {"claim": "Vision Pro 是 Apple 的 1985 Macintosh、價格高 + 銷量低、但定義新範式", "attribution": "Tim Cook"},
      {"claim": "Christensen 框架在純消費電子 sometimes 失效——Apple 證明 high-end 也能 mass adopt", "attribution": "MIT Sloan"}
    ],
    "open_question": "Apple 這次的 high-end-first 策略到底是 disruption-immune 還是會被 Quest 從下面蛀空？"
  }'::jsonb,
  visualization = '{
    "type": "payoff_matrix_2x2",
    "caption": "Vision Pro vs Quest 的破壞性框架對位",
    "data": {
      "x_label": "價格",
      "y_label": "技術完整度",
      "quadrants": {
        "high_high": "Vision Pro ($3,499 / 旗艦)",
        "low_high": "—",
        "high_low": "—",
        "low_low": "Quest 3 ($300 / 夠用)"
      }
    }
  }'::jsonb
where id = '00000000-0000-0000-0000-000000000003';

-- PIECE 4: Lindy Effect
update pieces set
  counter_view = '{
    "arguments": [
      {"claim": "對快速演化領域不適用——AI/medicine 6 個月前的最新發現可能已過時", "attribution": "Stewart Brand"},
      {"claim": "Lindy 對 attention 有 survivor bias——失敗的舊書沒被計入", "attribution": "Statistical critic"},
      {"claim": "新書中也有日後成為 Lindy 的、過度規避反而錯過 next Munger", "attribution": "Patrick Collison"}
    ],
    "open_question": "妳的閱讀 80/20 怎麼分？對「新但有人推薦」的書、社群驗證能多大程度替代時間驗證？"
  }'::jsonb,
  visualization = '{
    "type": "power_curve",
    "caption": "Lindy 數學：書齡 vs 預期剩餘壽命",
    "data": {
      "x_label": "已存在年數",
      "y_label": "預期剩餘年數",
      "linear_relation": true
    }
  }'::jsonb
where id = '00000000-0000-0000-0000-000000000004';

-- PIECE 5: Schelling deterrence
update pieces set
  counter_view = '{
    "arguments": [
      {"claim": "如果雙方都 over-commit、真的會兩敗俱傷——需要 face-saving exit", "attribution": "Schelling 1962"},
      {"claim": "Trump 的 commitment 是真的、還是 negotiation tactic？無法 ex-ante 驗證", "attribution": "Game theory critic"},
      {"claim": "現代博弈不是 2-player chicken、是 multi-player + 多輪、Schelling 框架簡化太多", "attribution": "Robert Putnam"}
    ],
    "open_question": "中美貿易戰雙方都 commit 死了、誰能提供那個 face-saving exit？歷史上往往需要第三方 mediator"
  }'::jsonb,
  visualization = '{
    "type": "payoff_matrix_2x2",
    "caption": "Chicken Game payoff matrix",
    "data": {
      "x_label": "對手選擇",
      "y_label": "我方選擇",
      "quadrants": {
        "high_high": "撞 / 撞 → 兩敗 (-100, -100)",
        "low_high": "閃 / 撞 → 我輸 (-10, +10)",
        "high_low": "撞 / 閃 → 我贏 (+10, -10)",
        "low_low": "閃 / 閃 → 平 (0, 0)"
      }
    }
  }'::jsonb
where id = '00000000-0000-0000-0000-000000000005';

-- =================================================================
-- DONE. All 5 pieces now have Counter View + Visualization.
-- =================================================================
