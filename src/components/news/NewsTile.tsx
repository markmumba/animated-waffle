import Image from "next/image";
import Link from "next/link";
import type { NewsStory } from "@/lib/data/cms";

/**
 * A news story as a tile (docs/DESIGN-GUIDE.md, "Tiles"): photo, topic and
 * date, title. Summaries are left off because some imported ones are cut
 * mid-sentence; the wide variant shows it for the lead story.
 */
export function NewsTile({ story, wide = false, as: Tag = "li" }: { story: NewsStory; wide?: boolean; as?: "li" | "article" }) {
  return (
    <Tag className={wide ? "tile tile--wide" : "tile"}>
      <div className="tile__photo">
        {story.image && (
          <Image
            src={story.image.src}
            alt=""
            fill
            sizes={wide ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 100vw, 33vw"}
            style={{ objectFit: "cover" }}
          />
        )}
      </div>
      <div className="tile__body">
        <p className="meta-label">
          {story.topic} · <time dateTime={story.date}>{story.dateLabel}</time>
          {wide && <> · {story.readMinutes} min read</>}
        </p>
        <h3 className={wide ? "tile__title--lg" : undefined}>
          <Link href={story.href}>{story.title}</Link>
        </h3>
        {wide && <p>{story.summary}</p>}
      </div>
    </Tag>
  );
}
