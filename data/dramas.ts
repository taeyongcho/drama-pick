import { coupangSearch } from "@/lib/site";

export type SimilarLink = {
  label: string; // 예: "비슷한 스타일 저렴이"
  url: string;
  priceHint?: string; // 예: "3만원대"
};

export type Item = {
  id: string; // URL에 쓰이는 고유 슬러그 (영문/숫자/하이픈)
  episode: number; // 등장 회차
  character: string; // 극중 인물
  actor: string; // 배우
  category: string; // 예: 수트, 시계, 아우터
  emoji: string; // 카드 썸네일용 (캡처 이미지 대신 사용 — 저작권 안전)
  name: string; // 아이템 이름 (검색 키워드가 되므로 구체적으로)
  brand?: string; // 확인된 경우에만
  sceneNote: string; // 어떤 장면에서 나왔는지 한 줄 설명
  buyUrl: string; // 정품 또는 대표 구매 링크 (파트너스 딥링크로 교체)
  similar: SimilarLink[]; // 유사 상품 (실제 수익의 핵심)
  verified: boolean; // 브랜드 확정 여부. false면 화면에 "확인 중" 배지 표시
};

export type Drama = {
  slug: string;
  title: string;
  broadcaster: string;
  schedule: string;
  year: number;
  status: "방영중" | "종영";
  cast: string[];
  synopsis: string;
  items: Item[];
};

export const DRAMAS: Drama[] = [
  {
    slug: "flex-x-cop-2",
    title: "재벌X형사 2",
    broadcaster: "SBS",
    schedule: "금·토 밤 9시 50분",
    year: 2026,
    status: "방영중",
    cast: ["안보현", "정은채", "곽시양"],
    synopsis:
      "재벌 3세 이진이수가 재력과 인맥, 두뇌로 사건을 해결하는 수사극 시즌 2. 명품 수트와 슈퍼카가 쏟아지는 '재벌 형사'의 귀환.",
    items: [
      {
        id: "ep1-skyblue-suit",
        episode: 1,
        character: "이진이수",
        actor: "안보현",
        category: "수트",
        emoji: "🕴️",
        name: "스카이블루 수트 셋업",
        sceneNote:
          "1회 등장 신에서 기존 형사물 문법을 깨는 스카이블루 수트로 '재벌 형사' 캐릭터를 각인시킨 그 착장.",
        buyUrl: coupangSearch("남자 스카이블루 수트 셋업"),
        similar: [
          {
            label: "비슷한 무드 라이트블루 셋업",
            url: coupangSearch("남자 라이트블루 정장 셋업"),
            priceHint: "10만원대",
          },
          {
            label: "여름용 린넨 블렌드 버전",
            url: coupangSearch("남자 린넨 수트 하늘색"),
            priceHint: "7만원대",
          },
        ],
        verified: false,
      },
      {
        id: "ep2-black-velvet-jacket",
        episode: 2,
        character: "이진이수",
        actor: "안보현",
        category: "아우터",
        emoji: "🖤",
        name: "블랙 벨벳 재킷 + 보타이",
        sceneNote:
          "갈라 파티 잠입 신. 올백 헤어에 블랙 벨벳 재킷과 보타이를 매치한 포멀 룩.",
        buyUrl: coupangSearch("남자 블랙 벨벳 자켓"),
        similar: [
          {
            label: "비슷한 벨벳 블레이저",
            url: coupangSearch("남자 벨벳 블레이저"),
            priceHint: "8만원대",
          },
          {
            label: "포인트 보타이",
            url: coupangSearch("남자 블랙 보타이"),
            priceHint: "1만원대",
          },
        ],
        verified: false,
      },
      {
        id: "ep3-dress-watch",
        episode: 3,
        character: "이진이수",
        actor: "안보현",
        category: "시계",
        emoji: "⌚",
        name: "실버 드레스 워치",
        sceneNote:
          "취조 신에서 팔짱을 낄 때마다 잡히는 손목 클로즈업. 수트 소매 아래 실버 브레이슬릿 워치.",
        buyUrl: coupangSearch("남자 메탈 드레스 워치"),
        similar: [
          {
            label: "비슷한 무드 메탈 시계",
            url: coupangSearch("남자 실버 메탈 시계"),
            priceHint: "5만원대",
          },
          {
            label: "미니멀 화이트 다이얼",
            url: coupangSearch("남자 화이트 다이얼 시계"),
            priceHint: "3만원대",
          },
        ],
        verified: false,
      },
      {
        id: "ep4-hyera-biker-jacket",
        episode: 4,
        character: "주혜라",
        actor: "정은채",
        category: "아우터",
        emoji: "🏍️",
        name: "블랙 바이커 재킷",
        sceneNote:
          "강력팀 새 팀장 주혜라의 바이크 등장 신. 카리스마를 완성한 블랙 레더 바이커 재킷.",
        buyUrl: coupangSearch("여성 레더 바이커 자켓"),
        similar: [
          {
            label: "비슷한 스타일 라이더 재킷",
            url: coupangSearch("여성 블랙 라이더 자켓"),
            priceHint: "6만원대",
          },
          {
            label: "베건 레더 버전",
            url: coupangSearch("여성 비건레더 자켓"),
            priceHint: "4만원대",
          },
        ],
        verified: false,
      },
      {
        id: "ep5-sunglasses",
        episode: 5,
        character: "이진이수",
        actor: "안보현",
        category: "선글라스",
        emoji: "🕶️",
        name: "블랙 스퀘어 선글라스",
        sceneNote: "잠복 수사 신. 차 안에서 착용한 스퀘어 프레임 선글라스.",
        buyUrl: coupangSearch("남자 스퀘어 선글라스"),
        similar: [
          {
            label: "비슷한 프레임 저렴이",
            url: coupangSearch("남자 블랙 선글라스"),
            priceHint: "2만원대",
          },
        ],
        verified: false,
      },
    ],
  },
];

export function getDrama(slug: string): Drama | undefined {
  return DRAMAS.find((d) => d.slug === slug);
}

export function getItem(
  slug: string,
  id: string
): { drama: Drama; item: Item } | undefined {
  const drama = getDrama(slug);
  const item = drama?.items.find((i) => i.id === id);
  return drama && item ? { drama, item } : undefined;
}

export function episodesOf(drama: Drama): number[] {
  return [...new Set(drama.items.map((i) => i.episode))].sort((a, b) => a - b);
}
