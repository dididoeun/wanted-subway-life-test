import Link from "next/link";
import type { Metadata } from "next";
import { PixelLayout } from "@/components/PixelLayout";
import { PixelIcon } from "@/components/PixelIcon";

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
    <PixelLayout>
      <div className="flex flex-col items-center justify-center px-4 py-10">
        {/* 로고 */}
        <div className="mb-6 font-pixel text-xs tracking-widest" style={{ color: "#1a1a6e" }}>
          WANTED
        </div>

        {/* 메인 카드 */}
        <div className="w-full max-w-sm bg-white p-6 pixel-box">
          {/* 아이콘 */}
          <div className="text-center mb-5">
            <div className="inline-block animate-pixel-float">
              <PixelIcon name="locomotive" size={64} />
            </div>
          </div>

          {/* 타이틀 */}
          <h1
            className="font-pixel text-center mb-2 leading-loose"
            style={{ fontSize: 18, color: "#1a1a6e" }}
          >
            직장생활<br />유형 검사
          </h1>
          <p className="text-center text-xs text-gray-500 mb-5">
            나의 직장생활 유형 × 서울 지하철 노선 매칭
          </p>

          {/* 시작 버튼 */}
          <Link
            href="/subway-life-test/quiz"
            className="pixel-btn w-full py-4 font-bold text-sm text-white flex items-center justify-center gap-2"
            style={{ background: "#22c55e" }}
          >
            검사 시작하기
            <PixelIcon name="arrow-right" size={16} />
          </Link>

          <p className="text-center text-xs text-gray-400 mt-3">
            로그인 없이 무료로 검사할 수 있어요
          </p>
        </div>

        {/* 하단 안내 */}
        <p className="font-pixel mt-6 text-center" style={{ fontSize: 8, color: "#1a5276", lineHeight: 2 }}>
          약 3분 소요 · 8가지 유형
        </p>
      </div>
    </PixelLayout>
  );
}
