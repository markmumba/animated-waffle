// Partner page content (Payload collection "partners" and global "partner").

export type Partner = {
  name: string;
  /** Path in the WordPress uploads folder. */
  logo: string;
  /** For logos drawn for a black background. */
  dark?: boolean;
  /** For image files with a wide empty border: fills the tile instead of fitting in it. */
  trim?: boolean;
  /** Also shown on the About page. */
  featured?: boolean;
};

/**
 * The partners whose logos NUDIPU shows on the nudipu.org homepage. The
 * programme logos shown beside them there (We Are Able!, CADiR) are left out.
 */
export const partners: Partner[] = [
  { name: "NAD, the Norwegian Association of Disabled", logo: "2024/02/download-1.png", featured: true },
  { name: "Sightsavers", logo: "2025/06/Sightsavers_logo_169.jpg", featured: true },
  { name: "Humanity & Inclusion", logo: "2026/01/logo_hi_en_horiz_blue_rgb.png", featured: true },
  { name: "Uganda Communications Commission", logo: "2025/06/uganda-communications-commission-ucc-logo-D097B44147-seeklogo.com_.png", featured: true },
  { name: "Austrian Development Cooperation", logo: "2025/06/images-1.png", featured: true },
  { name: "CBM", logo: "2024/02/cbm-logo.png", featured: true },
  { name: "Light for the World", logo: "2023/07/partner1.jpg" },
  { name: "Atlas Alliance", logo: "2025/06/atlas-alliance.jpg" },
  { name: "Brot für die Welt", logo: "2025/05/brot-fur-die-welt5645.logowik.com_.webp" },
  { name: "African Disability Forum", logo: "2025/06/logo-edit.png" },
  { name: "Disability Rights Fund", logo: "2026/01/images.png", trim: true },
  { name: "City of Vienna", logo: "2025/06/Annex-F_Logo-of-City-of-Vienna.jpg" },
  { name: "Embassies of Denmark, Ireland, the Netherlands and Sweden", logo: "2026/04/new-logo.jpg" },
  { name: "German Cooperation, the European Union and GIZ", logo: "2024/12/WhatsApp-Image-2024-12-17-at-3.54.33-PM.jpeg" },
  { name: "Eight Tech Consults", logo: "2024/02/8tech-logo-2023.png" },
  { name: "AFARD", logo: "2026/01/afard.png" },
  { name: "Standard Chartered", logo: "2024/12/WhatsApp-Image-2024-12-16-at-10.20.02-PM.jpeg", dark: true },
  { name: "RAISE, Research & Action for Income Security", logo: "2024/12/WhatsApp-Image-2024-12-17-at-2.59.39-PM.jpeg", dark: true },
];

export const heroPhoto = {
  src: "2023/09/GovMyzAWsAEzR7x.jpg",
  alt: "Four people holding up two reports at the launch of results from the ICT for Persons with Disabilities programme",
  caption: "Sharing results of the ICT programme at the Uganda Communications Commission, Kampala",
};

/** Partnerships described in NUDIPU's own news stories. */
export const examples = [
  {
    title: "Digital skills and ICT hubs",
    partners: "With the Uganda Communications Commission and Eight Tech Consults",
    body: "A three-year programme (2021–2024) trained persons with disabilities in digital skills and set up ICT hubs with assistive technology in Kiboga and Bugweri.",
    photo: "2024/06/WhatsApp-Image-2024-06-12-at-8.56.31-PM.jpeg",
    photoAlt: "Two men sitting outside, looking at a phone together, beside an ICT for Persons with Disabilities banner",
    slug: "partners-jubilate-for-bridging-the-digital-divide-by-skilling-persons-with-disabilities-in-ict",
  },
  {
    title: "Government funds that reach people in Amudat",
    partners: "With the embassies of Denmark, Ireland, the Netherlands and Sweden",
    body: "Within a year, at least 10 groups of persons with disabilities in Amudat were verified to benefit from Emyooga funds, through the PACER project.",
    photo: "2026/03/IMG_9318-scaled.jpg",
    photoAlt: "A large group, including a man using crutches, standing outside a building in Amudat",
    slug: "strengthening-partnerships-for-disability-inclusion-in-amudat-district",
  },
  {
    title: "Early care for children in Terego",
    partners: "With Humanity & Inclusion",
    body: "The CHANCE project was launched in 2024 for children up to age 12 who have disabilities or are at risk of developmental delays, including children in refugee camps.",
    photo: "2024/07/WhatsApp-Image-2024-05-10-at-2.09.28-PM.jpeg",
    photoAlt: "Project partners in front of a CHANCE project banner, with two people seated and one holding a white cane",
    slug: "nudipu-partners-launch-a-project-for-nurturing-children-with-disabilities-in-terego-district",
  },
];

/** Documents partners ask for first, by slug in the "resources" collection. */
export const documentSlugs = ["nudipu-annual-report-2026", "nudipu-strategic-plan-2025", "anti-fraud-policy-and-risk-management"];
