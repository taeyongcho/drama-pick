export const SITE = {
  name: "드라마픽",
  slogan: "드라마 속 그 아이템, 바로 찾기",
  // 배포 후 실제 도메인으로 교체하세요 (sitemap/OG 태그에 사용됩니다)
  url: "https://drama-pick.vercel.app",
  description:
    "드라마에 나온 패션·소품 아이템을 회차별로 정리하고, 정품과 비슷한 스타일 상품까지 한 번에 찾아주는 큐레이션 서비스",
};

// 공정위 표시광고법 대가성 명시 문구 — 모든 아이템 페이지에 노출됩니다.
export const DISCLOSURE =
  "이 페이지의 상품 링크는 쿠팡 파트너스 등 제휴 마케팅 활동의 일환이며, 구매 시 운영자가 일정액의 수수료를 제공받을 수 있습니다.";

// 쿠팡 파트너스 가입 전 임시 링크(일반 검색). 수익이 발생하려면
// 파트너스에서 발급받은 딥링크로 교체해야 합니다. README 참고.
export function coupangSearch(query: string): string {
  return `https://www.coupang.com/np/search?q=${encodeURIComponent(query)}`;
}
