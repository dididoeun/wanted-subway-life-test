import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LIFE_TYPES } from "@/lib/data/lifeTypes";
import { ResultView } from "./ResultView";

interface Props {
  searchParams: Promise<{ type?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { type } = await searchParams;
  const lifeType = LIFE_TYPES[type ?? ""];
  if (!lifeType) return { title: "결과 | 원티드" };

  return {
    title: `${lifeType.name} | 직장생활 유형 검사`,
    description: lifeType.description,
    openGraph: {
      title: `나는 ${lifeType.name}!`,
      description: lifeType.description,
    },
  };
}

export default async function ResultPage({ searchParams }: Props) {
  const { type } = await searchParams;
  const typeCode = type ?? "TYPE-H";
  const lifeType = LIFE_TYPES[typeCode];

  if (!lifeType) notFound();

  return <ResultView typeCode={typeCode} lifeType={lifeType} />;
}
