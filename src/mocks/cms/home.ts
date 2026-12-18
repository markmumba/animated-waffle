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

/** The one member photo beside the hero statement (hero prototypes at /lab/hero). */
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
  /** Tile photo: a photo URL, or null for the placeholder. */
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
    image: "/images/gds-commitments-signing.jpg",
    imagePosition: "70% 30%",
  },
  {
    id: "education",
    title: "Inclusive education",
    sub: "Braille · sign language · accessible schools",
    body: "Every child learning, in the format that works for them: Braille materials, sign language teachers and classrooms everyone can reach.",
    cta: { label: "See education projects", href: "/projects" },
    image: "/images/visual-impairment-education-group.jpg",
    imagePosition: "50% 40%",
  },
  {
    id: "livelihoods",
    title: "Livelihoods",
    sub: "Savings groups · skills · fair employers",
    body: "Skills, savings and fair access to decent work, through village savings groups, vocational training and the We Can Work programme.",
    cta: { label: "Explore We Can Work", href: "/youth" },
    image: "/images/community-meeting-group.jpg",
    imagePosition: "45% 60%",
  },
  {
    id: "health",
    title: "Health and assistive technology",
    sub: "Rehabilitation · wheelchairs · hearing aids",
    body: "Rehabilitation and the devices people need to live independently, with repairs brought to rural district health centres.",
    cta: { label: "See health projects", href: "/projects" },
    image: "/images/world-health-summit-at-roundtable.jpg",
    imagePosition: "60% 50%",
  },
];



export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
  /** CSS object-position, so the people stay in frame when the photo is cropped. */
  position: string;
  kicker: string;
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/** Slides for the homepage slideshow. Payload global "home": "heroSlides". */
export const heroSlides: HeroSlide[] = [
  {
    id: "union",
    src: "/images/visual-impairment-education-group.jpg",
    alt: "Women and girls with visual impairment and NUDIPU staff at the launch of an inclusive education project",
    position: "50% 45%",
    kicker: "National Union of Disabled Persons of Uganda",
    title: "Nothing about us without us.",
    body: "Since 1987, persons with disabilities have led this union themselves, from the village to Parliament.",
    primary: { label: "About NUDIPU", href: "/about" },
    secondary: { label: "Find your union", href: "/members#find" },
  },
  {
    id: "education",
    src: "/images/inclusive-education-symposium-tororo.jpg",
    alt: "Delegates, some using crutches, on stage at the 4th National Special Needs and Inclusive Education Symposium in Tororo",
    position: "50% 55%",
    kicker: "Inclusive education",
    title: "Every child learning, in the format that works for them.",
    body: "Braille, sign language teachers and classrooms everyone can reach, from district schools to national policy.",
    primary: { label: "See education projects", href: "/projects" },
  },
  {
    id: "livelihoods",
    src: "/images/community-meeting-group.jpg",
    alt: "District union members, including a young woman using a wheelchair, after a community meeting",
    position: "50% 50%",
    kicker: "Livelihoods",
    title: "Skills, savings and fair work.",
    body: "Village savings groups, vocational training and the We Can Work programme for young people with disabilities.",
    primary: { label: "Explore We Can Work", href: "/youth" },
    secondary: { label: "Opportunities", href: "/youth#opportunities" },
  },
  {
    id: "health",
    src: "/images/world-health-summit-at-roundtable.jpg",
    alt: "A NUDIPU representative speaking at a roundtable on assistive technology at the World Health Summit in Berlin",
    position: "55% 40%",
    kicker: "Health and assistive technology",
    title: "The devices people need to live independently.",
    body: "Rehabilitation, wheelchairs and hearing aids, with Uganda's voice heard at the World Health Summit.",
    primary: { label: "See health projects", href: "/projects" },
  },
];
