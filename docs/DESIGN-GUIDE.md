# Page design guide

How NUDIPU pages look, written down from the homepage so the other pages can follow it. Use this when you build or restyle a page. The reasons behind the bigger choices (typeface, contrast, wording) are in `docs/DESIGN-DECISIONS.md`.

**Where this style came from.** NUDIPU keeps pointing at three sites as "the design we want": [MJAP](https://mjap.mak.ac.ug/), [Kampala Imaging Centre](https://kampalaimagingcentre.com) and [NOA Group](https://noagroupofcompanies.com). What they share is a plain, formal, photo-led look: a solid header, a full-width photo slideshow, white pages with coloured bands, centred section titles and simple cards. MJAP, a Makerere health programme, is the closest model. We take the look, not the problems: no pop-ups, no text straight on busy photos, and no slideshow that can't be paused.

## The look in one paragraph

White pages with a few strong colour bands. A solid white header with a large logo. Big real photos of members. Plain titles that say what a section is ("Our Impact", "What We Do", "Latest News"), centred, with a short cyan bar under them. Cards that are flat, white, lightly outlined and slightly rounded, always showing their text. Black for the slideshow and the footer, deep blue for the numbers band, cyan for highlights. Nothing floats, glows, tilts or grows on hover.

## Colours

NUDIPU's colours are **cyan blue, white and black**. Use the tokens in `src/styles/tokens.css`; never type a colour into a page's CSS.

| Token | Value | Use it for |
|---|---|---|
| `--white` | #FFFFFF | Page background, cards |
| `--black` | #111111 | Text, slideshow band, footer, dark boxes |
| `--black-2` | #1F1F1F | Cards and placeholders on black |
| `--deep` | #00699A | Links, primary buttons, the numbers band |
| `--cyan` | #1FB5EC | Highlight buttons, title bars, labels on black, focus ring |
| `--mist` | #E9F7FD | Pale section background, pale boxes |
| `--body` / `--muted` | #333333 / #4D4D4D | Paragraphs / dates and captions |
| `--rule` | #D9D9D9 | Card outlines and dividers |

**Contrast rules (WCAG 2.2 AA):**

- Cyan only ever carries **black** text. White on cyan fails.
- White text sits only on `--deep` or `--black`.
- Text links on white or mist are `--deep`, never cyan.

**How much of each.** Most of a page is white, with one or two mist sections. A page gets at most one strong band (deep blue or black) besides the footer. Cyan is for small things: buttons, the bar under titles, labels, the active slide marker.

## Page structure

Every page is a stack of full-width sections, top to bottom:

1. **Utility bar** (black): address, phone, email, quick links. From the site layout.
2. **Header** (white, solid, full width): logo 60px, main menu, search, Donate.
3. **Page top**: the slideshow on the homepage; on other pages a photo banner or a plain title (see "Page tops" below).
4. **Sections**, alternating white and mist, with at most one strong colour band.
5. **Footer** (black). From the site layout.

**Section spacing.** 96px top and bottom on desktop, 56px on phones. Side padding is `--pad`: 80px, 40px at 1280px and below, 20px on phones.

**Section title.** Centred, `--text-5xl` (40px; 32px on phones), extra bold, with a 64×4px cyan bar under it. An optional one-line intro sits under the title, centred, 18px, at most 640px wide. When a section has text on the left and a list on the right, the title is left-aligned (`--left` variant).

**Section titles are plain.** "Our Projects", not "Work under way across Uganda." Say what the section is; put any slogan in the intro line under it.

**"See all" links** go under the section, centred, as an outline button ("All news", "All projects").

## Building blocks

The shared ones live in `src/styles/site.css` (section "Building blocks"), so every page can use them; the slideshow has its own `src/styles/slideshow.css`. The homepage (`src/app/(site)/page.tsx`) uses all of them and is the example to copy.

| Block | Classes |
|---|---|
| Section, title, intro line, "see all" | `sec`, `sec--mist`, `sec-title`, `sec-title--left`, `sec-sub`, `sec-all` |
| Small grey label, "Read more" link | `meta-label`, `more-link` |
| Info boxes | `info-row` > `info-boxes` > `info-box info-box--deep` (`--black`, `--cyan`, `--mist`) |
| Numbers band | `sec numbers-band` > `numbers` |
| Tiles (cards) | `tiles tiles--3` (or `--4`) > `tile` > `tile__photo`, `tile__body` |
| Text and list | `text-list` > `text-list__intro` + a list |
| List rows | `list-rows` > `list-row` > `list-row__type` |
| Quote box | `quote-box` |
| Slideshow | `HeroCarousel` component |

### Slideshow (homepage only)

`src/components/home/HeroCarousel.tsx`. Slides come from the CMS (`getHeroSlides()`; mock data in `src/mocks/cms/home.ts`).

- **Photo** full width, filling the first screen under the header (480–780px tall).
- **Text over the photo, on a dark fade.** Small cyan label, headline (56px, 40px up to 1280px), one line of text, one or two buttons. Bottom left, at most 760px wide.
- **The fade belongs to the text block**, not the photo: clear at the top, then at least 80% black behind every line. That keeps white text above 10:1 and the cyan label above 5:1 even over a white wall, on any screen size. Don't move text outside the fade.
- **Controls** bottom right on the fade: Pause/Play, one marker per slide, previous and next. Below 1180px they get their own row under the text.
- **Phones:** the photo sits above the text, which is on black.
- **Moves by itself** every 7 seconds. It pauses while the mouse or keyboard is on it; Pause stops it until Play; arrows and markers change the slide and carry on. It never moves by itself for visitors who chose "reduce motion" (system setting or our display settings). These are WCAG 2.2.2 requirements, not options.
- **Photos:** wide, sharp (2000px across or more), real NUDIPU people, with faces in the upper half (the lower half is under the fade). Every slide needs alt text describing the photo.
- **The page's one `h1`** is a hidden heading inside the slideshow, because hidden slides can't be read; the slide headlines are `h2`.

### Page tops for other pages

Other pages don't get a slideshow. Use one of these:

- **Photo banner** (`PageBanner` component, `.banner` in site.css; first used on About): one full-width photo (about 360px tall, 220px on phones), with breadcrumb, page title and one intro line on the same dark fade as the slideshow. Used on About, Projects, We Can Work, Members and Partner.
- **Plain title** (`PageTitle` component, `.page-top` in site.css): mist band, breadcrumb, left-aligned title and intro line, with room for buttons or a search field under it. Used on the text-led pages: News, Resource Centre, Social Enterprise, Media, Testimonies, Team, Donate, Contact, Accessibility, Whistle-blower and Search.

### Info boxes row

Four boxes in a row straight under the page top: on the homepage Who we are, Our mission, Our vision, Our members. Each has a short title, two lines of text and a link.

- Colours in order: deep, black, cyan, mist. Never two of the same colour side by side.
- Two by two up to 1280px, stacked on phones.
- Reuse it wherever a page opens with three or four short facts (Social Enterprise: services; Donate: ways to give).

### Numbers band

Four big numbers on the deep blue band, centred, with a label under each (`--text-7xl` numbers). Numbers from the CRM say where they come from. One per page at most. Use it on Projects and Members too.

### Tiles (cards)

One card style for news, projects, programme areas, resources and people:

- White, 1px `--rule` outline, 8px corners, no shadow.
- Photo on top, 3:2. Missing photos show the placeholder gradient, never an empty box.
- Body: small grey label (topic · date, or theme · status), title (20px), one or two lines of text, optional "Read more" link.
- **The whole card is clickable** through its title link (the link stretches over the card), so screen readers hear the title, not "card".
- Three in a row for news and projects, four for programme areas; two up to 1280px for fours; one on phones.
- **No hover tricks.** No growing, sliding or hidden text. Hover underlines the title.

### List rows

For opportunities, documents and anything with a type, a title and a date: white rows with a 1px outline and 8px corners, type label in small deep-blue capitals, title, then details in grey.

### Quote

A testimony quote in a white box on mist: the quote in bold, then the person's name and role. No coloured side bar.

### Partner logos

`PartnerLogos` component: logos in white tiles with the name written under each. Six featured partners on the homepage; all of them on the Partner page.

### Buttons

- **Primary**: deep blue, white text. One main action per section.
- **Cyan**: cyan, black text. The main action on black (slideshow) or deep blue.
- **Outline**: black outline on white, white outline on black.
- All at least 44px tall, with 8px corners like the tiles. Filter chips, page numbers, icon buttons and the slideshow controls have 8px corners too; a pressed chip turns deep blue.
- On a closing band, the second button is **Outline**, not black.
- Text fields (search, newsletter, forms) have 8px corners too, not pill shapes.

## Things we don't do

These came up in review, and they are what made the earlier design look generic or "AI-made":

- **No coloured stripes on the edge of cards, quotes or notes.**
- **No floating, rounded header bar.** The header is solid and full width.
- **No large rounded "sheet" panels or pill-shaped sections.** Corners are 8px.
- **No cards that grow, tilt or reveal text on hover.** Everything is visible without hovering, which also works on phones and for keyboard users.
- **No slogan section titles.** Plain titles; slogans go in the intro line.
- **No text straight on a photo.** Always on the dark fade or on a solid colour.
- **No yellow.** It was dropped when NUDIPU confirmed cyan, white and black.
- **No pop-ups or chat bubbles covering the page.**
- **No moving content that can't be paused**, and nothing that moves for visitors who chose reduce motion.

## Phones and accessibility settings

- Breakpoints: 1280px (menu collapses into the Menu button, four-column rows become two) and 900px (single column, slideshow text moves under the photo). The slideshow also switches at 1180px.
- Check every page at 1440, 1000, 375 and 320px wide.
- Check with the display settings on `/accessibility`: larger text, high contrast, wider spacing, reduced motion. Nothing may be cut off or spill sideways.
- Run axe (from `node_modules/axe-core`) on the page with no errors. It can't judge text on photos, so check the fade by eye on every slide.

## Rolling it out to a page

Done: every public page uses the new design (December 2026). The building blocks are in `site.css`; each page's own stylesheet now holds only what is unique to it. News stories and opportunity adverts keep the long-form article layout, with related stories as tiles.

When adding a new page:

1. Choose its page top (photo banner or plain title).
2. Build its sections from the building blocks above, with plain titles.
3. Add page-only styles under a class prefix of its own, since stylesheets stay loaded across pages.
4. Check it at the four widths and with the display settings, run axe, and compare it with the homepage.
