import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NewsTile } from "@/components/news/NewsTile";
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
    openGraph: story.image
      ? { images: [{ url: story.image.src, width: story.image.width, height: story.image.height }] }
      : undefined,
  };
}

/**
 * Every part of this page depends on the slug, so there is no shared shell worth prefetching.
 * The page blocks on navigation instead of streaming behind Suspense, which would leave the
 * article hidden until JavaScript runs (node_modules/next/dist/docs/messages/instant-shell-url-data.md).
 */
export const instant = false;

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
        <section className="sec sec--mist" aria-labelledby="related-title">
          <h2 className="sec-title" id="related-title">
            Related Stories
          </h2>
          <ul className="tiles tiles--3">
            {related.map((s) => (
              <NewsTile story={s} key={s.slug} />
            ))}
          </ul>
          <p className="sec-all">
            <Link className="btn btn--outline" href="/news">
              All news
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
