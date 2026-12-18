import type { Metadata } from "next";
import { DataSource } from "@/components/DataSource";
import { PageTitle } from "@/components/PageTitle";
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
      <PageTitle
        title="Videos and Media"
        intro="Documentaries, TV features and messages from NUDIPU and the people we work with, many with sign language."
      >
        <a className="btn btn--outline" href={channelUrl}>
          NUDIPU on YouTube
        </a>
      </PageTitle>

      <section className="sec" aria-labelledby="feat-title">
        <DataSource kind="cms" detail='global "media": featuredVideo' />
        <h2 className="sec-title" id="feat-title">
          Featured Video
        </h2>
        <div className="mda-feature">
          <VideoPlayer video={featured} sizes="(max-width: 900px) 100vw, 960px" priority />
          <h3>{featured.title}</h3>
          <VideoFacts video={featured} />
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="v-title">
        <DataSource kind="cms" detail='"videos" · hosted on YouTube' />
        <h2 className="sec-title" id="v-title">
          All Videos
        </h2>
        <p className="sec-sub">Videos play from YouTube, which may set cookies once you press play.</p>
        <VideoBrowser videos={videos} />
      </section>

      <section className="sec" aria-label="Press statements and print">
        <DataSource kind="cms" detail='"resources" (press releases) + global "media": printFeatures' />
        <div className="mda-reading">
          <div>
            <h2 className="sec-title sec-title--left" id="ps-title">
              Press Statements
            </h2>
            <ul className="list-rows" aria-labelledby="ps-title">
              {press.map((r) => (
                <li key={r.slug}>
                  <a className="list-row" href={r.files[0].href}>
                    <span className="list-row__type">{r.files[0].format}</span>
                    <strong>{r.title}</strong>
                    <span>Added {r.dateLabel}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="sec-title sec-title--left" id="pf-title">
              In Print
            </h2>
            <ul className="list-rows" aria-labelledby="pf-title">
              {printFeatures.map((item) => (
                <li key={item.title}>
                  <a className="list-row" href={item.href}>
                    <span className="list-row__type">PDF, {item.size}</span>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-wrap" aria-labelledby="j-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <div className="cta">
          <h2 id="j-title">Writing about disability?</h2>
          <p>Journalists and researchers can contact us for interviews, comment or photos.</p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`mailto:${contact.email}?subject=Media%20enquiry`}>
              Email {contact.email}
            </a>
            <a className="btn btn--outline" href={telHref(contact.phones[0])}>
              Call {contact.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
