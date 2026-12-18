import Image from "next/image";
import Link from "next/link";

type Props = {
  /** The page's h1: plain, like "About us". */
  title: string;
  /** One line under the title; the place for a slogan. */
  intro: string;
  /** Breadcrumb label for this page; defaults to the title. */
  crumb?: string;
  photo: { src: string; alt: string; position?: string };
};

/**
 * Photo banner page top (docs/DESIGN-GUIDE.md, "Page tops"): one full-width
 * photo with breadcrumb, title and intro on the same dark fade as the
 * homepage slideshow. On phones the text sits under the photo, on black.
 */
export function PageBanner({ title, intro, crumb, photo }: Props) {
  return (
    <section className="banner" aria-labelledby="page-title">
      <div className="banner__photo">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: photo.position ?? "center" }}
        />
      </div>
      <div className="banner__text">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">{crumb ?? title}</span>
        </nav>
        <h1 id="page-title">{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
