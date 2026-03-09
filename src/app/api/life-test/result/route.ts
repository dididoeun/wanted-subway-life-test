import { NextRequest, NextResponse } from "next/server";
import { calculateResultType } from "@/lib/data/lifeTypes";
import { QuizAnswers } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const answers: QuizAnswers = body.answers;

    if (!answers || typeof answers !== "object") {
      return NextResponse.json({ error: "Invalid answers" }, { status: 400 });
    }

    const resultType = calculateResultType(answers);

    return NextResponse.json({
      typeCode: resultType.code,
      typeName: resultType.name,
      typeEmoji: resultType.emoji,
      description: resultType.description,
      recommendedLineId: resultType.recommendedLineId,
      recommendedLineName: resultType.recommendedLineName,
      lifestyleTags: resultType.lifestyleTags,
    });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
