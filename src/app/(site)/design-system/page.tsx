import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { contrast, isHex, rating, readTokens, tokenMap, type Token } from "@/lib/tokens";
import "@/styles/design-system.css";

export const metadata: Metadata = {
  title: "Design system",
  description: "NUDIPU website design tokens and components.",
  robots: { index: false, follow: false },
};

// Text and background pairs the site uses, checked against WCAG 2.2 AA (1.4.3).
const TEXT_PAIRS: [text: string, background: string, where: string][] = [
  ["--navy", "--white", "Headings and main text"],
  ["--body", "--white", "Paragraphs"],
  ["--muted", "--white", "Captions, dates"],
  ["--deep", "--white", "Links, tags"],
  ["--white", "--deep", "Primary button"],
  ["--white", "--deep-hover", "Primary button, hover"],
  ["--navy", "--cyan", "Cyan sections and buttons"],
  ["--navy", "--sun", "Sun buttons and pills"],
  ["--navy", "--mist", "Pale sections"],
  ["--muted", "--mist", "Captions on pale sections"],
  ["--white", "--navy", "Headings on navy"],
  ["--on-navy-strong", "--navy", "Lead text on navy"],
  ["--on-navy", "--navy", "Paragraphs on navy"],
  ["--on-navy-2", "--navy", "Details on navy, footer legal"],
  ["--on-navy-2", "--navy-2", "Details on navy cards"],
  ["--cyan", "--navy", "Eyebrows and active links on navy"],
  ["--sun", "--navy-2", "Opportunity types on navy cards"],
  ["--green", "--green-bg", "Status badges"],
  ["--warn", "--white", "Warnings"],
  ["--white", "--cyan", "Never used: fails"],
];

// Outlines that show where a control is, checked against WCAG 2.2 AA (1.4.11, 3:1).
const CONTROL_PAIRS: [border: string, background: string, where: string][] = [
  ["--border-control", "--white", "Inputs, chips, icon buttons"],
  ["--border-control", "--mist", "Inputs on pale sections"],
  ["--rule-dark-strong", "--navy-2", "Story tabs on navy"],
  ["--navy", "--white", "Focus ring, navy inner edge, on light backgrounds"],
  ["--sun", "--navy", "Focus ring, sun outline, on navy"],
  ["--sun", "--white", "Sun alone on white: why the ring has a navy edge"],
  ["--rule", "--white", "Decorative dividers: not for controls"],
];

export default function DesignSystemPage() {
  const groups = readTokens();
  const tokens = tokenMap(groups);
  const hex = (name: string) => tokens.get(name)?.value ?? "#000000";
  const group = (name: string) => groups.find((g) => g.name === name)?.tokens ?? [];

  const colourGroups = groups.filter((g) => g.tokens.some((t) => isHex(t.value)));

  return (
    <div className="ds">
      <header className="ds-intro">
        <span className="eyebrow">Internal reference</span>
        <h1 className="h2">NUDIPU design system</h1>
        <p className="lead">
          Every colour, size and timing on the site comes from <code>src/styles/tokens.css</code>. This page reads
          that file when the site is built, so it always matches the code. Use a token instead of typing a value,
          and add a token here before using a new one.
        </p>
        <nav aria-label="On this page" className="ds-toc">
          {["Colours", "Contrast", "Typography", "Spacing", "Corners and shadows", "Motion and layout", "Components"].map(
            (name) => (
              <a key={name} href={`#${slug(name)}`}>
                {name}
              </a>
            ),
          )}
        </nav>
      </header>

      <Section title="Colours">
        {colourGroups.map((g) => (
          <div key={g.name} className="ds-block">
            <h3>{g.name}</h3>
            <ul className="ds-swatches">
              {g.tokens.filter((t) => isHex(t.value)).map((t) => (
                <li key={t.name} className="ds-swatch">
                  <span className="ds-swatch__chip" style={{ background: `var(${t.name})` }} />
                  <code>{t.name}</code>
                  <span className="ds-value">{t.value}</span>
                  <span className="ds-desc">{t.description}</span>
                  <span className="ds-desc">
                    {contrast(t.value, hex("--white")).toFixed(2)}:1 on white ·{" "}
                    {contrast(t.value, hex("--navy")).toFixed(2)}:1 on navy
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="ds-block">
          <h3>Overlays and placeholders</h3>
          <ul className="ds-swatches">
            {group("Overlays").map((t) => (
              <li key={t.name} className="ds-swatch">
                <span className="ds-swatch__chip ds-swatch__chip--overlay" style={{ background: `var(${t.name})` }} />
                <code>{t.name}</code>
                <span className="ds-desc">{t.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Contrast">
        <p className="ds-note">
          WCAG 2.2 AA asks for 4.5:1 for text (3:1 for text 24px and up, or 19px bold), and 3:1 for the outline that
          shows where a control is. Cyan and sun only ever carry navy text.
        </p>
        <ContrastTable title="Text on backgrounds" minimum={4.5} pairs={TEXT_PAIRS} hex={hex} />
        <ContrastTable title="Control outlines and focus ring" minimum={3} pairs={CONTROL_PAIRS} hex={hex} />
      </Section>

      <Section title="Typography">
        <p className="ds-note">
          Atkinson Hyperlegible Next, designed by the Braille Institute for low-vision readers, in weights 400, 700
          and 800. Headings use weight 800. Sizes are in rem, so they grow with the visitor’s browser text size and the
          site’s own accessibility settings.
        </p>
        <table className="ds-table">
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Size</th>
              <th scope="col">Use</th>
              <th scope="col">Sample</th>
            </tr>
          </thead>
          <tbody>
            {[...group("Font sizes")].reverse().map((t) => (
              <tr key={t.name}>
                <td><code>{t.name}</code></td>
                <td>{t.value}</td>
                <td>{t.description}</td>
                <td>
                  <span className="ds-type-sample" style={{ fontSize: `var(${t.name})` }}>
                    Every person counts
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ds-columns">
          <TokenList title="Line heights" tokens={group("Line heights")} />
          <TokenList title="Font weights" tokens={group("Font weights")} />
          <TokenList title="Letter spacing" tokens={group("Letter spacing")} />
        </div>
      </Section>

      <Section title="Spacing">
        <p className="ds-note">
          A 4px grid. Half steps (6, 10, 14, 18 and 22px) are for padding inside small controls.
        </p>
        <ul className="ds-spacing">
          {group("Spacing").map((t) => (
            <li key={t.name}>
              <code>{t.name}</code>
              <span className="ds-value">{t.value}</span>
              <span className="ds-spacing__bar" style={{ width: `var(${t.name})` }} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Corners and shadows">
        <ul className="ds-tiles">
          {group("Corner radius").map((t) => (
            <li key={t.name}>
              <span className="ds-tile" style={{ borderRadius: `var(${t.name})` }} />
              <code>{t.name}</code>
              <span className="ds-value">{t.value}</span>
              <span className="ds-desc">{t.description}</span>
            </li>
          ))}
        </ul>
        <ul className="ds-tiles">
          {group("Shadows").map((t) => (
            <li key={t.name}>
              <span className="ds-tile ds-tile--white" style={{ boxShadow: `var(${t.name})` }} />
              <code>{t.name}</code>
              <span className="ds-desc">{t.description}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Motion and layout">
        <p className="ds-note">
          Anything that moves must stop or tone down for people who turn on reduced motion in their device settings.
          The slideshow starts paused for them, and the programme cards open without sliding.
        </p>
        <div className="ds-columns">
          <TokenList title="Motion" tokens={group("Motion")} />
          <TokenList title="Layout" tokens={group("Layout")} />
          <TokenList title="Breakpoints" tokens={group("Breakpoints (reference only)")} />
        </div>
      </Section>

      <Section title="Components">
        <div className="ds-block">
          <h3>Buttons</h3>
          <p className="ds-note">At least 44px tall so they are easy to tap. Tab to one to see the focus ring.</p>
          <div className="ds-demo">
            <a className="btn btn--primary" href="#components">Primary</a>
            <a className="btn btn--navy" href="#components">Navy</a>
            <a className="btn btn--sun" href="#components">Sun</a>
            <a className="btn btn--cyan" href="#components">Cyan</a>
            <a className="btn btn--outline" href="#components">Outline</a>
            <a className="btn btn--primary btn--sm" href="#components">Small</a>
          </div>
          <div className="ds-demo ds-demo--navy">
            <a className="btn btn--sun" href="#components">Sun on navy</a>
            <a className="btn btn--cyan" href="#components">Cyan on navy</a>
            <a className="btn btn--outline-light" href="#components">Outline light</a>
          </div>
        </div>

        <div className="ds-block">
          <h3>Labels</h3>
          <div className="ds-demo">
            <span className="eyebrow">Eyebrow</span>
            <span className="pill pill--sun">Pill</span>
            <span className="tag">Tag</span>
            <span className="status">Ongoing</span>
            <a className="text-link" href="#components">Text link</a>
          </div>
        </div>

        <div className="ds-block">
          <h3>Chips</h3>
          <p className="ds-note">Filters that switch on and off. Each one says whether it is on with aria-pressed.</p>
          <div className="chips">
            <button className="chip" type="button" aria-pressed="true">All topics</button>
            <button className="chip" type="button" aria-pressed="false">Advocacy</button>
            <button className="chip" type="button" aria-pressed="false">Education</button>
          </div>
        </div>

        <div className="ds-block">
          <h3>Search field</h3>
          <form className="search ds-search" role="search" action="/search">
            <label className="sr-only" htmlFor="ds-search">Search the site</label>
            <input id="ds-search" name="q" placeholder="Search the site" />
            <button className="btn btn--primary btn--sm" type="submit">Search</button>
          </form>
        </div>

        <div className="ds-block">
          <h3>Photo placeholder</h3>
          <div className="photo ds-photo" role="img" aria-label="Placeholder photo">
            <span className="photo__caption">Photo caption</span>
          </div>
        </div>
      </Section>
    </div>
  );
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z]+/g, "-");
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="ds-section" id={slug(title)} aria-labelledby={`${slug(title)}-title`}>
      <h2 id={`${slug(title)}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function TokenList({ title, tokens }: { title: string; tokens: Token[] }) {
  return (
    <div className="ds-block">
      <h3>{title}</h3>
      <dl className="ds-list">
        {tokens.map((t) => (
          <div key={t.name}>
            <dt><code>{t.name}</code></dt>
            <dd>
              <span className="ds-value">{t.value}</span> {t.description}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ContrastTable({
  title,
  minimum,
  pairs,
  hex,
}: {
  title: string;
  minimum: number;
  pairs: [string, string, string][];
  hex: (name: string) => string;
}) {
  return (
    <div className="ds-block">
      <h3>{title}</h3>
      <table className="ds-table">
        <thead>
          <tr>
            <th scope="col">Sample</th>
            <th scope="col">Foreground</th>
            <th scope="col">Background</th>
            <th scope="col">Ratio</th>
            <th scope="col">Result</th>
            <th scope="col">Where</th>
          </tr>
        </thead>
        <tbody>
          {pairs.map(([fg, bg, where]) => {
            const ratio = contrast(hex(fg), hex(bg));
            const passes = ratio >= minimum;
            const sample: CSSProperties =
              minimum === 3
                ? { background: `var(${bg})`, boxShadow: `inset 0 0 0 3px var(${fg})` }
                : { background: `var(${bg})`, color: `var(${fg})` };
            return (
              <tr key={fg + bg}>
                <td>
                  <span className="ds-sample" style={sample}>
                    {minimum === 3 ? "" : "Aa"}
                  </span>
                </td>
                <td><code>{fg}</code></td>
                <td><code>{bg}</code></td>
                <td>{ratio.toFixed(2)}:1</td>
                <td>
                  <span className={passes ? "ds-pass" : "ds-fail"}>
                    {minimum === 3 ? (passes ? "Passes 3:1" : "Fails") : rating(ratio)}
                  </span>
                </td>
                <td>{where}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
