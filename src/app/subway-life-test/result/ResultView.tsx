"use client";

import { useState } from "react";
import Link from "next/link";
import type { LifeType } from "@/lib/types";
import { PixelLayout } from "@/components/PixelLayout";
import { PixelIcon, TYPE_ICON } from "@/components/PixelIcon";
import { PixelTrainAnimation } from "./PixelTrainAnimation";
import { SimulationView } from "./SimulationView";
import { ShareButtons } from "./ShareButtons";

interface Props {
  typeCode: string;
  lifeType: LifeType;
}

type View = "result" | "simulation";

export function ResultView({ typeCode, lifeType }: Props) {
  const [view, setView] = useState<View>("result");
  const typeIcon = TYPE_ICON[typeCode] ?? "star";

  /* ── 결과 첫 화면 ── */
  if (view === "result") {
    return (
      <PixelLayout>
        <div className="flex flex-col items-center px-4 py-8">
          <div className="w-full max-w-sm space-y-4">

            {/* 상단: 유형명 + 한줄 설명 */}
            <div className="bg-white px-5 py-4 pixel-box text-center">
              <div className="flex justify-center mb-2">
                <PixelIcon name={typeIcon} size={40} />
              </div>
              <p className="font-pixel leading-loose" style={{ fontSize: 13, color: lifeType.recommendedLineColor }}>
                당신은 {lifeType.name}이에요!
              </p>
              <p className="text-xs text-gray-500 mt-1">{lifeType.description}</p>
            </div>

            {/* 중앙: 픽셀아트 열차 애니메이션 */}
            <div className="pixel-box overflow-hidden bg-white">
              {/* 노선 뱃지 */}
              <div
                className="flex items-center gap-2 px-4 py-2 border-b-2 border-black"
                style={{ backgroundColor: lifeType.recommendedLineColor + "22" }}
              >
                <div
                  className="w-7 h-7 flex items-center justify-center font-pixel text-white flex-shrink-0"
                  style={{
                    fontSize: 9,
                    backgroundColor: lifeType.recommendedLineColor,
                    border: "2px solid #000",
                  }}
                >
                  {lifeType.recommendedLineId}
                </div>
                <span className="font-pixel text-xs">{lifeType.recommendedLineName}</span>
                <span className="text-xs text-gray-400 ml-auto">
                  {lifeType.recommendedStations.join(" · ")}
                </span>
              </div>

              {/* Canvas 애니메이션 */}
              <PixelTrainAnimation
                lineColor={lifeType.recommendedLineColor}
                typeCode={typeCode}
              />
            </div>

            {/* 태그 */}
            <div className="flex flex-wrap gap-2">
              {lifeType.lifestyleTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-bold"
                  style={{
                    border: `2px solid ${lifeType.recommendedLineColor}`,
                    color: lifeType.recommendedLineColor,
                    backgroundColor: "#fff",
                    boxShadow: `2px 2px 0 ${lifeType.recommendedLineColor}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA 버튼 */}
            <button
              onClick={() => setView("simulation")}
              className="pixel-btn w-full py-4 font-bold text-sm text-white flex items-center justify-center gap-2"
              style={{ background: lifeType.recommendedLineColor }}
            >
              <PixelIcon name="locomotive" size={20} />
              직장생활 시뮬레이션하기
            </button>
            <Link
              href="/subway-life-test"
              className="pixel-btn w-full py-3 text-sm font-bold flex items-center justify-center gap-2"
              style={{ background: "#e5e7eb", color: "#1a0a00" }}
            >
              <PixelIcon name="arrow-left" size={14} />
              다시 검사하기
            </Link>

            {/* 공유 */}
            <div className="bg-white p-4 pixel-box">
              <p className="font-pixel text-center mb-3" style={{ fontSize: 8, color: "#555" }}>
                결과 공유하기
              </p>
              <ShareButtons
                typeCode={typeCode}
                typeName={lifeType.name}
                typeEmoji={lifeType.emoji}
              />
            </div>

          </div>
        </div>
      </PixelLayout>
    );
  }

  /* ── 시뮬레이션 화면 ── */
  return (
    <PixelLayout>
      <div className="flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-lg space-y-4">

          {/* 헤더 */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView("result")}
              className="pixel-btn bg-white px-3 py-1 text-xs font-bold flex items-center gap-1"
            >
              <PixelIcon name="arrow-left" size={12} />
              결과로
            </button>
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 flex items-center justify-center font-pixel text-white flex-shrink-0"
                style={{
                  fontSize: 9,
                  backgroundColor: lifeType.recommendedLineColor,
                  border: "2px solid #000",
                  boxShadow: "2px 2px 0 #000",
                }}
              >
                {lifeType.recommendedLineId}
              </div>
              <span className="font-pixel" style={{ fontSize: 10 }}>
                {lifeType.recommendedLineName} 시뮬레이션
              </span>
            </div>
          </div>

          {/* 안내 */}
          <div
            className="px-4 py-3 pixel-box bg-white flex items-center gap-3"
          >
            <PixelIcon name="pin" size={20} />
            <p className="text-xs text-gray-500">
              역을 클릭하면 열차가 이동하고 주변 공고를 확인할 수 있어요
            </p>
          </div>

          {/* 노선도 */}
          <div className="bg-white pixel-box p-4">
            <SimulationView
              typeCode={typeCode}
              lineColor={lifeType.recommendedLineColor}
              lineName={lifeType.recommendedLineName}
            />
          </div>

          {/* 원티드 CTA */}
          <a
            href={`https://wanted.co.kr/jobs?subway_line=${lifeType.recommendedLineId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn w-full py-4 font-bold text-sm text-white flex items-center justify-center gap-2"
            style={{ background: "#3b82f6" }}
          >
            원티드에서 공고 전체 보기
            <PixelIcon name="arrow-right" size={16} />
          </a>

        </div>
      </div>
    </PixelLayout>
  );
}
