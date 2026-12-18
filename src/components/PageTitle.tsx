import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  /** The page's h1: plain, like "News". */
  title: string;
  /** One line under the title. */
  intro?: ReactNode;
  /** Breadcrumb label for this page; defaults to the title. */
  crumb?: string;
  /** Pages between Home and this one, e.g. [{ href: "/news", label: "News" }]. */
  trail?: { href: string; label: string }[];
  /** Anything that belongs in the page top, such as a search field. */
  children?: ReactNode;
};

/**
 * Plain-title page top (docs/DESIGN-GUIDE.md, "Page tops"), for text-led pages:
 * mist band, breadcrumb, left-aligned title and an intro line.
 */
export function PageTitle({ title, intro, crumb, trail = [], children }: Props) {
  return (
    <header className="page-top">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {trail.map((t) => (
          <span key={t.href}>
            {" / "}
            <Link href={t.href}>{t.label}</Link>
          </span>
        ))}{" "}
        / <span aria-current="page">{crumb ?? title}</span>
      </nav>
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
      {children}
    </header>
  );
}
