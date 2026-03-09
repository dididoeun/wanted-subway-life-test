import { QuizQuestion } from "@/lib/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 활동성 (1~3)
  {
    id: 1,
    axis: "activity",
    emoji: "🏃",
    text: "퇴근 후 내 이상적인 저녁은?",
    optionA: { label: "헬스장 or 러닝 — 땀 흘려야 개운하지!", value: 0 },
    optionB: { label: "소파 or 침대 — 움직임 최소화가 행복이야", value: 1 },
  },
  {
    id: 2,
    axis: "activity",
    emoji: "☀️",
    text: "주말 아침, 나는?",
    optionA: { label: "일찍 일어나 운동이나 아웃도어 활동 즐기기", value: 0 },
    optionB: { label: "늦잠 자고 브런치 먹으며 여유롭게 시작", value: 1 },
  },
  {
    id: 3,
    axis: "activity",
    emoji: "🚴",
    text: "점심시간에 나는?",
    optionA: { label: "회사 주변 산책이나 스트레칭으로 몸 풀기", value: 0 },
    optionB: { label: "자리에서 쉬거나 유튜브 보며 에너지 충전", value: 1 },
  },
  // 사교성 (4~6)
  {
    id: 4,
    axis: "social",
    emoji: "🍻",
    text: "팀 회식이 잡혔다! 나의 반응은?",
    optionA: { label: "오예! 팀원들이랑 어울리는 거 너무 좋아", value: 0 },
    optionB: { label: "...얼른 끝나고 집 가고 싶다(속마음)", value: 1 },
  },
  {
    id: 5,
    axis: "social",
    emoji: "👥",
    text: "점심을 먹는다면?",
    optionA: { label: "동료들이랑 같이 먹어야 재미있지!", value: 0 },
    optionB: { label: "혼밥이 편해, 내 페이스대로 먹고 싶어", value: 1 },
  },
  {
    id: 6,
    axis: "social",
    emoji: "🎉",
    text: "새로운 사람을 만나는 네트워킹 행사가 생겼다. 나는?",
    optionA: { label: "인맥 넓히는 기회! 적극적으로 참여해야지", value: 0 },
    optionB: { label: "낯선 사람들 사이에서 에너지 소모... 패스", value: 1 },
  },
  // 자기계발 (7~9)
  {
    id: 7,
    axis: "selfdev",
    emoji: "📖",
    text: "퇴근 후 남는 시간이 생겼다! 나는?",
    optionA: { label: "온라인 강의나 자격증 공부 — 성장하는 나!!", value: 0 },
    optionB: { label: "넷플릭스 or 게임 — 오늘 고생했으니 쉬어야지", value: 1 },
  },
  {
    id: 8,
    axis: "selfdev",
    emoji: "💻",
    text: "워크숍이나 세미나 초대를 받았다면?",
    optionA: { label: "좋아! 새로운 걸 배울 수 있는 기회잖아", value: 0 },
    optionB: { label: "업무도 힘든데 퇴근 후까지 공부라니... 고민돼", value: 1 },
  },
  {
    id: 9,
    axis: "selfdev",
    emoji: "🎯",
    text: "나의 이상적인 커리어 성장 방식은?",
    optionA: { label: "사이드 프로젝트·부업·스터디 — 끊임없이 도전!", value: 0 },
    optionB: { label: "본업에 충실하면서 워라밸 지키는 것이 최고", value: 1 },
  },
  // 식도락 (10~12)
  {
    id: 10,
    axis: "food",
    emoji: "🍜",
    text: "오늘 점심 메뉴를 결정하는 기준은?",
    optionA: { label: "SNS에서 본 그 맛집, 어제부터 벼르고 있었어", value: 0 },
    optionB: { label: "회사 근처 편의점이나 구내식당이면 충분해", value: 1 },
  },
  {
    id: 11,
    axis: "food",
    emoji: "☕",
    text: "새로 생긴 카페를 발견했다! 나는?",
    optionA: { label: "무조건 들어가봐야지, 이게 소소한 즐거움이지", value: 0 },
    optionB: { label: "아무 카페나 다 똑같아, 아는 곳이 편해", value: 1 },
  },
  {
    id: 12,
    axis: "food",
    emoji: "🍽️",
    text: "퇴근 후 저녁은?",
    optionA: { label: "오늘은 분위기 있는 레스토랑! 맛집 탐방 가즈아", value: 0 },
    optionB: { label: "배달 시켜 놓고 집에서 편하게 먹는 게 최고야", value: 1 },
  },
];
