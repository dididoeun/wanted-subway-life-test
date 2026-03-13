"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/data/questions";
import { QuizAnswers } from "@/lib/types";
import { PixelLayout } from "@/components/PixelLayout";
import { PixelIcon, PixelIconName } from "@/components/PixelIcon";

/** 질문 이모지 → pixel-icon 매핑 */
const QUESTION_ICON: Record<number, PixelIconName> = {
  1:  "dancing-man",   // 🏃 퇴근 후 저녁
  2:  "sun",           // ☀️ 주말 아침
  3:  "scooter",       // 🚴 점심시간
  4:  "beer",          // 🍻 팀 회식
  5:  "users",         // 👥 점심 동료
  6:  "sparkles",      // 🎉 네트워킹
  7:  "book",          // 📖 퇴근 후 자기계발
  8:  "device-laptop", // 💻 워크숍/세미나
  9:  "rocket",        // 🎯 커리어 성장
  10: "noodles",       // 🍜 점심 메뉴
  11: "coffee",        // ☕ 카페
  12: "rice",          // 🍽️ 저녁 식사
};

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [selected, setSelected] = useState<0 | 1 | null>(null);

  const question = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const isLast = currentIndex === totalQuestions - 1;

  function handleSelect(value: 0 | 1) {
    setSelected(value);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswers = { ...answers, [question.id]: selected };
    setAnswers(newAnswers);
    if (isLast) {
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

  const icon = QUESTION_ICON[question.id];

  return (
    <PixelLayout>
      <div className="flex flex-col px-4 py-8 max-w-sm mx-auto w-full">

        {/* 상단: 이전 버튼 + 진행 블록 + 카운터 */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <button
              onClick={handlePrev}
              className="pixel-btn bg-white text-xs font-bold px-3 py-1 flex items-center gap-1"
            >
              <PixelIcon name="arrow-left" size={12} />
              이전
            </button>
            <span className="font-pixel" style={{ fontSize: 9, color: "#1a1a6e" }}>
              {currentIndex + 1} / {totalQuestions}
            </span>
          </div>

          {/* 픽셀 블록 진행바 */}
          <div className="flex gap-1">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <div
                key={i}
                className="flex-1 h-4"
                style={{
                  border: "2px solid #000",
                  backgroundColor: i < currentIndex + 1 ? "#f59e0b" : "#e5e7eb",
                }}
              />
            ))}
          </div>
        </div>

        {/* 질문 카드 */}
        <div className="bg-white p-6 pixel-box">
          {/* 아이콘 + 질문 */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4 animate-pixel-float">
              <PixelIcon name={icon} size={56} />
            </div>
            <h2 className="font-bold text-sm leading-relaxed text-gray-800">
              {question.text}
            </h2>
          </div>

          {/* 선택지 */}
          <div className="space-y-3 mb-5">
            <button
              onClick={() => handleSelect(0)}
              className="w-full text-left p-4 font-medium text-sm pixel-btn"
              style={{
                background: selected === 0 ? "#3b82f6" : "#f0f4ff",
                color: selected === 0 ? "#fff" : "#1a1a6e",
              }}
            >
              <span
                className="font-pixel mr-2"
                style={{ fontSize: 8, color: selected === 0 ? "#fff" : "#3b82f6" }}
              >
                A
              </span>
              {question.optionA.label}
            </button>

            <button
              onClick={() => handleSelect(1)}
              className="w-full text-left p-4 font-medium text-sm pixel-btn"
              style={{
                background: selected === 1 ? "#a855f7" : "#faf0ff",
                color: selected === 1 ? "#fff" : "#4a1a6e",
              }}
            >
              <span
                className="font-pixel mr-2"
                style={{ fontSize: 8, color: selected === 1 ? "#fff" : "#a855f7" }}
              >
                B
              </span>
              {question.optionB.label}
            </button>
          </div>

          {/* 다음 버튼 */}
          <button
            onClick={handleNext}
            disabled={selected === null}
            className="pixel-btn w-full py-4 font-bold text-sm text-white flex items-center justify-center gap-2"
            style={{ background: selected !== null ? "#22c55e" : "#9ca3af" }}
          >
            {isLast ? "결과 보기" : "다음"}
            <PixelIcon name="arrow-right" size={16} />
          </button>
        </div>

      </div>
    </PixelLayout>
  );
}
