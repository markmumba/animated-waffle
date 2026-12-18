# Why the website looks and works the way it does

This explains the main design choices on the NUDIPU website, and the reasons for each, for anyone who works on the site or reviews it with NUDIPU. Each choice follows from who the site is for: persons with disabilities first, then partners, government and the public.

## The headline: "Nothing about us without us."

**What it means.** No decision about persons with disabilities should be made without persons with disabilities taking part. Not about them, not for them: with them.

**Where it comes from.** It is the best-known slogan of the global disability rights movement, used since the 1990s, and the title of James Charlton's 1998 book on disability rights. The same idea is written into law. The UN Convention on the Rights of Persons with Disabilities, which Uganda ratified in 2008, says governments must consult persons with disabilities "through their representative organizations" (Article 4.3).

**Why it fits NUDIPU.** NUDIPU *is* one of those representative organisations. Since 1987 it has been run by persons with disabilities themselves, from district unions up to the national board. The slogan says in four words what NUDIPU is, not only what it wants. The line under the headline makes that concrete: "Since 1987, persons with disabilities have led this union themselves, from the village to Parliament."

**Why "without us." was highlighted** (earlier hero, kept at `/lab/hero`). Those are the words that carry the demand. The cyan highlighter stroke sits *behind* black text: cyan text on white would fail contrast, but black on cyan passes easily.

**A note for reviewers.** Visitors outside the movement may not know the slogan, so the lead line and the About page explain it rather than assume it.

## The typeface: Atkinson Hyperlegible Next

**What it is.** A typeface made by the Braille Institute of America, named after its founder, J. Robert Atkinson. It was designed for people with low vision. "Next" is the newer version, with more weights and wider language support. It is free to use.

**Why it was chosen.** Most typefaces make some letters look almost the same, and for a reader with low vision those letters blur into each other. Atkinson Hyperlegible deliberately makes each one different:

- capital **I**, lowercase **l** and the number **1** all have distinct shapes
- the number **0** has a slash, so it is not confused with the letter **O**
- **b**, **d**, **p** and **q** are not simple mirror images of each other
- openings inside letters like **c** and **e** are wide, so they stay readable when blurred

For an organisation that represents persons with visual impairments, this is part of the message, not only a style choice: the site is built to be read by the people it speaks for.

**How we use it.**
- Body text is 17px, larger than the usual 16px.
- Only three weights are used: regular, bold and extra bold. That keeps the page fast on slow connections.
- The font is served from the site itself (via `next/font`), not from Google at page load, so it loads quickly and doesn't share visitors' data with a third party.

## Colours, and the rules that keep them readable

NUDIPU's colours are cyan blue, white and black, plus a pale "mist" cyan for backgrounds. (Until December 2026 the site used navy and yellow; NUDIPU confirmed cyan, white and black, so both were dropped.) Every colour lives in `src/styles/tokens.css`, and the `/design-system` page shows them all. How to use them on a page is in `docs/DESIGN-GUIDE.md`.

Bright colours are hard to read text on, so there are fixed rules. All of them meet the WCAG 2.2 AA accessibility standard:

- **Cyan only ever carries black text.** White text on it would be too faint.
- **White text only sits on deep blue (`#00699A`) or black.**
- **Form fields, chips and buttons have outlines with at least 3:1 contrast**, so people with low vision can see where to click or type.
- **Status is never shown by colour alone.** "Open", "Closed" and "Closes in 3 days" are always written out.

## Seeing where you are: focus, size and motion

- **Focus ring.** Keyboard users (including many screen reader and switch users) see a thick cyan outline with a black inner edge around whatever they are on. It shows up on both light and dark sections.
- **Big targets.** Buttons and links are at least 44px tall, which helps people with tremors or limited hand control, and anyone on a phone.
- **"Skip to main content" link.** The first thing a keyboard user reaches, so they don't have to tab through the menu on every page.
- **Reduced motion.** If someone's device is set to reduce motion, the count-up number, smooth scrolling and map animations switch off.

## The homepage hero

**A slideshow that can be stopped.** NUDIPU asked for a moving slideshow like the sites they admire. Moving content is hard to follow for screen reader users and for people with cognitive or attention-related disabilities, so ours follows the WCAG 2.2.2 rules: it has a Pause button, pauses while the mouse or keyboard is on it, and never moves by itself for visitors who chose "reduce motion". The text sits on a dark fade that guarantees contrast on any photo. Details are in `docs/DESIGN-GUIDE.md`. The earlier hero (statement and live number beside one photo) is kept at `/lab/hero`.

**Live numbers, not marketing claims.** The "Our Impact" band ("48,200 persons with disabilities reached by our projects", iSAVE members) and the "people reached so far" on each programme are counted from NUDIPU's own field records in the CRM. If the records change, the numbers change.

**Finding a union.** Many visitors come to find their district union, so "Find your union" is the second button on the first slide. It opens the union finder on the Members page. The homepage map section is off for now; its code is kept in `UnionMapSection`.

## Words

- **"Persons with disabilities"** is the term used in Uganda's Persons with Disabilities Act 2020 and by NUDIPU, so the site uses it throughout. We avoid "the disabled" and "handicapped".
- **Plain language.** Short sentences, everyday words, and headings that say what the section is for.
- **Photo descriptions.** Every meaningful photo needs alt text describing what is in it. Photos imported from the old site have none yet, so for now they are hidden from screen readers instead of being described wrongly. NUDIPU needs to write these before launch (see `src/mocks/cms/wp/REPORT.md`).
- **Accessible formats on request.** The Resource Centre offers any document in Braille, large print, audio, easy read or Ugandan Sign Language video, sent free.

## Honest content

- **Real content over placeholders.** News, opportunities, reports and newsletters come from nudipu.org. Where nothing real exists yet, such as the photo gallery, the section is left out rather than filled with invented examples.
- **Closed opportunities say so.** An advert past its deadline is marked closed and moved below the open ones, so nobody spends time applying for something that has gone.
- **Every section knows its source.** In development, a small label on each section shows whether its data comes from the CRM, the CMS or fixed text (see `docs/DATA-SOURCES.md`).

## Still to do

- **Real portraits** for the About page, and higher-resolution photos.
- **Alt text** for every imported photo.
- **Testing with users.** Test with screen readers (NVDA and JAWS on Windows, VoiceOver on iPhone), and, most importantly, with NUDIPU members with different disabilities. In the spirit of the headline, they should judge whether the site works, not only us.
