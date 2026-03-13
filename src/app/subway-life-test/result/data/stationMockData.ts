import type { PixelIconName } from "@/components/PixelIcon";

export interface Job {
  company: string;
  role: string;
  walkMinutes: number;
  jobUrl: string;
}

export interface MockStation {
  id: string;
  name: string;
  description: string;
  iconName: PixelIconName;
  lat: number;
  lng: number;
  jobs: Job[];
}

export const LINE_STATIONS: Record<string, MockStation[]> = {
  /** TYPE-A — 5호선 */
  "TYPE-A": [
    {
      id: "a-yeouido", name: "여의도",
      description: "한강 러닝 + 자전거 성지 🚴 퇴근 후 한강공원 직행",
      iconName: "heart", lat: 37.521578, lng: 126.924318,
      jobs: [
        { company: "미래에셋증권", role: "자산운용", walkMinutes: 5, jobUrl: "#" },
        { company: "KBS", role: "콘텐츠PD", walkMinutes: 8, jobUrl: "#" },
      ],
    },
    {
      id: "a-mapo", name: "마포",
      description: "홈트족 집결지 💪 피트니스 센터 밀집 지역",
      iconName: "dancing-man", lat: 37.539718, lng: 126.946043,
      jobs: [
        { company: "라인플러스", role: "UX리서처", walkMinutes: 3, jobUrl: "#" },
        { company: "신한카드", role: "데이터분석", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "a-gwanghwamun", name: "광화문",
      description: "청계천 러닝 코스 성지 🏃 퇴근 후 달리기 1순위",
      iconName: "sakura-tree", lat: 37.570545, lng: 126.976568,
      jobs: [
        { company: "네이버", role: "스포츠마케터", walkMinutes: 4, jobUrl: "#" },
        { company: "서울시청", role: "공공기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "a-wangsimni", name: "왕십리",
      description: "성동구 체육공원 인접 🏟️ 실내 클라이밍 스튜디오 밀집",
      iconName: "star", lat: 37.56197, lng: 127.037264,
      jobs: [
        { company: "현대자동차", role: "모빌리티기획", walkMinutes: 6, jobUrl: "#" },
        { company: "SK하이닉스", role: "반도체마케팅", walkMinutes: 9, jobUrl: "#" },
      ],
    },
    {
      id: "a-cheonho", name: "천호",
      description: "광나루 한강공원 10분 거리 🌊 러너들의 아지트",
      iconName: "scooter", lat: 37.538566, lng: 127.123539,
      jobs: [
        { company: "롯데면세점", role: "MD기획", walkMinutes: 4, jobUrl: "#" },
        { company: "GS리테일", role: "SCM기획", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "a-olympic", name: "올림픽공원",
      description: "올림픽공원 바로 앞 🏅 세계적 체육시설과 함께하는 일상",
      iconName: "sparkles", lat: 37.516217, lng: 127.130957,
      jobs: [
        { company: "FILA", role: "스포츠마케팅", walkMinutes: 2, jobUrl: "#" },
        { company: "나이키코리아", role: "리테일기획", walkMinutes: 5, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-B — 2호선 */
  "TYPE-B": [
    {
      id: "b-gyodae", name: "교대",
      description: "고시생과 직장인의 공존 📖 스터디카페 최고 밀집도",
      iconName: "book", lat: 37.493957, lng: 127.014631,
      jobs: [
        { company: "법무법인태평양", role: "리걸테크기획", walkMinutes: 3, jobUrl: "#" },
        { company: "김앤장", role: "경영지원", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "b-gangnam", name: "강남",
      description: "자기계발의 메카 🏫 학원·코딩부트캠프 밀집 1번지",
      iconName: "rocket", lat: 37.497958, lng: 127.027539,
      jobs: [
        { company: "카카오", role: "서비스기획", walkMinutes: 4, jobUrl: "#" },
        { company: "쿠팡", role: "프로덕트매니저", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "b-yeoksam", name: "역삼",
      description: "스타트업 성지 💻 강남대로 개발자들의 퇴근 후 스터디",
      iconName: "device-laptop", lat: 37.500658, lng: 127.03643,
      jobs: [
        { company: "토스", role: "iOS개발자", walkMinutes: 2, jobUrl: "#" },
        { company: "크래프톤", role: "게임기획", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "b-seolleung", name: "선릉",
      description: "선릉공원 점심 산책 🌿 갓생러의 낮 시간 충전 스팟",
      iconName: "coffee", lat: 37.504257, lng: 127.048174,
      jobs: [
        { company: "삼성SDS", role: "솔루션컨설턴트", walkMinutes: 3, jobUrl: "#" },
        { company: "LG CNS", role: "클라우드엔지니어", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "b-samsung", name: "삼성",
      description: "코엑스 도서관 & 컨퍼런스 📚 새벽부터 공부하는 직장인 집결",
      iconName: "star", lat: 37.508827, lng: 127.063203,
      jobs: [
        { company: "삼성전자", role: "DX전략기획", walkMinutes: 4, jobUrl: "#" },
        { company: "아마존코리아", role: "BD매니저", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "b-jamsil", name: "잠실",
      description: "롯데타워 야경 감상 후 독서 📖 성장하는 하루의 마무리",
      iconName: "sparkles", lat: 37.513305, lng: 127.100129,
      jobs: [
        { company: "롯데그룹", role: "디지털전략", walkMinutes: 3, jobUrl: "#" },
        { company: "넥슨코리아", role: "게임개발PM", walkMinutes: 8, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-C — 1호선 */
  "TYPE-C": [
    {
      id: "c-cheongnyangni", name: "청량리",
      description: "재래시장 밀집 🥩 저렴하고 다양한 먹거리 성지",
      iconName: "rice", lat: 37.580148, lng: 127.045063,
      jobs: [
        { company: "한국전력", role: "경영기획", walkMinutes: 5, jobUrl: "#" },
        { company: "한국철도공사", role: "서비스기획", walkMinutes: 4, jobUrl: "#" },
      ],
    },
    {
      id: "c-dongdaemun", name: "동대문",
      description: "24시간 먹자골목 🍖 야식 마니아들의 성지",
      iconName: "pizza-slice", lat: 37.57179, lng: 127.011383,
      jobs: [
        { company: "무신사", role: "MD기획", walkMinutes: 6, jobUrl: "#" },
        { company: "LF", role: "패션바이어", walkMinutes: 4, jobUrl: "#" },
      ],
    },
    {
      id: "c-jongno5", name: "종로5가",
      description: "광장시장 먹킷리스트 완성 🥚 빈대떡·마약김밥 필수 코스",
      iconName: "noodles", lat: 37.570971, lng: 127.0019,
      jobs: [
        { company: "국민은행", role: "디지털뱅킹기획", walkMinutes: 3, jobUrl: "#" },
        { company: "IBK기업은행", role: "IT기획", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "c-jongak", name: "종각",
      description: "골목 맛집 탐방 필수 📍 점심 줄 서는 직장인 1번지",
      iconName: "coffee", lat: 37.570203, lng: 126.983116,
      jobs: [
        { company: "포스코", role: "전략기획", walkMinutes: 4, jobUrl: "#" },
        { company: "SK텔레콤", role: "B2B마케팅", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "c-city-hall", name: "시청",
      description: "덕수궁 돌담길 런치 산책 🏛️ 을지로 힙 카페 거리 인접",
      iconName: "sakura-tree", lat: 37.56359, lng: 126.975407,
      jobs: [
        { company: "롯데호텔", role: "F&B기획", walkMinutes: 2, jobUrl: "#" },
        { company: "하나금융", role: "디지털혁신", walkMinutes: 5, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-D — 6호선 */
  "TYPE-D": [
    {
      id: "d-worldcup", name: "월드컵경기장",
      description: "메세나폴리스 대형 서점 📚 퇴근 후 책 한 권 집어 들기",
      iconName: "book", lat: 37.569439, lng: 126.899077,
      jobs: [
        { company: "LG유플러스", role: "서비스기획", walkMinutes: 4, jobUrl: "#" },
        { company: "KT", role: "미디어콘텐츠", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "d-mapo-gu", name: "마포구청",
      description: "마포 로컬 카페 투어 ☕ 아는 사람만 아는 숨은 맛집",
      iconName: "sparkles", lat: 37.563535, lng: 126.903326,
      jobs: [
        { company: "위메프", role: "커머스기획", walkMinutes: 3, jobUrl: "#" },
        { company: "11번가", role: "MD전략", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "d-mangwon", name: "망원",
      description: "망리단길 감성 카페 투어 ☕ 힙스터의 주중 성지",
      iconName: "coffee", lat: 37.556031, lng: 126.910129,
      jobs: [
        { company: "29CM", role: "브랜드마케팅", walkMinutes: 3, jobUrl: "#" },
        { company: "무신사", role: "콘텐츠기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "d-hapjeong", name: "합정",
      description: "독립서점 & 레코드샵 탐방 🎶 매일 새로운 발견",
      iconName: "electric-guitar", lat: 37.549033, lng: 126.913546,
      jobs: [
        { company: "SM엔터테인먼트", role: "콘텐츠기획", walkMinutes: 4, jobUrl: "#" },
        { company: "CJ ENM", role: "드라마PD", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "d-sangsu", name: "상수",
      description: "갤러리·전시 상시 운영 🎨 걸으면 만나는 예술 공간",
      iconName: "pencil", lat: 37.547704, lng: 126.92292,
      jobs: [
        { company: "카카오엔터", role: "웹툰기획", walkMinutes: 3, jobUrl: "#" },
        { company: "네이버웹툰", role: "작가지원", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "d-hongdae", name: "홍대입구",
      description: "프리마켓 & 공연 탐방 🎸 인디씬의 심장부",
      iconName: "music", lat: 37.556748, lng: 126.923643,
      jobs: [
        { company: "YG엔터테인먼트", role: "A&R", walkMinutes: 5, jobUrl: "#" },
        { company: "하이브", role: "IP사업기획", walkMinutes: 8, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-E — 3호선 */
  "TYPE-E": [
    {
      id: "e-yangjae", name: "양재",
      description: "양재천 벚꽃 산책 🌸 소소하지만 완벽한 퇴근 루틴",
      iconName: "sakura-tree", lat: 37.48466, lng: 127.03513,
      jobs: [
        { company: "현대자동차", role: "UX디자이너", walkMinutes: 4, jobUrl: "#" },
        { company: "기아", role: "제품기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "e-dogok", name: "도곡",
      description: "타워팰리스 뷰 카페 ☕ 프리미엄 한 잔의 여유",
      iconName: "coffee", lat: 37.491129, lng: 127.055694,
      jobs: [
        { company: "삼성화재", role: "디지털보험기획", walkMinutes: 3, jobUrl: "#" },
        { company: "NH농협보험", role: "상품기획", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "e-daechi", name: "대치",
      description: "학원가 조용한 카페 공부 📖 동네 전체가 자기계발 분위기",
      iconName: "book", lat: 37.494601, lng: 127.063449,
      jobs: [
        { company: "에듀테크기업", role: "콘텐츠기획", walkMinutes: 4, jobUrl: "#" },
        { company: "메가스터디", role: "서비스기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "e-hakyeoul", name: "학여울",
      description: "SETEC 전시 & 수영장 🏊 소확행 취미 생활의 거점",
      iconName: "heart", lat: 37.496757, lng: 127.070541,
      jobs: [
        { company: "LG전자", role: "CX기획", walkMinutes: 5, jobUrl: "#" },
        { company: "삼성전자", role: "B2C마케팅", walkMinutes: 8, jobUrl: "#" },
      ],
    },
    {
      id: "e-ilwon", name: "일원",
      description: "탄천 수변공원 피크닉 🌿 서울 속 자연을 만끽",
      iconName: "sakura-tree", lat: 37.48389, lng: 127.08416,
      jobs: [
        { company: "삼성서울병원", role: "헬스케어IT", walkMinutes: 3, jobUrl: "#" },
        { company: "분당서울대병원", role: "경영지원", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "e-suseo", name: "수서",
      description: "수서근린공원 조용한 산책 🌳 아무도 모르는 힐링 스팟",
      iconName: "sparkles", lat: 37.487507, lng: 127.101324,
      jobs: [
        { company: "SRT", role: "서비스기획", walkMinutes: 4, jobUrl: "#" },
        { company: "롯데렌탈", role: "모빌리티기획", walkMinutes: 7, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-F — 9호선 (좌표 직접 입력) */
  "TYPE-F": [
    {
      id: "f-magok", name: "마곡나루",
      description: "마곡중앙공원 산책 후 귀가 🏡 조용한 신도시의 여유",
      iconName: "house", lat: 37.558899, lng: 126.827639,
      jobs: [
        { company: "LG사이언스파크", role: "연구기획", walkMinutes: 3, jobUrl: "#" },
        { company: "코웨이", role: "IoT서비스기획", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "f-yangcheon", name: "양천향교",
      description: "양천향교 한옥 산책 🏯 조용하고 차분한 퇴근길",
      iconName: "sakura-tree", lat: 37.533695, lng: 126.862263,
      jobs: [
        { company: "양천구청", role: "스마트시티기획", walkMinutes: 3, jobUrl: "#" },
        { company: "서울에너지공사", role: "경영기획", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "f-gayang", name: "가양",
      description: "한강공원 가양지구 🌅 저녁 노을 감상 후 칼퇴",
      iconName: "heart", lat: 37.561048, lng: 126.854679,
      jobs: [
        { company: "SBS", role: "디지털미디어", walkMinutes: 4, jobUrl: "#" },
        { company: "CJ CGV", role: "콘텐츠기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "f-deungchon", name: "등촌",
      description: "생활 인프라 완벽 🛒 집 앞 모든 것이 갖춰진 동네",
      iconName: "sparkles", lat: 37.553200, lng: 126.879900,
      jobs: [
        { company: "GS건설", role: "스마트홈기획", walkMinutes: 4, jobUrl: "#" },
        { company: "현대건설", role: "부동산기획", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "f-yeomchang", name: "염창",
      description: "목동 주거지 인접 🏘️ 조용하고 안전한 귀갓길",
      iconName: "house", lat: 37.547200, lng: 126.869200,
      jobs: [
        { company: "한국방송통신대", role: "에듀테크기획", walkMinutes: 5, jobUrl: "#" },
        { company: "KBS미디어", role: "콘텐츠제작", walkMinutes: 8, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-G — 2호선 홍대구간 */
  "TYPE-G": [
    {
      id: "g-dangsan", name: "당산",
      description: "당산역 교차로 번화가 🎉 직장인 모임 1번지",
      iconName: "users", lat: 37.533877, lng: 126.902011,
      jobs: [
        { company: "GS홈쇼핑", role: "커머스기획", walkMinutes: 4, jobUrl: "#" },
        { company: "쿠팡플레이", role: "콘텐츠기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "g-hapjeong", name: "합정",
      description: "합정 카페 거리 ☕ 모임과 네트워킹의 중심지",
      iconName: "coffee", lat: 37.550025, lng: 126.914557,
      jobs: [
        { company: "버킷플레이스", role: "서비스기획", walkMinutes: 3, jobUrl: "#" },
        { company: "직방", role: "프로덕트매니저", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "g-hongdae", name: "홍대입구",
      description: "홍대 클럽데이 & 파티 🎊 인싸들의 주간 집결지",
      iconName: "sparkles", lat: 37.556748, lng: 126.923643,
      jobs: [
        { company: "SM엔터", role: "팬덤기획", walkMinutes: 4, jobUrl: "#" },
        { company: "카카오엔터", role: "IP마케팅", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "g-sinchon", name: "신촌",
      description: "연대·이대 주변 회식 거리 🍻 다양한 사람들과의 만남",
      iconName: "beer", lat: 37.555153, lng: 126.93689,
      jobs: [
        { company: "현대카드", role: "마케팅기획", walkMinutes: 5, jobUrl: "#" },
        { company: "신한금융", role: "핀테크기획", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "g-ewha", name: "이대",
      description: "이대 앞 트렌디한 맛집 순례 🍴 인싸 먹방 코스",
      iconName: "noodles", lat: 37.556734, lng: 126.945897,
      jobs: [
        { company: "아모레퍼시픽", role: "브랜드마케팅", walkMinutes: 3, jobUrl: "#" },
        { company: "LG생활건강", role: "디지털마케팅", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "g-chungjungno", name: "충정로",
      description: "미디어 기업 밀집 📺 업계 최신 트렌드와 함께",
      iconName: "electric-guitar", lat: 37.559742, lng: 126.964455,
      jobs: [
        { company: "중앙그룹", role: "콘텐츠기획", walkMinutes: 4, jobUrl: "#" },
        { company: "조선미디어", role: "디지털전략", walkMinutes: 6, jobUrl: "#" },
      ],
    },
  ],

  /** TYPE-H — 7호선 */
  "TYPE-H": [
    {
      id: "h-myeonmok", name: "면목",
      description: "면목천 산책로 🌿 퇴근길 소소한 자연 힐링",
      iconName: "sparkles", lat: 37.588671, lng: 127.087503,
      jobs: [
        { company: "중랑구청", role: "스마트도시기획", walkMinutes: 4, jobUrl: "#" },
        { company: "서울주택공사", role: "도시재생기획", walkMinutes: 7, jobUrl: "#" },
      ],
    },
    {
      id: "h-junggok", name: "중곡",
      description: "조용한 주거 지역 🏡 퇴근 후 완벽한 휴식 보장",
      iconName: "house", lat: 37.565877, lng: 127.084291,
      jobs: [
        { company: "한국가스공사", role: "경영기획", walkMinutes: 4, jobUrl: "#" },
        { company: "동서식품", role: "마케팅기획", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "h-gunja", name: "군자",
      description: "용답동 조용한 카페 ☕ 7시 이후 고요한 퇴근길",
      iconName: "clock", lat: 37.557151, lng: 127.079484,
      jobs: [
        { company: "서울교통공사", role: "IT기획", walkMinutes: 3, jobUrl: "#" },
        { company: "서울시설공단", role: "스마트시티", walkMinutes: 5, jobUrl: "#" },
      ],
    },
    {
      id: "h-children-park", name: "어린이대공원",
      description: "어린이대공원 퇴근 후 조깅 🌳 세상에서 제일 큰 동네 공원",
      iconName: "sakura-tree", lat: 37.547962, lng: 127.07465,
      jobs: [
        { company: "SK이노베이션", role: "그린에너지기획", walkMinutes: 5, jobUrl: "#" },
        { company: "한화솔루션", role: "신사업기획", walkMinutes: 8, jobUrl: "#" },
      ],
    },
    {
      id: "h-konkuk", name: "건대입구",
      description: "커먼그라운드 & 로컬 맛집 🍔 워라밸의 저녁을 즐기기",
      iconName: "coffee", lat: 37.540882, lng: 127.071103,
      jobs: [
        { company: "카카오게임즈", role: "프로덕트기획", walkMinutes: 3, jobUrl: "#" },
        { company: "넷마블", role: "사업개발", walkMinutes: 6, jobUrl: "#" },
      ],
    },
    {
      id: "h-ttukseom", name: "뚝섬유원지",
      description: "뚝섬 한강공원 저녁 산책 🌙 칼퇴 후 나만의 황금 1시간",
      iconName: "heart", lat: 37.531558, lng: 127.066714,
      jobs: [
        { company: "넥슨", role: "게임기획", walkMinutes: 4, jobUrl: "#" },
        { company: "컴투스", role: "글로벌마케팅", walkMinutes: 7, jobUrl: "#" },
      ],
    },
  ],
};
