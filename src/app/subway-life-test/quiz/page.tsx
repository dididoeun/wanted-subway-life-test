"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/data/questions";
import { QuizAnswers } from "@/lib/types";

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [selected, setSelected] = useState<0 | 1 | null>(null);

  const question = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  function handleSelect(value: 0 | 1) {
    setSelected(value);
  }

  function handleNext() {
    if (selected === null) return;

    const newAnswers = { ...answers, [question.id]: selected };
    setAnswers(newAnswers);

    if (currentIndex === totalQuestions - 1) {
      submitAnswers(newAnswers);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelected(null);
    }
  }

  function handlePrev() {
    if (currentIndex === 0) {
      router.push("/subway-life-test");
      return;
    }
    setCurrentIndex((prev) => prev - 1);
    setSelected(answers[QUIZ_QUESTIONS[currentIndex - 1].id] ?? null);
  }

  async function submitAnswers(finalAnswers: QuizAnswers) {
    try {
      const res = await fetch("/api/life-test/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalAnswers }),
      });
      const data = await res.json();
      router.push(`/subway-life-test/result?type=${data.typeCode}`);
    } catch {
      router.push("/subway-life-test/result?type=TYPE-H");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 to-indigo-900 flex flex-col px-4 py-8">
      {/* 상단 진행률 */}
      <div className="w-full max-w-md mx-auto mb-6">
        <div className="flex justify-between items-center mb-2">
          <button
            onClick={handlePrev}
            className="text-white/60 hover:text-white text-sm transition-colors"
          >
            ← 이전
          </button>
          <span className="text-white/60 text-sm">
            {currentIndex + 1} / {totalQuestions}
          </span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div
            className="bg-blue-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 질문 카드 */}
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          {/* 이모지 & 질문 */}
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">{question.emoji}</div>
            <h2 className="text-white font-bold text-xl leading-snug">
              {question.text}
            </h2>
          </div>

          {/* 선택지 */}
          <div className="space-y-3">
            <button
              onClick={() => handleSelect(0)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                selected === 0
                  ? "bg-blue-500 border-blue-400 text-white"
                  : "bg-white/5 border-white/10 text-blue-100 hover:bg-white/10 hover:border-white/20"
              }`}
            >
              <span className="font-medium text-sm leading-relaxed">
                {question.optionA.label}
              </span>
            </button>

            <button
              onClick={() => handleSelect(1)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                selected === 1
                  ? "bg-purple-500 border-purple-400 text-white"
                  : "bg-white/5 border-white/10 text-blue-100 hover:bg-white/10 hover:border-white/20"
              }`}
            >
              <span className="font-medium text-sm leading-relaxed">
                {question.optionB.label}
              </span>
            </button>
          </div>

          {/* 다음 버튼 */}
          <button
            onClick={handleNext}
            disabled={selected === null}
            className={`mt-6 w-full py-4 rounded-2xl font-bold text-lg transition-all ${
              selected !== null
                ? "bg-blue-500 hover:bg-blue-400 text-white"
                : "bg-white/10 text-white/30 cursor-not-allowed"
            }`}
          >
            {currentIndex === totalQuestions - 1 ? "결과 보기 🎉" : "다음 →"}
          </button>
        </div>
      </div>
    </main>
  );
}
