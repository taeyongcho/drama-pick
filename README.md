# 드라마픽 (drama-pick)

**드라마 속 그 아이템, 바로 찾기** — 드라마에 나온 패션·소품을 회차별로 정리하고
제휴 링크(쿠팡 파트너스 등)로 수익을 만드는 큐레이션 사이트입니다.

첫 드라마로 SBS 금토 드라마 **《재벌X형사 2》**(2026)가 등록되어 있습니다.

## 실행 방법

```bash
npm install
npm run dev   # http://localhost:3000
```

배포는 [Vercel](https://vercel.com)에 저장소를 연결하면 끝입니다 (설정 불필요).
배포 후 `lib/site.ts`의 `url`을 실제 도메인으로 바꿔주세요 (sitemap/OG에 사용).

## 아이템 추가하는 법

모든 콘텐츠는 `data/dramas.ts` 파일 하나에 있습니다. DB가 없으므로
아이템 추가 = 이 파일 수정 후 push (Vercel이 자동 재배포).

```ts
{
  id: "ep6-navy-coat",          // URL 슬러그 (영문, 유일해야 함)
  episode: 6,
  character: "이진이수",
  actor: "안보현",
  category: "아우터",
  emoji: "🧥",
  name: "네이비 캐시미어 코트",
  brand: "브랜드명",             // 확인된 경우에만
  sceneNote: "어떤 장면에서 나왔는지 한 줄",
  buyUrl: "제휴 딥링크",
  similar: [{ label: "비슷한 스타일", url: "제휴 딥링크", priceHint: "5만원대" }],
  verified: true,               // 브랜드 미확정이면 false → "확인 중" 배지 표시
}
```

## ⚠️ 수익화 전 필수 작업

1. **쿠팡 파트너스 가입** → <https://partners.coupang.com>
2. 현재 `buyUrl`/`similar.url`은 **일반 쿠팡 검색 링크(수익 없음)** 입니다.
   파트너스 대시보드에서 **딥링크를 발급받아 교체**해야 수수료가 발생합니다.
3. 대가성 문구는 모든 아이템 페이지·푸터에 이미 포함되어 있습니다
   (`lib/site.ts`의 `DISCLOSURE`). 문구를 지우면 표시광고법 위반 소지가 있으니 유지하세요.
4. 패션 카테고리는 링크프라이스(무신사·29CM 등 연동)를 병행하면 수수료율이 더 좋습니다.

## 저작권 원칙

- 방송 캡처 이미지를 쓰지 않습니다 (카드에 이모지 썸네일 사용). 캡처 업로드는 방송사 저작권 침해 소지가 있습니다.
- 배우 사진을 상업적으로 쓰지 않습니다 (퍼블리시티권).
- 상품 이미지가 필요해지면 제휴 프로그램이 공식 제공하는 상품 이미지 API를 사용하세요.

## 구조

```
app/
  page.tsx                        # 홈 (방영중 드라마 + 최신 아이템)
  drama/[slug]/page.tsx           # 드라마별 회차 아이템 목록
  drama/[slug]/item/[id]/page.tsx # 아이템 상세 (SEO 핵심 페이지)
  about/page.tsx                  # 소개 + 제휴 고지
  sitemap.ts, robots.ts           # SEO
data/dramas.ts                    # 모든 콘텐츠 (드라마/아이템)
lib/site.ts                       # 사이트 설정, 대가성 문구, 링크 헬퍼
components/                       # 아이템 카드, 고지 배너
```

