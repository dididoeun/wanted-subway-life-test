import { SimulationStop } from "@/lib/types";

export const SIMULATION_DATA: Record<string, SimulationStop[]> = {
  "TYPE-A": [
    {
      station: { id: "olympic", name: "올림픽공원", lifestyleTags: ["#러닝", "#스포츠"] },
      lifestyleScene: "park",
      lifestyleEmoji: "🏃",
      lifestyleDescription: "올림픽공원에서 퇴근 후 러닝을 즐기는 직장인들의 성지",
      featuredJobs: [
        { id: "j1", company: "스포츠브랜드코리아", position: "마케팅 매니저", distanceFromStation: "도보 5분" },
        { id: "j2", company: "헬스케어스타트업", position: "프로덕트 매니저", distanceFromStation: "도보 8분" },
      ],
    },
    {
      station: { id: "cheonho", name: "천호", lifestyleTags: ["#헬스장", "#맛집"] },
      lifestyleScene: "gym",
      lifestyleEmoji: "💪",
      lifestyleDescription: "활기찬 상권과 피트니스 시설이 어우러진 동쪽의 핫플",
      featuredJobs: [
        { id: "j3", company: "피트니스앱스타트업", position: "iOS 개발자", distanceFromStation: "도보 3분" },
        { id: "j4", company: "강동구청", position: "데이터 분석가", distanceFromStation: "도보 10분" },
      ],
    },
  ],
  "TYPE-B": [
    {
      station: { id: "gangnam", name: "강남", lifestyleTags: ["#스터디카페", "#자기계발"] },
      lifestyleScene: "study",
      lifestyleEmoji: "📚",
      lifestyleDescription: "국내 최대 스터디카페 밀집 지역, 갓생러들의 집합소",
      featuredJobs: [
        { id: "j5", company: "카카오", position: "소프트웨어 엔지니어", distanceFromStation: "도보 7분" },
        { id: "j6", company: "에듀테크 스타트업", position: "커리큘럼 기획자", distanceFromStation: "도보 5분" },
      ],
    },
    {
      station: { id: "yeoksam", name: "역삼", lifestyleTags: ["#IT기업", "#스타트업"] },
      lifestyleScene: "office",
      lifestyleEmoji: "💻",
      lifestyleDescription: "테헤란로의 IT 심장부, 스타트업 생태계의 중심",
      featuredJobs: [
        { id: "j7", company: "테크스타트업", position: "프론트엔드 개발자", distanceFromStation: "도보 4분" },
        { id: "j8", company: "벤처캐피털", position: "투자 심사역", distanceFromStation: "도보 6분" },
      ],
    },
  ],
  "TYPE-C": [
    {
      station: { id: "euljiro", name: "을지로입구", lifestyleTags: ["#맛집", "#노포"] },
      lifestyleScene: "restaurant",
      lifestyleEmoji: "🍜",
      lifestyleDescription: "수십 년 전통의 맛집이 즐비한 직장인 점심의 성지",
      featuredJobs: [
        { id: "j9", company: "삼성화재", position: "데이터 사이언티스트", distanceFromStation: "도보 5분" },
        { id: "j10", company: "F&B 스타트업", position: "브랜드 마케터", distanceFromStation: "도보 8분" },
      ],
    },
    {
      station: { id: "gwanghwamun", name: "광화문", lifestyleTags: ["#대기업", "#역사"] },
      lifestyleScene: "city",
      lifestyleEmoji: "🏢",
      lifestyleDescription: "주요 대기업과 언론사가 밀집한 서울의 중심",
      featuredJobs: [
        { id: "j11", company: "KBS미디어", position: "콘텐츠 기획자", distanceFromStation: "도보 3분" },
        { id: "j12", company: "현대해상", position: "UX 디자이너", distanceFromStation: "도보 7분" },
      ],
    },
  ],
  "TYPE-D": [
    {
      station: { id: "mangwon", name: "망원", lifestyleTags: ["#감성카페", "#힙스터"] },
      lifestyleScene: "cafe",
      lifestyleEmoji: "☕",
      lifestyleDescription: "독립 카페와 빈티지 숍이 즐비한 힙스터들의 동네",
      featuredJobs: [
        { id: "j13", company: "패션브랜드", position: "비주얼 머천다이저", distanceFromStation: "도보 6분" },
        { id: "j14", company: "소셜미디어 에이전시", position: "콘텐츠 크리에이터", distanceFromStation: "도보 4분" },
      ],
    },
    {
      station: { id: "hapjeong", name: "합정", lifestyleTags: ["#전시회", "#갤러리"] },
      lifestyleScene: "gallery",
      lifestyleEmoji: "🎨",
      lifestyleDescription: "감성 넘치는 갤러리와 독립서점이 가득한 문화 공간",
      featuredJobs: [
        { id: "j15", company: "아트플랫폼", position: "서비스 기획자", distanceFromStation: "도보 5분" },
        { id: "j16", company: "인테리어 스타트업", position: "UI/UX 디자이너", distanceFromStation: "도보 3분" },
      ],
    },
  ],
  "TYPE-E": [
    {
      station: { id: "yangjae", name: "양재", lifestyleTags: ["#양재천", "#산책"] },
      lifestyleScene: "park",
      lifestyleEmoji: "🌿",
      lifestyleDescription: "양재천 따라 산책하며 퇴근하는 소확행 라이프의 시작",
      featuredJobs: [
        { id: "j17", company: "현대자동차", position: "소프트웨어 개발자", distanceFromStation: "도보 10분" },
        { id: "j18", company: "환경 스타트업", position: "서스테이너빌리티 매니저", distanceFromStation: "도보 8분" },
      ],
    },
    {
      station: { id: "dogok", name: "도곡", lifestyleTags: ["#공원", "#조용한동네"] },
      lifestyleScene: "suburb",
      lifestyleEmoji: "🏡",
      lifestyleDescription: "조용하고 쾌적한 주거 환경과 생활 인프라의 최적 조합",
      featuredJobs: [
        { id: "j19", company: "웰니스 기업", position: "HR 매니저", distanceFromStation: "도보 6분" },
        { id: "j20", company: "교육 기업", position: "교육 콘텐츠 기획자", distanceFromStation: "도보 5분" },
      ],
    },
  ],
  "TYPE-F": [
    {
      station: { id: "magok", name: "마곡나루", lifestyleTags: ["#LG사이언스파크", "#신도시"] },
      lifestyleScene: "home",
      lifestyleEmoji: "🏠",
      lifestyleDescription: "최신 오피스와 주거단지가 인접한 '출퇴근 5분' 드림",
      featuredJobs: [
        { id: "j21", company: "LG전자", position: "AI 연구원", distanceFromStation: "도보 5분" },
        { id: "j22", company: "바이오 스타트업", position: "데이터 엔지니어", distanceFromStation: "도보 8분" },
      ],
    },
    {
      station: { id: "gayang", name: "가양", lifestyleTags: ["#한강공원", "#조용한"] },
      lifestyleScene: "relax",
      lifestyleEmoji: "🛋️",
      lifestyleDescription: "한강이 가깝고 조용한 주거 지역, 집순이·집돌이의 천국",
      featuredJobs: [
        { id: "j23", company: "게임 스타트업", position: "게임 기획자", distanceFromStation: "도보 7분" },
        { id: "j24", company: "리모트 퍼스트 회사", position: "풀스택 개발자", distanceFromStation: "도보 4분" },
      ],
    },
  ],
  "TYPE-G": [
    {
      station: { id: "hongdae", name: "홍대입구", lifestyleTags: ["#클럽", "#모임"] },
      lifestyleScene: "social",
      lifestyleEmoji: "🎉",
      lifestyleDescription: "퇴근 후 회식과 모임이 끊이지 않는 인싸의 성지",
      featuredJobs: [
        { id: "j25", company: "엔터테인먼트 기업", position: "기획 MD", distanceFromStation: "도보 6분" },
        { id: "j26", company: "이벤트 기획사", position: "프로젝트 매니저", distanceFromStation: "도보 4분" },
      ],
    },
    {
      station: { id: "sinchon", name: "신촌", lifestyleTags: ["#대학가", "#청춘"] },
      lifestyleScene: "pub",
      lifestyleEmoji: "🍺",
      lifestyleDescription: "활기찬 대학가 분위기와 다양한 모임 공간이 가득",
      featuredJobs: [
        { id: "j27", company: "마케팅 에이전시", position: "소셜미디어 마케터", distanceFromStation: "도보 5분" },
        { id: "j28", company: "커뮤니티 플랫폼", position: "커뮤니티 매니저", distanceFromStation: "도보 7분" },
      ],
    },
  ],
  "TYPE-H": [
    {
      station: { id: "konkuk", name: "건대입구", lifestyleTags: ["#카페", "#여유"] },
      lifestyleScene: "balance",
      lifestyleEmoji: "🧘",
      lifestyleDescription: "칼퇴하고 여유로운 저녁을 즐길 수 있는 완벽한 워라밸 동네",
      featuredJobs: [
        { id: "j29", company: "핀테크 스타트업", position: "백엔드 개발자", distanceFromStation: "도보 6분" },
        { id: "j30", company: "헬스케어 기업", position: "프로덕트 디자이너", distanceFromStation: "도보 5분" },
      ],
    },
    {
      station: { id: "childrenpark", name: "어린이대공원", lifestyleTags: ["#공원", "#산책"] },
      lifestyleScene: "park",
      lifestyleEmoji: "🌳",
      lifestyleDescription: "퇴근 후 공원 산책으로 하루를 마무리하는 힐링 라이프",
      featuredJobs: [
        { id: "j31", company: "교육 플랫폼", position: "서비스 기획자", distanceFromStation: "도보 8분" },
        { id: "j32", company: "소셜 임팩트 기업", position: "프로그램 매니저", distanceFromStation: "도보 6분" },
      ],
    },
  ],
};
