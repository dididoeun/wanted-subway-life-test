import { NextRequest, NextResponse } from "next/server";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const typeCode = searchParams.get("type") ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  // TODO: Satori 또는 Vercel OG Image로 실제 이미지 생성
  // 현재는 메타데이터만 반환
  return NextResponse.json({
    title: `${lifeType.emoji} ${lifeType.name}`,
    description: lifeType.description,
    recommendedLine: lifeType.recommendedLineName,
    color: lifeType.recommendedLineColor,
    tags: lifeType.lifestyleTags,
  });
}
