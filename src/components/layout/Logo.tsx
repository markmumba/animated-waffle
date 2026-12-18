import Image from "next/image";
import Link from "next/link";

/** The official NUDIPU logo with the name beside it. */
export function Logo() {
  return (
    <Link className="logo" href="/">
      {/* Empty alt: the name is written beside it. */}
      <Image className="logo__mark" src="/images/nudipu-logo.png" alt="" width={46} height={46} preload />
      <span className="stack">
        <span className="logo__name">
          NUDIPU<span className="sr-only"> home page</span>
        </span>
        <span className="logo__tag">Uganda · since 1987</span>
      </span>
    </Link>
  );
}
