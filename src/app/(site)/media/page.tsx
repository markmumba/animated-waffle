import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { VideoBrowser, VideoFacts } from "@/components/media/VideoBrowser";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { getMediaContent, getResources, getSiteSettings } from "@/lib/data/cms";
import "@/styles/media.css";

export const metadata: Metadata = {
  title: "Videos and media",
  description:
    "Watch NUDIPU documentaries, TV features and event videos, many with sign language, and read our press statements and publications.",
};

export default async function MediaPage() {
  const [{ videos, featured, printFeatures, channelUrl }, resources] = await Promise.all([getMediaContent(), getResources()]);
  const { contact, telHref } = getSiteSettings();
  const press = resources.filter((r) => r.type === "Press release");

  return (
    <>
      <section className="mda-head bg-navy" aria-labelledby="m-title">
        <DataSource kind="cms" detail='global "media": featuredVideo' />
        <div className="mda-head__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Videos and media</span>
          </nav>
          <h1 className="h1" id="m-title">
            See the work for yourself.
          </h1>
          <p className="lead">
            Documentaries, TV features and messages from NUDIPU and the people we work with.
          </p>
          <a className="text-link" href={channelUrl}>
            NUDIPU on YouTube <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="mda-head__video">
          <VideoPlayer video={featured} sizes="(max-width: 900px) 100vw, 55vw" priority />
          <h2>{featured.title}</h2>
          <VideoFacts video={featured} />
        </div>
      </section>

      <section className="section" aria-labelledby="v-title">
        <DataSource kind="cms" detail='"videos" · hosted on YouTube' />
        <div className="section-head mda-section-head">
          <h2 className="h2--sm" id="v-title">
            All videos
          </h2>
          <p>Videos play from YouTube, which may set cookies once you press play.</p>
        </div>
        <VideoBrowser videos={videos} />
      </section>

      <section className="section bg-mist" aria-label="Press statements and print">
        <DataSource kind="cms" detail='"resources" (press releases) + global "media": printFeatures' />
        <div className="mda-reading">
          <div>
            <h2 id="ps-title">Press statements</h2>
            <ul aria-labelledby="ps-title">
              {press.map((r) => (
                <li key={r.slug}>
                  <a href={r.files[0].href}>{r.title}</a>
                  <span>
                    {r.files[0].format}, added {r.dateLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 id="pf-title">In print</h2>
            <ul aria-labelledby="pf-title">
              {printFeatures.map((item) => (
                <li key={item.title}>
                  <a href={item.href}>{item.title}</a>
                  <span>
                    {item.body} PDF, {item.size}.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section mda-press" aria-labelledby="j-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <div>
          <h2 className="h2--sm" id="j-title">
            Writing about disability?
          </h2>
          <p>Journalists and researchers can contact us for interviews, comment or photos.</p>
        </div>
        <div className="btn-row">
          <a className="btn btn--primary" href={`mailto:${contact.email}?subject=Media%20enquiry`}>
            Email {contact.email}
          </a>
          <a className="btn btn--outline" href={telHref(contact.phones[0])}>
            Call {contact.phones[0]}
          </a>
        </div>
      </section>
    </>
  );
}
