import Image from "next/image";
import type { Block, Run } from "@/lib/data/cms";

function Runs({ runs }: { runs: Run[] }) {
  return runs.map((run, i) => {
    let node: React.ReactNode = run.t.split("\n").flatMap((line, j) => (j ? [<br key={j} />, line] : [line]));
    if (run.b) node = <strong>{node}</strong>;
    if (run.i) node = <em>{node}</em>;
    if (run.href) {
      const external = /^https?:/.test(run.href) && !run.href.includes("nudipu.org");
      node = (
        <a href={run.href} {...(external ? { rel: "noopener noreferrer" } : {})}>
          {node}
        </a>
      );
    }
    return <span key={i}>{node}</span>;
  });
}

/**
 * Story text as simple blocks: paragraphs, headings, lists, quotes and photos.
 * Headings start at h2 because the page title is the h1.
 */
export function RichText({ blocks, className = "prose" }: { blocks: Block[]; className?: string }) {
  return (
    <div className={className}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i}>
                <Runs runs={block.runs} />
              </p>
            );
          case "h2":
            return (
              <h2 key={i}>
                <Runs runs={block.runs} />
              </h2>
            );
          case "h3":
            return (
              <h3 key={i}>
                <Runs runs={block.runs} />
              </h3>
            );
          case "quote":
            return (
              <blockquote key={i}>
                <Runs runs={block.runs} />
              </blockquote>
            );
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Runs runs={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "image":
            return (
              <figure key={i}>
                {/* WordPress photos have no alt text yet; without one they are treated as decorative. */}
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  sizes="(max-width: 900px) 100vw, 760px"
                />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
        }
      })}
    </div>
  );
}
