import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DRAMAS, episodesOf, getDrama } from "@/data/dramas";
import ItemCard from "@/components/ItemCard";
import Disclosure from "@/components/Disclosure";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DRAMAS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const drama = getDrama(slug);
  if (!drama) return {};
  return {
    title: `${drama.title} 회차별 아이템 정리`,
    description: `${drama.title}에 나온 패션·소품 아이템을 회차별로 정리했습니다. ${drama.cast.join(", ")} 착장 정보와 비슷한 스타일 추천.`,
  };
}

export default async function DramaPage({ params }: Props) {
  const { slug } = await params;
  const drama = getDrama(slug);
  if (!drama) notFound();

  return (
    <>
      <div className="detail-head">
        <span className={`badge ${drama.status === "방영중" ? "live" : ""}`}>
          {drama.status}
        </span>
        <h1 className="detail-title">{drama.title} 아이템 정리</h1>
        <p className="prose" style={{ marginTop: 8 }}>
          {drama.broadcaster} · {drama.schedule} · {drama.cast.join(", ")}
        </p>
      </div>

      {episodesOf(drama).map((ep) => (
        <section key={ep}>
          <h2 className="ep-title">{ep}회</h2>
          <div className="item-grid">
            {drama.items
              .filter((i) => i.episode === ep)
              .map((item) => (
                <ItemCard key={item.id} drama={drama} item={item} />
              ))}
          </div>
        </section>
      ))}

      <Disclosure />
    </>
  );
}
