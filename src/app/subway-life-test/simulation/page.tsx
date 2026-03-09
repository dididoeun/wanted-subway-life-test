"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";
import { SIMULATION_DATA } from "@/lib/data/simulationData";
import { SimulationStop } from "@/lib/types";
import Link from "next/link";

function SimulationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const typeCode = searchParams.get("type") ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];
  const stops: SimulationStop[] = SIMULATION_DATA[typeCode] ?? [];

  const [phase, setPhase] = useState<"intro" | "main" | "outro">("intro");
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [showJobCard, setShowJobCard] = useState(false);

  useEffect(() => {
    const introTimer = setTimeout(() => {
      setPhase("main");
    }, 3000);
    return () => clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    if (phase !== "main") return;

    setShowJobCard(false);
    const jobTimer = setTimeout(() => setShowJobCard(true), 1500);

    const nextTimer = setTimeout(() => {
      if (currentStopIndex < stops.length - 1) {
        setCurrentStopIndex((prev) => prev + 1);
      } else {
        setPhase("outro");
      }
    }, 6000);

    return () => {
      clearTimeout(jobTimer);
      clearTimeout(nextTimer);
    };
  }, [phase, currentStopIndex, stops.length]);

  useEffect(() => {
    if (phase !== "outro") return;
    const outroTimer = setTimeout(() => {
      router.push(`/subway-life-test/share?type=${typeCode}`);
    }, 5000);
    return () => clearTimeout(outroTimer);
  }, [phase, router, typeCode]);

  const currentStop = stops[currentStopIndex];

  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* 픽셀아트 배경 그리드 */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* 스킵 버튼 */}
      <button
        onClick={() => router.push(`/subway-life-test/share?type=${typeCode}`)}
        className="absolute top-4 right-4 text-white/40 hover:text-white/80 text-xs transition-colors z-10"
      >
        스킵 →
      </button>

      <div className="w-full max-w-md relative z-10">
        {/* 인트로 */}
        {phase === "intro" && (
          <div className="text-center animate-pulse">
            <div className="text-4xl mb-4">🚇</div>
            <p className="text-white text-lg font-bold mb-2">당신의 하루를 시뮬레이션합니다</p>
            <p className="text-white/50 text-sm">
              {lifeType?.emoji} {lifeType?.name}의 직장생활 노선
            </p>
            <div className="mt-6 flex justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        )}

        {/* 메인 시뮬레이션 */}
        {phase === "main" && currentStop && (
          <div>
            {/* 노선 + 역 표시 */}
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: lifeType?.recommendedLineColor }}
              >
                {lifeType?.recommendedLineId}
              </div>
              <div className="flex-1 h-2 rounded-full" style={{ backgroundColor: lifeType?.recommendedLineColor + "44" }}>
                <div
                  className="h-2 rounded-full transition-all duration-1000"
                  style={{
                    backgroundColor: lifeType?.recommendedLineColor,
                    width: `${((currentStopIndex + 1) / stops.length) * 100}%`,
                  }}
                />
              </div>
              <span className="text-white/50 text-xs">{currentStopIndex + 1}/{stops.length}</span>
            </div>

            {/* 픽셀아트 씬 카드 */}
            <div className="bg-gray-900 border border-white/10 rounded-2xl overflow-hidden mb-4">
              {/* 픽셀아트 시뮬레이션 영역 */}
              <div
                className="h-48 flex items-center justify-center relative"
                style={{ backgroundColor: lifeType?.recommendedLineColor + "22" }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-2 animate-pulse">{currentStop.lifestyleEmoji}</div>
                  <p className="text-white/80 font-bold">{currentStop.station.name}</p>
                  <p className="text-white/50 text-xs mt-1">{currentStop.lifestyleDescription}</p>
                </div>

                {/* 지하철 이동 애니메이션 */}
                <div className="absolute bottom-3 left-0 right-0 overflow-hidden">
                  <div className="flex items-center gap-1 animate-[slide-in_2s_ease-out]">
                    <div className="h-1 flex-1 rounded-full opacity-30" style={{ backgroundColor: lifeType?.recommendedLineColor }} />
                    <div className="text-xl">🚇</div>
                    <div className="h-1 w-8 rounded-full opacity-30" style={{ backgroundColor: lifeType?.recommendedLineColor }} />
                  </div>
                </div>
              </div>

              {/* 역 태그 */}
              <div className="px-4 py-2 flex gap-2 flex-wrap border-t border-white/5">
                {currentStop.station.lifestyleTags.map((tag) => (
                  <span key={tag} className="text-xs text-white/40">{tag}</span>
                ))}
              </div>
            </div>

            {/* 추천 공고 카드 */}
            {showJobCard && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-white/50 text-xs mb-3">
                  📍 {currentStop.station.name} 인근 추천 공고
                </p>
                <div className="space-y-2">
                  {currentStop.featuredJobs.slice(0, 2).map((job) => (
                    <div key={job.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-white text-sm font-medium">{job.company}</p>
                        <p className="text-white/50 text-xs">{job.position}</p>
                      </div>
                      <span className="text-white/30 text-xs">{job.distanceFromStation}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 아웃트로 */}
        {phase === "outro" && (
          <div className="text-center">
            <div className="text-5xl mb-4">🏢</div>
            <p className="text-white font-bold text-lg mb-2">
              이 노선에서 당신의 커리어를 시작해보세요
            </p>
            <p className="text-white/50 text-sm mb-6">
              {lifeType?.recommendedLineName} 인근의 공고가 기다리고 있어요
            </p>
            <div className="flex justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
            <p className="text-white/30 text-xs mt-4">공유 화면으로 이동 중...</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function SimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white animate-pulse">시뮬레이션 준비 중...</div>
      </div>
    }>
      <SimulationContent />
    </Suspense>
  );
}
