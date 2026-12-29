import Link from "next/link";
import { DRAMAS } from "@/data/dramas";
import ItemCard from "@/components/ItemCard";

export default function Home() {
  const live = DRAMAS.filter((d) => d.status === "방영중");
  const ended = DRAMAS.filter((d) => d.status === "종영");
  const latestItems = DRAMAS.flatMap((d) =>
    d.items.map((item) => ({ drama: d, item }))
  )
    .sort(
      (a, b) =>
        (a.drama.status === "방영중" ? 0 : 1) -
          (b.drama.status === "방영중" ? 0 : 1) ||
        b.item.episode - a.item.episode
    )
    .slice(0, 8);

  return (
    <>
      <section className="hero">
        <h1>
          드라마 속 <em>그 아이템</em>, 여기서 찾으세요
        </h1>
        <p>
          방영 직후 회차별로 정리되는 착장·소품 정보와 비슷한 스타일
          추천까지
        </p>
      </section>

      <h2 className="section-title">📺 지금 방영 중</h2>
      {live.map((d) => (
        <Link key={d.slug} href={`/drama/${d.slug}`} className="drama-card">
          <span className="badge live">● {d.status}</span>
          <h3>{d.title}</h3>
          <div className="drama-meta">
            {d.broadcaster} · {d.schedule} · {d.cast.join(", ")}
          </div>
          <p className="syno">{d.synopsis}</p>
        </Link>
      ))}

      <h2 className="section-title">🆕 최신 아이템</h2>
      <div className="item-grid">
        {latestItems.map(({ drama, item }) => (
          <ItemCard key={item.id} drama={drama} item={item} />
        ))}
      </div>

      {ended.length > 0 && (
        <>
          <h2 className="section-title">🗂 종영 드라마</h2>
          {ended.map((d) => (
            <Link
              key={d.slug}
              href={`/drama/${d.slug}`}
              className="drama-card"
            >
              <span className="badge">{d.status}</span>
              <h3>{d.title}</h3>
              <div className="drama-meta">
                {d.broadcaster} · {d.schedule} · {d.cast.join(", ")}
              </div>
              <p className="syno">{d.synopsis}</p>
            </Link>
          ))}
        </>
      )}
    </>
  );
}
