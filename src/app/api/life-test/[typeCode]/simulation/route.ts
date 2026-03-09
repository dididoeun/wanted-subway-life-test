import { NextRequest, NextResponse } from "next/server";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";
import { SIMULATION_DATA } from "@/lib/data/simulationData";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ typeCode: string }> }
) {
  const { typeCode } = await params;
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) {
    return NextResponse.json({ error: "Invalid type code" }, { status: 404 });
  }

  const stops = SIMULATION_DATA[typeCode] ?? [];

  return NextResponse.json({
    typeCode,
    typeName: lifeType.name,
    recommendedLineName: lifeType.recommendedLineName,
    recommendedLineColor: lifeType.recommendedLineColor,
    stops,
  });
}
