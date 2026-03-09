import { LifeType } from "@/lib/types";

export const LIFE_TYPES: Record<string, LifeType> = {
  "TYPE-A": {
    code: "TYPE-A",
    name: "태릉선수형",
    emoji: "🏅",
    description:
      "러닝도 좋고 헬스도 좋은 활동 마니아! 퇴근 후 운동이 일상인 당신에게는 올림픽공원과 한강이 가까운 동쪽 라인이 딱입니다. 활기찬 직장생활과 건강한 취미를 동시에!",
    recommendedLineId: "5",
    recommendedLineName: "5호선",
    recommendedLineColor: "#996CAC",
    recommendedStations: ["올림픽공원", "천호", "강동"],
    lifestyleTags: ["#헬스마니아", "#올림픽공원", "#한강러닝", "#활동적인삶"],
    pixelArtAssetKey: "gym",
  },
  "TYPE-B": {
    code: "TYPE-B",
    name: "갓생러형",
    emoji: "📚",
    description:
      "퇴근 후 강의·스터디카페로 직행하는 자기계발의 달인! 강남·역삼 일대의 수많은 스터디카페와 교육 인프라가 당신을 기다립니다. 성장을 멈추지 않는 갓생러의 성지.",
    recommendedLineId: "2",
    recommendedLineName: "2호선",
    recommendedLineColor: "#00A84D",
    recommendedStations: ["강남", "역삼", "선릉", "삼성"],
    lifestyleTags: ["#갓생러", "#강남역", "#스터디카페", "#자기계발"],
    pixelArtAssetKey: "study",
  },
  "TYPE-C": {
    code: "TYPE-C",
    name: "쩝쩝박사형",
    emoji: "🍱",
    description:
      "맛있는 점심이 하루의 원동력! 다양한 맛집이 즐비한 을지로·광화문 일대에서 매일 새로운 맛집 탐방을 즐겨보세요. 직장인의 숨은 성지를 발굴하는 맛집 큐레이터.",
    recommendedLineId: "1",
    recommendedLineName: "1호선",
    recommendedLineColor: "#0052A4",
    recommendedStations: ["을지로입구", "광화문", "종각", "시청"],
    lifestyleTags: ["#맛집탐방", "#을지로", "#광화문", "#점심러버"],
    pixelArtAssetKey: "restaurant",
  },
  "TYPE-D": {
    code: "TYPE-D",
    name: "힙스터형",
    emoji: "🎨",
    description:
      "감성 카페·전시·독립서점 탐방이 일상인 트렌드세터! 홍대·합정·망원의 힙한 감성 가득한 동네에서 나만의 라이프스타일을 만들어가세요. 문화와 예술이 숨쉬는 공간.",
    recommendedLineId: "6",
    recommendedLineName: "6호선",
    recommendedLineColor: "#CD7C2F",
    recommendedStations: ["망원", "합정", "상수", "홍대입구"],
    lifestyleTags: ["#힙스터", "#감성카페", "#전시회", "#합정망원"],
    pixelArtAssetKey: "cafe",
  },
  "TYPE-E": {
    code: "TYPE-E",
    name: "소확행형",
    emoji: "🌿",
    description:
      "퇴근 후 산책·공원 피크닉으로 소소한 행복을 찾는 당신! 양재천·도곡공원 등 자연이 가까운 강남 남쪽 라인에서 일과 휴식의 완벽한 밸런스를 찾으세요.",
    recommendedLineId: "3",
    recommendedLineName: "3호선",
    recommendedLineColor: "#EF7C1C",
    recommendedStations: ["양재", "도곡", "대치", "학여울"],
    lifestyleTags: ["#소확행", "#양재천", "#공원산책", "#피크닉"],
    pixelArtAssetKey: "park",
  },
  "TYPE-F": {
    code: "TYPE-F",
    name: "집순이·집돌이형",
    emoji: "🎮",
    description:
      "퇴근 후 바로 귀가, 집이 세상에서 제일 좋은 당신! 조용하고 주거 인프라가 좋은 마곡·가양 일대에서 편안한 집순이/집돌이 라이프를 즐기세요. 집이 곧 낙원.",
    recommendedLineId: "9",
    recommendedLineName: "9호선",
    recommendedLineColor: "#BDB092",
    recommendedStations: ["마곡나루", "가양", "양천향교"],
    lifestyleTags: ["#집순이", "#집돌이", "#마곡", "#홈라이프"],
    pixelArtAssetKey: "home",
  },
  "TYPE-G": {
    code: "TYPE-G",
    name: "인싸형",
    emoji: "🤝",
    description:
      "회식·모임·네트워킹을 사랑하는 진정한 인싸! 홍대·신촌·이대 일대의 활기찬 상권과 다양한 사람들이 모이는 곳에서 당신의 네트워크를 넓혀가세요. 모임의 중심은 바로 나!",
    recommendedLineId: "2",
    recommendedLineName: "2호선",
    recommendedLineColor: "#00A84D",
    recommendedStations: ["홍대입구", "신촌", "이대", "합정"],
    lifestyleTags: ["#인싸", "#홍대", "#네트워킹", "#모임러버"],
    pixelArtAssetKey: "social",
  },
  "TYPE-H": {
    code: "TYPE-H",
    name: "워라밸형",
    emoji: "🧘",
    description:
      "칼퇴하고 조용한 동네에서 공원 산책을 즐기는 진정한 워라밸 달인! 건대·어린이대공원 일대의 여유롭고 생활 인프라 좋은 동네에서 일과 삶의 균형을 완성하세요.",
    recommendedLineId: "7",
    recommendedLineName: "7호선",
    recommendedLineColor: "#747F00",
    recommendedStations: ["건대입구", "어린이대공원", "군자", "뚝섬유원지"],
    lifestyleTags: ["#워라밸", "#건대", "#어린이대공원", "#칼퇴"],
    pixelArtAssetKey: "balance",
  },
};

export function calculateResultType(answers: Record<number, 0 | 1>): LifeType {
  const scores = { activity: 0, social: 0, selfdev: 0, food: 0 };

  const axisByQuestion: Record<number, keyof typeof scores> = {
    1: "activity", 2: "activity", 3: "activity",
    4: "social", 5: "social", 6: "social",
    7: "selfdev", 8: "selfdev", 9: "selfdev",
    10: "food", 11: "food", 12: "food",
  };

  Object.entries(answers).forEach(([qId, answer]) => {
    const axis = axisByQuestion[Number(qId)];
    if (axis && answer === 0) scores[axis]++;
  });

  const isActive = scores.activity >= 2;
  const isSocial = scores.social >= 2;
  const isSelfDev = scores.selfdev >= 2;
  const isFood = scores.food >= 2;

  if (isActive && !isSocial) return LIFE_TYPES["TYPE-A"];
  if (isSelfDev && !isFood) return LIFE_TYPES["TYPE-B"];
  if (isFood && !isSocial) return LIFE_TYPES["TYPE-C"];
  if (!isActive && !isSocial && isFood) return LIFE_TYPES["TYPE-D"];
  if (isActive && isSocial) return LIFE_TYPES["TYPE-E"];
  if (!isActive && !isSocial && !isSelfDev) return LIFE_TYPES["TYPE-F"];
  if (isSocial && isFood) return LIFE_TYPES["TYPE-G"];
  return LIFE_TYPES["TYPE-H"];
}
