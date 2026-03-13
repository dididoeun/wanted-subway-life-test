"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";
import { SIMULATION_DATA } from "@/lib/data/simulationData";
import { SimulationStop } from "@/lib/types";
import { PixelLayout } from "@/components/PixelLayout";
import { PixelIcon, TYPE_ICON } from "@/components/PixelIcon";

function SimulationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const typeCode = searchParams.get("type") ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];
  const stops: SimulationStop[] = SIMULATION_DATA[typeCode] ?? [];

  const [phase, setPhase] = useState<"intro" | "main" | "outro">("intro");
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [showJobCard, setShowJobCard] = useState(false);
  const [trainKey, setTrainKey] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase("main"), 3000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "main") return;
    setShowJobCard(false);
    setTrainKey((k) => k + 1);
    const j = setTimeout(() => setShowJobCard(true), 1500);
    const n = setTimeout(() => {
      if (currentStopIndex < stops.length - 1) {
        setCurrentStopIndex((prev) => prev + 1);
      } else {
        setPhase("outro");
      }
    }, 6000);
    return () => { clearTimeout(j); clearTimeout(n); };
  }, [phase, currentStopIndex, stops.length]);

  useEffect(() => {
    if (phase !== "outro") return;
    const t = setTimeout(() => router.push(`/subway-life-test/share?type=${typeCode}`), 5000);
    return () => clearTimeout(t);
  }, [phase, router, typeCode]);

  const currentStop = stops[currentStopIndex];
  const typeIcon = TYPE_ICON[typeCode] ?? "star";

  return (
    <PixelLayout>
      <div className="relative flex flex-col items-center px-4 py-8">

        {/* 스킵 버튼 */}
        <button
          onClick={() => router.push(`/subway-life-test/share?type=${typeCode}`)}
          className="pixel-btn self-end mb-6 px-3 py-1 text-xs font-bold bg-white flex items-center gap-1"
        >
          SKIP
          <PixelIcon name="caret-right" size={12} />
        </button>

        <div className="w-full max-w-sm space-y-4">

          {/* ── 인트로 ── */}
          {phase === "intro" && (
            <div className="bg-white p-8 pixel-box text-center">
              <div className="flex justify-center mb-4 animate-pixel-float">
                <PixelIcon name="locomotive" size={64} />
              </div>
              <p className="font-pixel leading-loose mb-3" style={{ fontSize: 9, color: "#1a1a6e" }}>
                당신의 하루를<br />시뮬레이션합니다
              </p>
              <p className="text-xs text-gray-400 mb-5">
                {lifeType?.name}의 직장생활 노선
              </p>
              <div className="flex justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-3 h-3 animate-pixel-float"
                    style={{
                      backgroundColor: lifeType?.recommendedLineColor,
                      border: "2px solid #000",
                      animationDelay: `${i * 0.25}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── 메인 시뮬레이션 ── */}
          {phase === "main" && currentStop && (
            <>
              {/* 노선 진행바 */}
              <div className="bg-white p-3 pixel-box">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 flex items-center justify-center font-pixel text-white flex-shrink-0"
                    style={{
                      fontSize: 9,
                      backgroundColor: lifeType?.recommendedLineColor,
                      border: "2px solid #000",
                      boxShadow: "2px 2px 0 #000",
                    }}
                  >
                    {lifeType?.recommendedLineId}
                  </div>
                  <div className="flex gap-1 flex-1">
                    {stops.map((_, i) => (
                      <div
                        key={i}
                        className="flex-1 h-3"
                        style={{
                          border: "2px solid #000",
                          backgroundColor:
                            i <= currentStopIndex
                              ? lifeType?.recommendedLineColor
                              : "#e5e7eb",
                        }}
                      />
                    ))}
                  </div>
                  <span className="font-pixel flex-shrink-0" style={{ fontSize: 8, color: "#555" }}>
                    {currentStopIndex + 1}/{stops.length}
                  </span>
                </div>
              </div>

              {/* 씬 카드 */}
              <div className="bg-white pixel-box overflow-hidden">
                <div
                  className="h-44 flex flex-col items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: (lifeType?.recommendedLineColor ?? "#3b82f6") + "22" }}
                >
                  <div className="flex justify-center mb-2 animate-pixel-float">
                    <PixelIcon name={typeIcon} size={64} />
                  </div>
                  <p className="font-bold text-sm text-gray-800">{currentStop.station.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{currentStop.lifestyleDescription}</p>

                  {/* 지하철 이동 애니메이션 */}
                  <div key={trainKey} className="absolute bottom-3 left-0 animate-train-slide">
                    <PixelIcon name="locomotive" size={28} />
                  </div>
                  <div
                    className="absolute bottom-4 left-0 right-0 h-1"
                    style={{ backgroundColor: lifeType?.recommendedLineColor, opacity: 0.3 }}
                  />
                </div>

                {/* 태그 */}
                <div className="px-4 py-2 border-t-2 border-gray-100 flex gap-2 flex-wrap">
                  {currentStop.station.lifestyleTags.map((tag) => (
                    <span key={tag} className="text-xs text-gray-400">{tag}</span>
                  ))}
                </div>
              </div>

              {/* 추천 공고 */}
              {showJobCard && (
                <div className="bg-white p-4 pixel-box animate-slide-up">
                  <div className="flex items-center gap-2 mb-3">
                    <PixelIcon name="pin" size={16} />
                    <p className="font-pixel" style={{ fontSize: 8, color: "#555" }}>
                      {currentStop.station.name} 인근 추천 공고
                    </p>
                  </div>
                  <div className="space-y-2">
                    {currentStop.featuredJobs.slice(0, 2).map((job) => (
                      <div
                        key={job.id}
                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                      >
                        <div>
                          <p className="text-sm font-bold text-gray-800">{job.company}</p>
                          <p className="text-xs text-gray-400">{job.position}</p>
                        </div>
                        <span className="text-xs text-gray-300">{job.distanceFromStation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── 아웃트로 ── */}
          {phase === "outro" && (
            <div className="bg-white p-8 pixel-box text-center">
              <div className="flex justify-center mb-4">
                <PixelIcon name="briefcase" size={64} />
              </div>
              <p className="font-pixel leading-loose mb-3" style={{ fontSize: 9, color: "#1a1a6e" }}>
                이 노선에서<br />커리어를 시작해보세요
              </p>
              <p className="text-xs text-gray-400 mb-5">
                {lifeType?.recommendedLineName} 인근의 공고가 기다리고 있어요
              </p>
              <p className="font-pixel animate-pixel-blink" style={{ fontSize: 8, color: "#888" }}>
                공유 화면으로 이동 중...
              </p>
            </div>
          )}

        </div>
      </div>
    </PixelLayout>
  );
}

export default function SimulationPage() {
  return (
    <Suspense
      fallback={
        <PixelLayout>
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="font-pixel animate-pixel-blink" style={{ fontSize: 10, color: "#1a1a6e" }}>
              시뮬레이션 준비 중...
            </p>
          </div>
        </PixelLayout>
      }
    >
      <SimulationContent />
    </Suspense>
  );
}
