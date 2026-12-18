import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DataSource } from "@/components/DataSource";
import { RichText } from "@/components/RichText";
import { getOpportunity, getOpportunityList } from "@/lib/data/cms";
import "@/styles/youth.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getOpportunityList()).map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await getOpportunity((await params).slug);
  return o ? { title: o.title, description: o.summary } : {};
}

/**
 * Every part of this page depends on the slug, so there is no shared shell worth prefetching.
 * The page blocks on navigation instead of streaming behind Suspense, which would leave the
 * article hidden until JavaScript runs (node_modules/next/dist/docs/messages/instant-shell-url-data.md).
 */
export const instant = false;

export default async function OpportunityPage({ params }: Props) {
  const o = await getOpportunity((await params).slug);
  if (!o) notFound();

  return (
    <article className="article" aria-labelledby="opp-title">
      <DataSource kind="cms" detail='"opportunities" · imported from nudipu.org' />
      <header className="article__head">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/youth#opportunities">Opportunities</Link> /{" "}
          <span aria-current="page">{o.type}</span>
        </nav>
        <span className="meta">
          {o.type}{" "}
          <span>
            · Posted <time dateTime={o.date}>{o.postedLabel}</time>
          </span>
        </span>
        <h1 id="opp-title">{o.title}</h1>
        <dl className="oppfacts">
          <div>
            <dt>Status</dt>
            <dd className={o.status === "Open" ? "oppfacts__open" : undefined}>{o.status}</dd>
          </div>
          <div>
            <dt>Deadline</dt>
            <dd>{o.deadline ? <time dateTime={o.deadline}>{o.deadlineLabel}</time> : "See the advert below"}</dd>
          </div>
        </dl>
        {o.status === "Closed" && (
          <p className="oppnote" role="note">
            This opportunity has closed. It stays here for reference.{" "}
            <Link href="/youth#opportunities">See what is open now</Link>.
          </p>
        )}
        {(o.applyHref || o.documents.length > 0) && (
          <div className="btn-row">
            {o.applyHref && o.status === "Open" && (
              <a className="btn btn--primary" href={o.applyHref} rel="noopener noreferrer">
                Apply on the jobsite <span aria-hidden="true">→</span>
              </a>
            )}
            {o.documents.map((d) => (
              <a className="btn btn--outline btn--sm" href={d.href} key={d.href}>
                {d.title} <span className="rhero__fmt">({d.format})</span>
              </a>
            ))}
          </div>
        )}
      </header>
      <RichText blocks={o.blocks} className="prose article__body" />
    </article>
  );
}
