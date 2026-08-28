import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DRAMAS, getItem } from "@/data/dramas";
import Disclosure from "@/components/Disclosure";

type Props = { params: Promise<{ slug: string; id: string }> };

export function generateStaticParams() {
  return DRAMAS.flatMap((d) =>
    d.items.map((i) => ({ slug: d.slug, id: i.id }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, id } = await params;
  const found = getItem(slug, id);
  if (!found) return {};
  const { drama, item } = found;
  return {
    // "재벌X형사2 3회 안보현 시계" 같은 검색 유입을 노린 타이틀
    title: `${drama.title} ${item.episode}회 ${item.actor} ${item.category} — ${item.name}`,
    description: `${item.sceneNote} 정품 정보와 비슷한 스타일 상품 추천.`,
  };
}

export default async function ItemPage({ params }: Props) {
  const { slug, id } = await params;
  const found = getItem(slug, id);
  if (!found) notFound();
  const { drama, item } = found;

  return (
    <>
      <div className="detail-head">
        <div className="crumb">
          <Link href="/">홈</Link> ›{" "}
          <Link href={`/drama/${drama.slug}`}>{drama.title}</Link> ›{" "}
          {item.episode}회
        </div>
        <h1 className="detail-title">
          {item.emoji} {drama.title} {item.episode}회 {item.character}(
          {item.actor})의 {item.name}
        </h1>
        {!item.verified && (
          <p className="prose" style={{ marginTop: 8 }}>
            <span className="badge pending">브랜드 확인 중</span> 정확한
            브랜드가 확인되면 업데이트됩니다.
          </p>
        )}
      </div>

      <div className="scene-note">🎬 {item.sceneNote}</div>

      <div className="buy-list">
        <a
          className="buy-btn primary"
          href={item.buyUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          <span>
            {item.brand ? `${item.brand} 정품 보러가기` : "같은 스타일 찾아보기"}
          </span>
          <span>→</span>
        </a>
        {item.similar.map((s) => (
          <a
            key={s.url}
            className="buy-btn"
            href={s.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
          >
            <span>{s.label}</span>
            <span className="price">{s.priceHint ?? ""} →</span>
          </a>
        ))}
      </div>

      <Disclosure />

      <div className="prose">
        <h2>이 아이템이 나온 드라마</h2>
        <p>
          <Link href={`/drama/${drama.slug}`}>
            {drama.title} 전체 아이템 보러가기 →
          </Link>
        </p>
      </div>
    </>
  );
}
