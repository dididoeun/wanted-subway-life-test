"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";
import Link from "next/link";

function ShareContent() {
  const searchParams = useSearchParams();
  const typeCode = searchParams.get("type") ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) return null;

  const baseUrl = "https://wanted.co.kr";
  const shareUrl = `${baseUrl}/subway-life-test/result?type=${typeCode}&ref=share&utm_source=subway_test&utm_medium=share&utm_campaign=life_type`;
  const shareText = `나는 ${lifeType.emoji} ${lifeType.name}!\n직장생활 유형 검사로 나의 서울 지하철 노선을 찾아봤어요.`;

  const wantedJobsUrl = `${baseUrl}/jobs?subway_line=${lifeType.recommendedLineId}&utm_source=subway_test&utm_medium=cta&utm_campaign=life_type`;

  function handleCopyLink() {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(shareUrl);
      alert("링크가 복사되었습니다!");
    }
  }

  function handleKakaoShare() {
    alert("카카오톡 공유 기능은 Kakao SDK 연동 후 활성화됩니다.");
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 to-indigo-900 flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-white font-bold text-xl text-center mb-6">
          결과 공유하기
        </h1>

        {/* 공유용 카드 프리뷰 */}
        <div
          className="rounded-3xl p-8 text-center text-white mb-6"
          style={{
            background: `linear-gradient(135deg, ${lifeType.recommendedLineColor}55, ${lifeType.recommendedLineColor}22)`,
            border: `2px solid ${lifeType.recommendedLineColor}66`,
          }}
        >
          <div className="text-5xl mb-3">{lifeType.emoji}</div>
          <p className="text-white/60 text-xs mb-1">나의 직장생활 유형</p>
          <p className="text-2xl font-bold mb-2">{lifeType.name}</p>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-3"
            style={{ backgroundColor: lifeType.recommendedLineColor }}
          >
            <span>🚇</span>
            <span>{lifeType.recommendedLineName}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-1 mt-2">
            {lifeType.lifestyleTags.map((tag) => (
              <span key={tag} className="text-white/60 text-xs">{tag}</span>
            ))}
          </div>
          <p className="text-white/40 text-xs mt-4">wanted.co.kr</p>
        </div>

        {/* 공유 버튼들 */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={handleKakaoShare}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-2xl text-sm transition-colors"
          >
            💬 카카오톡
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black/50 hover:bg-black/70 text-white font-bold py-3 rounded-2xl text-sm transition-colors text-center"
          >
            𝕏 트위터
          </a>
          <button
            onClick={handleCopyLink}
            className="col-span-2 bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-2xl text-sm transition-colors"
          >
            🔗 링크 복사
          </button>
        </div>

        {/* 원티드 CTA (고정) */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-white/60 text-xs text-center mb-3">
            {lifeType.recommendedLineName} 인근 공고를 원티드에서 확인하세요
          </p>
          <a
            href={wantedJobsUrl}
            className="block w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 rounded-xl text-center transition-colors"
          >
            원티드에서 지원하기 →
          </a>
        </div>

        {/* 다시 검사하기 */}
        <div className="mt-4 text-center">
          <Link
            href="/subway-life-test"
            className="text-white/40 hover:text-white/70 text-sm transition-colors"
          >
            다시 검사하기
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-blue-950 to-indigo-900 flex items-center justify-center">
        <div className="text-white animate-pulse">로딩 중...</div>
      </div>
    }>
      <ShareContent />
    </Suspense>
  );
}
