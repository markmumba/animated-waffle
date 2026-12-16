import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/RichText";
import { getNewsList, getNewsStory } from "@/lib/data/cms";
import "@/styles/news.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getNewsList()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getNewsStory((await params).slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.summary,
    openGraph: story.image ? { images: [{ url: story.image.src, width: story.image.width, height: story.image.height }] } : undefined,
  };
}

export default async function NewsStoryPage({ params }: Props) {
  const story = await getNewsStory((await params).slug);
  if (!story) notFound();

  // The featured photo often repeats as the first photo in the text; show it once.
  const blocks = story.blocks.filter((b, i) => !(i === 0 && b.type === "image" && b.src === story.image?.src));
  const related = (await getNewsList()).filter((s) => s.topic === story.topic && s.slug !== story.slug).slice(0, 3);

  return (
    <>
      <article className="article" aria-labelledby="story-title">
        <header className="article__head">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/news">News</Link> / <span aria-current="page">{story.topic}</span>
          </nav>
          <span className="meta">
            {story.topic}{" "}
            <span>
              · <time dateTime={story.date}>{story.dateLabel}</time> · {story.readMinutes} min read
            </span>
          </span>
          <h1 id="story-title">{story.title}</h1>
        </header>
        {story.image && (
          <figure className="article__photo">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              width={story.image.width}
              height={story.image.height}
              sizes="(max-width: 900px) 100vw, 1100px"
              preload
              fetchPriority="high"
            />
          </figure>
        )}
        <RichText blocks={blocks} className="prose article__body" />
      </article>

      {related.length > 0 && (
        <section className="section bg-mist" aria-labelledby="related-title">
          <div className="section-head">
            <div className="stack">
              <span className="eyebrow">More on {story.topic.toLowerCase()}</span>
              <h2 className="h2--sm" id="related-title">
                Related stories
              </h2>
            </div>
            <Link className="text-link" href="/news">
              All news <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="grid">
            {related.map((s) => (
              <li key={s.slug}>
                <Link className="card" href={s.href}>
                  <div
                    className="photo"
                    aria-hidden="true"
                    style={s.image ? { backgroundImage: `url(${s.image.src})` } : undefined}
                  />
                  <div>
                    <span className="meta">
                      {s.topic} <span>· {s.dateLabel}</span>
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
