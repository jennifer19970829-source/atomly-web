'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics/posthog';

interface QuizQuestion {
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

// v0: hardcoded one demo question per piece. v1: pulled from atom-keyed quiz table.
const DEMO_QUESTIONS: Record<string, QuizQuestion> = {
  '00000000-0000-0000-0000-000000000001': {
    question: '哪個情境最符合「創造性破壞」的定義？',
    options: [
      '蘋果用 M 系列晶片取代 Intel，效能提升 30%',
      'Netflix 把 DVD 租賃改成串流訂閱，舊商業模式整個淘汰',
      '便利商店改用觸控螢幕點餐，提升結帳效率',
    ],
    correct_index: 1,
    explanation:
      'Netflix 不只是優化 DVD 租賃、是用全新範式（串流）摧毀整個 DVD 產業——這就是 Schumpeter 講的 architectural shift。其他選項都是漸進改良。',
  },
  '00000000-0000-0000-0000-000000000002': {
    question: '哪個是 Goodhart 定律的最典型案例？',
    options: [
      '客服 KPI 設成「平均通話時間 < 5 分鐘」、結果客服把難搞 case 提早掛斷',
      '工廠把生產量設成 KPI、員工努力做出更多產品',
      '銷售業績設成 KPI、業務真的賣出更多商品',
    ],
    correct_index: 0,
    explanation: '客服把 case 提早掛斷 = 在 game metric、損害真實 CSAT。其他兩個是 metric 跟目標一致、不是 Goodhart。',
  },
  '00000000-0000-0000-0000-000000000003': {
    question: '為什麼 Christensen 說 Apple 做了「對」的決定卻可能被 disrupt？',
    options: [
      '因為 Apple 太大、決策變慢',
      '因為 Apple 聽現有高端用戶 + 追求高利潤、忽視 low-end 破壞者',
      '因為 Apple 沒投資夠多 R&D',
    ],
    correct_index: 1,
    explanation: '在位企業的「對」決策——傾聽現有客戶、追求高毛利——正是 disruption 入侵的破口。',
  },
  '00000000-0000-0000-0000-000000000004': {
    question: '根據 Lindy Effect、哪一本書的「預期剩餘壽命」最長？',
    options: [
      '上週剛上市的暢銷書',
      '出版 5 年、被廣泛討論的書',
      '流傳 100 年、仍持續再版的經典',
    ],
    correct_index: 2,
    explanation: 'Lindy 數學：已存在 100 年的書、預期還能再撐 100 年。新書還沒被歷史過濾、噪音 vs 訊號比例高。',
  },
  '00000000-0000-0000-0000-000000000005': {
    question: '在 Schelling 的 Chicken Game 中、誰最可能贏？',
    options: [
      '理性思考、隨時準備閃避的人',
      '看似情緒化、公開承諾「絕不退讓」的人',
      '中庸之道、視情況調整的人',
    ],
    correct_index: 1,
    explanation:
      '「自斷後路」（commitment device）讓對手知道妳沒辦法閃、只能他閃。看似不理性、是博弈最理性的選擇。',
  },
};

export function InlineQuiz({ pieceId }: { pieceId: string }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const quiz = DEMO_QUESTIONS[pieceId];
  if (!quiz) return null;

  const handleOpen = () => {
    setOpen(true);
    trackEvent('accordion_toggle', { piece_id: pieceId, section: 'quiz' });
  };

  const handleAnswer = (index: number) => {
    setSelected(index);
    setRevealed(true);
    trackEvent('accordion_toggle', {
      piece_id: pieceId,
      section: 'quiz_answer',
      correct: index === quiz.correct_index,
    });
  };

  return (
    <section className="my-8 border border-grey-3 rounded-xl overflow-hidden">
      <button
        onClick={handleOpen}
        className="w-full px-5 py-4 flex items-center justify-between text-left bg-grey-4 hover:bg-grey-3/30 transition-colors"
      >
        <span className="font-semibold text-sm">📝 測試我的理解</span>
        <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>⌄</span>
      </button>

      {open && (
        <div className="p-5 space-y-4">
          <p className="font-medium text-sm leading-relaxed">{quiz.question}</p>
          <div className="space-y-2">
            {quiz.options.map((opt, i) => {
              const isSelected = selected === i;
              const isCorrect = i === quiz.correct_index;
              const showResult = revealed;
              const className = [
                'w-full px-4 py-3 rounded-lg border text-left text-sm transition-all',
                showResult && isCorrect
                  ? 'border-green-500 bg-green-50 text-green-900'
                  : showResult && isSelected && !isCorrect
                    ? 'border-red-300 bg-red-50 text-red-900'
                    : isSelected
                      ? 'border-indigo bg-indigo-light'
                      : 'border-grey-3 hover:border-grey-2',
              ].join(' ');
              return (
                <button
                  key={i}
                  disabled={revealed}
                  onClick={() => handleAnswer(i)}
                  className={className}
                >
                  {showResult && isCorrect && '✓ '}
                  {showResult && isSelected && !isCorrect && '✗ '}
                  {opt}
                </button>
              );
            })}
          </div>
          {revealed && (
            <div className="p-3 rounded-lg bg-indigo-light text-sm text-indigo-dark">
              💡 {quiz.explanation}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
