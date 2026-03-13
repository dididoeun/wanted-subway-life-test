export interface StationCoord {
  name: string;
  lat: number;
  lng: number;
}

export const STATION_COORDS: Record<string, StationCoord[]> = {
  "TYPE-A": [
    { name: "올림픽공원", lat: 37.516217, lng: 127.130957 },
    { name: "천호",      lat: 37.538566, lng: 127.123539 },
    { name: "강동",      lat: 37.53581,  lng: 127.13249  },
  ],
  "TYPE-B": [
    { name: "강남", lat: 37.497958, lng: 127.027539 },
    { name: "역삼", lat: 37.500658, lng: 127.03643  },
    { name: "선릉", lat: 37.504257, lng: 127.048174 },
    { name: "삼성", lat: 37.508827, lng: 127.063203 },
  ],
  "TYPE-C": [
    { name: "종각",     lat: 37.570203, lng: 126.983116 },
    { name: "시청",     lat: 37.56359,  lng: 126.975407 },
    { name: "을지로입구", lat: 37.565998, lng: 126.982569 },
    { name: "광화문",   lat: 37.570545, lng: 126.976568 },
  ],
  "TYPE-D": [
    { name: "망원",    lat: 37.556031, lng: 126.910129 },
    { name: "합정",    lat: 37.549033, lng: 126.913546 },
    { name: "상수",    lat: 37.547704, lng: 126.92292  },
    { name: "홍대입구", lat: 37.556748, lng: 126.923643 },
  ],
  "TYPE-E": [
    { name: "양재",   lat: 37.48466,  lng: 127.03513  },
    { name: "도곡",   lat: 37.491129, lng: 127.055694 },
    { name: "대치",   lat: 37.494601, lng: 127.063449 },
    { name: "학여울", lat: 37.496757, lng: 127.070541 },
  ],
  "TYPE-F": [
    { name: "마곡나루", lat: 37.558899, lng: 126.827639 },
    { name: "가양",    lat: 37.561048, lng: 126.854679 },
    { name: "양천향교", lat: 37.533695, lng: 126.862263 },
  ],
  "TYPE-G": [
    { name: "홍대입구", lat: 37.556748, lng: 126.923643 },
    { name: "신촌",    lat: 37.555153, lng: 126.93689  },
    { name: "이대",    lat: 37.556734, lng: 126.945897 },
    { name: "합정",    lat: 37.550025, lng: 126.914557 },
  ],
  "TYPE-H": [
    { name: "건대입구",    lat: 37.540882, lng: 127.071103 },
    { name: "어린이대공원", lat: 37.547962, lng: 127.07465  },
    { name: "군자",       lat: 37.557151, lng: 127.079484 },
    { name: "뚝섬유원지",  lat: 37.531558, lng: 127.066714 },
  ],
};
