import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";

interface Props {
  searchParams: Promise<{ type?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const typeCode = params.type ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) {
    return { title: "결과 | 원티드" };
  }

  return {
    title: `${lifeType.emoji} ${lifeType.name} | 직장생활 유형 검사`,
    description: lifeType.description,
    openGraph: {
      title: `나는 ${lifeType.emoji} ${lifeType.name}!`,
      description: lifeType.description,
    },
  };
}

async function ResultContent({ searchParams }: Props) {
  const params = await searchParams;
  const typeCode = params.type ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) notFound();

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 to-indigo-900 flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* 유형 카드 */}
        <div
          className="rounded-3xl p-8 text-center mb-6 text-white"
          style={{ backgroundColor: lifeType.recommendedLineColor + "33", border: `2px solid ${lifeType.recommendedLineColor}66` }}
        >
          <div className="text-6xl mb-3">{lifeType.emoji}</div>
          <div className="text-white/60 text-sm mb-1">나의 직장생활 유형은</div>
          <h1 className="text-2xl font-bold mb-3">{lifeType.name}</h1>
          <p className="text-white/80 text-sm leading-relaxed">{lifeType.description}</p>
        </div>

        {/* 추천 노선 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
          <p className="text-white/60 text-xs mb-2">추천 지하철 노선</p>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: lifeType.recommendedLineColor }}
            >
              {lifeType.recommendedLineId}
            </div>
            <div>
              <p className="text-white font-bold">{lifeType.recommendedLineName}</p>
              <p className="text-white/50 text-xs">{lifeType.recommendedStations.join(" · ")}</p>
            </div>
          </div>
        </div>

        {/* 라이프스타일 태그 */}
        <div className="flex flex-wrap gap-2 mb-6">
          {lifeType.lifestyleTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: lifeType.recommendedLineColor + "33", color: lifeType.recommendedLineColor }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA 버튼 */}
        <div className="space-y-3">
          <Link
            href={`/subway-life-test/simulation?type=${typeCode}`}
            className="block w-full bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 rounded-2xl text-center text-lg transition-colors"
          >
            🎮 직장생활 시뮬레이션하기
          </Link>
          <Link
            href="/subway-life-test"
            className="block w-full bg-white/10 hover:bg-white/20 text-white/80 font-medium py-3 rounded-2xl text-center text-sm transition-colors"
          >
            다시 검사하기
          </Link>
        </div>

        {/* 공유 버튼 */}
        <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-white/60 text-xs text-center mb-3">결과 공유하기</p>
          <ShareButtons typeCode={typeCode} typeName={lifeType.name} typeEmoji={lifeType.emoji} />
        </div>
      </div>
    </main>
  );
}

function ShareButtons({ typeCode, typeName, typeEmoji }: { typeCode: string; typeName: string; typeEmoji: string }) {
  const shareUrl = `https://wanted.co.kr/subway-life-test/result?type=${typeCode}&ref=share`;
  const shareText = `나는 ${typeEmoji} ${typeName}! 당신의 직장생활 유형은 뭔가요?`;

  return (
    <div className="flex gap-2 justify-center">
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-black/30 hover:bg-black/50 text-white text-xs py-2 rounded-xl text-center transition-colors"
      >
        X (트위터)
      </a>
      <button
        onClick={() => {
          if (typeof navigator !== "undefined") {
            navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
          }
        }}
        className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs py-2 rounded-xl text-center transition-colors"
      >
        링크 복사
      </button>
    </div>
  );
}

export default function ResultPage(props: Props) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-b from-blue-950 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl animate-pulse">결과 분석 중...</div>
      </div>
    }>
      <ResultContent {...props} />
    </Suspense>
  );
}
