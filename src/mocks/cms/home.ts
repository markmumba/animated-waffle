// Homepage content that will live in Payload CMS. Read it through
// src/lib/data/cms.ts, never directly, so swapping in Payload touches one file.
// Copy is placeholder from the design mockups unless marked otherwise;
// numbers that come from the CRM live in src/mocks/crm/ instead.

export type HeroPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position, so the important part of the photo stays in frame. */
  position: string;
};

/** The one member photo beside the hero statement. */
export const heroPhoto: HeroPhoto = {
  src: "/images/nudipu-group.jpg",
  alt: "NUDIPU and NUWODU members and partners, including a woman using a wheelchair, at a forum in Kampala",
  caption: "Members and partners at a NUDIPU and NUWODU forum, Kampala",
  position: "50% 62%",
};

/** Facts about NUDIPU's structure, edited by staff. The other two impact numbers come from the CRM. */
export const structureStats = [
  { value: "112", label: "District unions of persons with disabilities" },
  { value: "19", label: "National organisations of persons with disabilities" },
];

export type ProgrammeArea = {
  id: string;
  title: string;
  sub: string;
  body: string;
  cta: { label: string; href: string };
  /** Dot colour on the card. */
  accent: string;
  /** Card background: a photo URL, or null to use the gradient set in home.css. */
  image: string | null;
  imagePosition?: string;
};

export const programmeAreas: ProgrammeArea[] = [
  {
    id: "advocacy",
    title: "Advocacy and policy",
    sub: "Persons with Disabilities Act · UN Convention",
    body: "We hold government to the Persons with Disabilities Act 2020 and the UN Convention, from district budgets to new national laws.",
    cta: { label: "Learn about our advocacy", href: "/projects" },
    accent: "var(--cyan)",
    image: "/images/gds-commitments-signing.jpg",
    imagePosition: "70% 30%",
  },
  {
    id: "education",
    title: "Inclusive education",
    sub: "Braille · sign language · accessible schools",
    body: "Every child learning, in the format that works for them: Braille materials, sign language teachers and classrooms everyone can reach.",
    cta: { label: "See education projects", href: "/projects" },
    accent: "var(--sun)",
    image: "/images/visual-impairment-education-group.jpg",
    imagePosition: "50% 40%",
  },
  {
    id: "livelihoods",
    title: "Livelihoods",
    sub: "Savings groups · skills · fair employers",
    body: "Skills, savings and fair access to decent work, through village savings groups, vocational training and the We Can Work programme.",
    cta: { label: "Explore We Can Work", href: "/youth" },
    accent: "var(--cyan-light)",
    image: "/images/community-meeting-group.jpg",
    imagePosition: "45% 60%",
  },
  {
    id: "health",
    title: "Health and assistive technology",
    sub: "Rehabilitation · wheelchairs · hearing aids",
    body: "Rehabilitation and the devices people need to live independently, with repairs brought to rural district health centres.",
    cta: { label: "See health projects", href: "/projects" },
    accent: "var(--sun-light)",
    image: "/images/world-health-summit-at-roundtable.jpg",
    imagePosition: "60% 50%",
  },
];


export type YouthStory = {
  name: string;
  place: string;
  quote: string;
  person: string;
  role: string;
  photoCaption: string;
};

// Placeholder stories until real ones (with consent) come from the youth team.
export const youthStories: YouthStory[] = [
  {
    name: "Grace",
    place: "Lira",
    quote: "The internship got me in the door. Now I run my own print shop and employ two other young people with disabilities.",
    person: "Grace Akello, 24",
    role: "We Can Work graduate, Lira district",
    photoCaption: "Grace at her print shop",
  },
  {
    name: "Joseph",
    place: "Mbarara",
    quote: "[Placeholder story] The ICT course gave me skills employers were looking for.",
    person: "Joseph, [age]",
    role: "We Can Work graduate, Mbarara district",
    photoCaption: "Joseph at work",
  },
  {
    name: "Aisha",
    place: "Jinja",
    quote: "[Placeholder story] Our savings group helped me start my tailoring business.",
    person: "Aisha, [age]",
    role: "We Can Work graduate, Jinja district",
    photoCaption: "Aisha at her tailoring shop",
  },
];



export const audiences = [
  { label: "Young people", href: "/youth" },
  { label: "District unions and NOPDs", href: "/members" },
  { label: "Donors and partners", href: "/partner" },
  { label: "Government and policymakers", href: "/about" },
  { label: "Media and researchers", href: "/news#media" },
];

