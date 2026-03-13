"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";
import Link from "next/link";
import { PixelLayout } from "@/components/PixelLayout";
import { PixelIcon, TYPE_ICON } from "@/components/PixelIcon";

function ShareContent() {
  const searchParams = useSearchParams();
  const typeCode = searchParams.get("type") ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) return null;

  const baseUrl = "https://wanted.co.kr";
  const shareUrl = `${baseUrl}/subway-life-test/result?type=${typeCode}&ref=share`;
  const shareText = `나는 ${lifeType.name}!\n직장생활 유형 검사로 나의 서울 지하철 노선을 찾아봤어요.`;
  const wantedJobsUrl = `${baseUrl}/jobs?subway_line=${lifeType.recommendedLineId}`;

  function handleCopyLink() {
    navigator.clipboard.writeText(shareUrl);
    alert("링크가 복사되었습니다!");
  }

  function handleKakaoShare() {
    alert("카카오톡 공유 기능은 Kakao SDK 연동 후 활성화됩니다.");
  }

  const typeIcon = TYPE_ICON[typeCode] ?? "star";

  return (
    <PixelLayout>
      <div className="flex flex-col items-center px-4 py-10">
        <div className="w-full max-w-sm space-y-4">

          {/* 타이틀 */}
          <h1 className="font-pixel text-center leading-loose" style={{ fontSize: 10, color: "#1a1a6e" }}>
            결과 공유하기
          </h1>

          {/* 공유용 카드 */}
          <div
            className="p-6 text-center pixel-box"
            style={{
              background: `linear-gradient(135deg, ${lifeType.recommendedLineColor}33, ${lifeType.recommendedLineColor}11)`,
              borderColor: lifeType.recommendedLineColor,
              boxShadow: `4px 4px 0 ${lifeType.recommendedLineColor}`,
            }}
          >
            <div className="flex justify-center mb-3 animate-pixel-float">
              <PixelIcon name={typeIcon} size={64} />
            </div>
            <p className="text-xs text-gray-400 mb-1">나의 직장생활 유형</p>
            <p className="font-pixel leading-loose mb-2" style={{ fontSize: 10, color: lifeType.recommendedLineColor }}>
              {lifeType.name}
            </p>

            <div
              className="inline-flex items-center gap-2 px-3 py-1 text-sm font-bold text-white mb-3"
              style={{
                backgroundColor: lifeType.recommendedLineColor,
                border: "2px solid #000",
                boxShadow: "2px 2px 0 #000",
              }}
            >
              <PixelIcon name="locomotive" size={16} />
              <span>{lifeType.recommendedLineName}</span>
            </div>

            <div className="flex flex-wrap justify-center gap-1 mt-1">
              {lifeType.lifestyleTags.map((tag) => (
                <span key={tag} className="text-gray-400 text-xs">{tag}</span>
              ))}
            </div>
            <p className="font-pixel mt-4" style={{ fontSize: 7, color: "#aaa" }}>
              wanted.co.kr
            </p>
          </div>

          {/* 공유 버튼들 */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleKakaoShare}
              className="pixel-btn py-3 text-sm font-bold text-black flex items-center justify-center gap-2"
              style={{ background: "#f59e0b" }}
            >
              <PixelIcon name="message" size={18} />
              카카오톡
            </button>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn py-3 text-sm font-bold text-white flex items-center justify-center gap-2"
              style={{ background: "#000" }}
            >
              𝕏 트위터
            </a>
            <button
              onClick={handleCopyLink}
              className="col-span-2 pixel-btn py-3 text-sm font-bold flex items-center justify-center gap-2"
              style={{ background: "#e5e7eb", color: "#1a0a00" }}
            >
              <PixelIcon name="copy" size={18} />
              링크 복사
            </button>
          </div>

          {/* 원티드 CTA */}
          <div className="bg-white p-4 pixel-box">
            <p className="font-pixel text-center mb-3" style={{ fontSize: 8, color: "#555" }}>
              {lifeType.recommendedLineName} 인근 공고
            </p>
            <a
              href={wantedJobsUrl}
              className="pixel-btn w-full py-4 font-bold text-sm text-white flex items-center justify-center gap-2"
              style={{ background: "#3b82f6" }}
            >
              원티드에서 지원하기
              <PixelIcon name="arrow-right" size={16} />
            </a>
          </div>

          {/* 다시 검사하기 */}
          <div className="text-center">
            <Link
              href="/subway-life-test"
              className="pixel-btn inline-flex items-center gap-2 px-5 py-2 text-xs font-bold"
              style={{ background: "#fff", color: "#1a0a00" }}
            >
              <PixelIcon name="arrow-left" size={14} />
              다시 검사하기
            </Link>
          </div>

        </div>
      </div>
    </PixelLayout>
  );
}

export default function SharePage() {
  return (
    <Suspense
      fallback={
        <PixelLayout>
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="font-pixel animate-pixel-blink" style={{ fontSize: 10, color: "#1a1a6e" }}>
              로딩 중...
            </p>
          </div>
        </PixelLayout>
      }
    >
      <ShareContent />
    </Suspense>
  );
}
