import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "직장생활 유형 검사 | 원티드",
  description: "나의 직장생활 유형을 알아보고, 딱 맞는 서울 지하철 노선을 추천받으세요!",
  openGraph: {
    title: "직장생활 유형 검사 | 원티드",
    description: "나의 직장생활 유형을 알아보고, 딱 맞는 서울 지하철 노선을 추천받으세요!",
  },
};

export default function SubwayLifeTestIntro() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 to-indigo-900 flex flex-col items-center justify-center px-4 py-12">
      {/* 로고 */}
      <div className="mb-8 text-white/60 text-sm font-medium tracking-widest uppercase">
        Wanted
      </div>

      {/* 메인 카드 */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center">
        {/* 지하철 아이콘 */}
        <div className="text-6xl mb-4 animate-bounce">🚇</div>

        <h1 className="text-2xl font-bold text-white mb-2">
          직장생활 유형 검사
        </h1>
        <p className="text-blue-200 text-sm mb-6">
          나의 직장생활 유형 × 서울 지하철 노선 매칭
        </p>

        <div className="bg-white/10 rounded-2xl p-4 mb-6 text-left space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <p className="text-white text-sm font-medium">12가지 질문</p>
              <p className="text-blue-200 text-xs">나의 직장생활 스타일 파악</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🗺️</span>
            <div>
              <p className="text-white text-sm font-medium">노선 추천</p>
              <p className="text-blue-200 text-xs">유형에 맞는 서울 지하철 노선 매칭</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎮</span>
            <div>
              <p className="text-white text-sm font-medium">픽셀아트 시뮬레이션</p>
              <p className="text-blue-200 text-xs">나의 직장생활을 미리 체험해보세요</p>
            </div>
          </div>
        </div>

        <Link
          href="/subway-life-test/quiz"
          className="block w-full bg-blue-500 hover:bg-blue-400 active:bg-blue-600 text-white font-bold py-4 rounded-2xl transition-colors text-lg"
        >
          검사 시작하기 →
        </Link>

        <p className="text-white/40 text-xs mt-4">
          로그인 없이 무료로 검사할 수 있어요
        </p>
      </div>

      {/* 하단 정보 */}
      <p className="text-white/30 text-xs mt-8">
        약 3분 소요 · 8가지 유형 중 하나로 결과 제공
      </p>
    </main>
  );
}
