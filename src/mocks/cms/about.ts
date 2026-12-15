// About page content (Payload global "about" and collections "people", "partners").
// Leadership names and photos are placeholders until NUDIPU confirms them.

export const vision = "A just and fair society where persons with disabilities live prosperous and dignified lives.";
export const mission =
  "To advocate for the rights of persons with disabilities and their full participation in every part of Ugandan life.";
export const values = [
  "Nothing about us without us",
  "Unity across all disabilities",
  "Accountability to members",
  "Equality for women and youth",
  "Integrity and transparency",
];

export const timeline = [
  { year: "1987", title: "NUDIPU is founded", body: "Disability groups unite to speak to government with one voice." },
  { year: "1995", title: "Rights in the Constitution", body: "Uganda's Constitution recognises the rights of persons with disabilities." },
  { year: "2006", title: "First disability Act", body: "The Persons with Disabilities Act becomes law after years of campaigning." },
  { year: "2008", title: "UN Convention ratified", body: "Uganda ratifies the UN Convention on the Rights of Persons with Disabilities." },
  { year: "2020", title: "A stronger law", body: "The Persons with Disabilities Act 2020 replaces the 2006 Act." },
  { year: "Today", title: "112 district unions", body: "A union present in nearly every district of Uganda." },
];

export const governanceTiers = [
  { title: "National Delegates' Conference", body: "The supreme body. Elects the National Executive Council and sets policy." },
  { title: "National Executive Council", body: "Leads the union between conferences and oversees the secretariat." },
  { title: "Secretariat, Kampala", body: "Staff led by the Executive Director run programmes and day-to-day work." },
  { title: "District unions", body: "112 unions represent members to district councils and run local projects." },
  { title: "Sub-county, parish and village", body: "Where members meet, organise and raise issues first." },
];

export type Person = { name: string; role: string; group: "council" | "secretariat"; photo?: string };

export const people: Person[] = [
  { name: "Name to confirm", role: "National Chairperson", group: "council" },
  { name: "Name to confirm", role: "Vice Chairperson", group: "council" },
  { name: "Name to confirm", role: "Women's Representative", group: "council" },
  { name: "Name to confirm", role: "Youth Representative", group: "council" },
  { name: "Name to confirm", role: "Executive Director", group: "secretariat" },
  { name: "Name to confirm", role: "Programmes Manager", group: "secretariat" },
  { name: "Name to confirm", role: "Finance and Administration Manager", group: "secretariat" },
  { name: "Name to confirm", role: "Communications Officer", group: "secretariat" },
];

/** Partner logos to come; `name` is shown until a logo is uploaded. */
export const partners: { name: string; logo?: string; href?: string }[] = [
  { name: "Uganda Society for Disabled Children (USDC)" },
  { name: "Humanity & Inclusion" },
  { name: "CBM" },
  { name: "Partner to confirm" },
  { name: "Partner to confirm" },
  { name: "Partner to confirm" },
];

export const accountability = [
  { tag: "Reports", title: "Annual reports", body: "What we did each year, where we worked and what changed.", link: "Read the 2025 report", href: "/resources" },
  { tag: "Finance", title: "Audited accounts", body: "Independent audits of our income and spending, published every year.", link: "See the accounts", href: "/resources" },
  { tag: "Speak up", title: "Whistle Blower", body: "Report fraud, abuse or misconduct in confidence. You don't have to give your name.", link: "Make a report", href: "/whistleblower" },
];
