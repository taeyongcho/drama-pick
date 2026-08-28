import Link from "next/link";
import type { Drama, Item } from "@/data/dramas";

export default function ItemCard({
  drama,
  item,
}: {
  drama: Drama;
  item: Item;
}) {
  return (
    <Link href={`/drama/${drama.slug}/item/${item.id}`} className="item-card">
      <div className="item-thumb" aria-hidden>
        {item.emoji}
      </div>
      <div className="item-body">
        <div className="cat">
          {item.category}
          {!item.verified && " · 브랜드 확인 중"}
        </div>
        <h4>{item.name}</h4>
        <div className="who">
          {item.episode}회 · {item.character} ({item.actor})
        </div>
      </div>
    </Link>
  );
}
