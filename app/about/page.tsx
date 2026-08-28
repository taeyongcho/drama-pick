import type { Metadata } from "next";
import { DISCLOSURE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "소개",
  description: `${SITE.name} 서비스 소개와 제휴 마케팅 고지`,
};

export default function AboutPage() {
  return (
    <div className="prose" style={{ padding: "40px 0" }}>
      <h1 className="detail-title" style={{ color: "var(--text)" }}>
        {SITE.name} 소개
      </h1>

      <h2>무엇을 하는 곳인가요?</h2>
      <p>
        {SITE.name}은 드라마에 등장한 패션·소품 아이템을 회차별로 정리하고,
        정품 정보와 비슷한 스타일의 상품을 함께 추천하는 큐레이션
        서비스입니다.
      </p>

      <h2>수익 구조 고지</h2>
      <p>{DISCLOSURE}</p>

      <h2>저작권 안내</h2>
      <ul>
        <li>
          방송 화면 캡처 이미지를 사용하지 않습니다. 아이템 정보는 텍스트로
          정리합니다.
        </li>
        <li>방송사·제작사·출연 배우와 무관한 팬 큐레이션 서비스입니다.</li>
        <li>
          문제가 되는 콘텐츠가 있다면 알려주세요. 확인 후 즉시
          조치하겠습니다.
        </li>
      </ul>

      <h2>아이템 제보</h2>
      <p>
        &ldquo;이 장면에 나온 아이템 브랜드를 안다!&rdquo; 하시면 제보해
        주세요. 확인 후 반영합니다.
      </p>
    </div>
  );
}
