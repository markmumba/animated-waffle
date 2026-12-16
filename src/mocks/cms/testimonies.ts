// Testimonies page content (Payload collection "testimonies").
// Quotes are word for word from nudipu.org (the Testimonies page, February
// 2024, and the linked news stories), shortened with "…". "Saloon" is corrected
// to "salon". People's disabilities are left out unless NUDIPU confirms they
// agreed to share them.
//
// Left out on purpose: the mother of a young woman with Down syndrome, whose
// testimony names her daughter. Add it only once the family has agreed.

export type Testimony = {
  name: string;
  /** What the person does, and where. */
  role: string;
  quote: string;
  /** WordPress uploads path. */
  photo: string;
  photoAlt: string;
  /** CSS object-position, to keep the face in frame. */
  photoPosition?: string;
  /** Slug of the full story in "news". */
  storySlug?: string;
  /** Set to show this person on the homepage as well. */
  home?: {
    firstName: string;
    place?: string;
    /** A shorter part of `quote` or of the full story, also word for word. */
    quote?: string;
  };
};

export const featuredTestimony: Testimony & { outcome: string } = {
  name: "Omar Morris",
  role: "Welder and trainer, Oyam district",
  quote:
    "I was worried about being employed given my disability. But thanks to NUDIPU and partners, who allowed me to learn a skill I never had.",
  outcome: "When we visited in 2025, Omar had opened his own workshop, employed two people and was training other young people with disabilities.",
  photo: "2025/07/IMG_1177-scaled.jpg",
  photoAlt: "Omar, in blue overalls, sitting in his wheelchair outside his workshop",
  photoPosition: "45% 20%",
  home: { firstName: "Omar", place: "Oyam" },
  storySlug: "learning-a-new-skill-for-omar-was-a-journey-for-his-growth-towards-financial-independence-and-empowering-others-to-pursue-their-passions",
};

export const testimonies: Testimony[] = [
  {
    name: "Mbambu Janet",
    role: "Tailor",
    quote: "I am going to make use of the tailoring machine. I am already using the internet to search for trending fashions. I believe now my dream of self-employment has come true.",
    photo: "2024/02/Picture7.jpg",
    photoAlt: "Janet smiling behind a table with her new sewing machine, between two men with walking sticks",
    home: { firstName: "Janet", quote: "I believe now my dream of self-employment has come true." },
  },
  {
    name: "Nuwagaba Ibrahim",
    role: "Welder",
    quote: "I was living on hand-to-mouth jobs such as digging people’s shambas. … I’m going to start my workshop because I have now the machines to start the fabrication of items like windows and doors.",
    photo: "2024/02/Picture5.jpg",
    photoAlt: "Ibrahim smiling with one hand raised, standing on a green lawn",
  },
  {
    name: "Maharwimana Goretti",
    role: "Starting her own salon",
    quote: "I have been working as a housemaid and sometimes people do not pay me. But with my salon, I will be waiting for my customers to work on them and they pay me.",
    photo: "2024/02/MicrosoftTeams-image-12.jpg",
    photoAlt: "Goretti standing beside a chair piled with salon equipment",
    photoPosition: "78% 50%",
  },
  {
    name: "Sahambili Anthony",
    role: "Welder, Nyakiyumbu sub-county",
    quote: "I am grateful for the startup kits. When my contract ended as a librarian, I did not know what was next. The only option for me was to try self-employment.",
    photo: "2024/02/Picture2.jpg",
    photoAlt: "Anthony smiling, with blue welding goggles pushed up on his forehead",
    photoPosition: "50% 20%",
  },
  {
    name: "Ajok Oliva",
    role: "Tailor and paid trainer, Oyam district",
    quote: "After training for three months, we did an internship for three months to specialize in what we had been trained in. … I got a tailoring machine and materials.",
    photo: "2025/07/IMG_1116-scaled.jpg",
    photoAlt: "Oliva smiling at her sewing machine, with a tape measure round her neck",
    home: { firstName: "Oliva", place: "Oyam", quote: "We were given startup kits to start. I got a tailoring machine and materials." },
    storySlug: "nudipu-gave-hope-to-oliva-to-attain-a-skill-in-tailoring",
  },
  {
    name: "Denis Kamara",
    role: "Artisan who trains young people",
    quote: "I believe sharing my skills with them was the greatest part. I am a person with a disability. Persons with disabilities can employ themselves.",
    photo: "2024/02/Picture1-1.jpg",
    photoAlt: "Denis laughing, in a pink checked shirt",
    photoPosition: "40% 30%",
  },
];

/** Told by NUDIPU rather than quoted. */
export const impactStories = [
  {
    name: "Regina Chepkura",
    role: "Shop owner, Amudat",
    body: "Regina trained in financial literacy with NUDIPU, then applied with her group for government funds under the Parish Development Model. She restocked her shop, now earns a steady profit and puts money into her savings group.",
    photo: "2026/04/IMG_9404-1024x683.jpg",
    photoAlt: "A woman smiling in front of the shelves of her shop",
  },
  {
    name: "Isaac Owiny",
    role: "Welder, Oyam district",
    body: "Isaac always watched the welders in his village. After a course in Gulu and a start-up kit, he runs a small business making doors, windows and metal art, and mentors other trainees.",
    photo: "2025/08/IMG_1143-scaled.jpg",
    photoAlt: "A welder in a mask and overalls working on a metal window frame outside a workshop",
    storySlug:
      "with-every-spark-isaac-owiny-brings-new-ideas-to-life-showcasing-exceptional-skill-and-dedication-to-the-craft-of-welding-a-skill-he-gained-after-our-vocational-skills-training",
  },
  {
    name: "Paulina Chepotopolel",
    role: "Goat farmer, Amudat",
    body: "Paulina, a mother of twins, learned about the Parish Development Model in a NUDIPU session and invested her funds in goats. She plans to sell some within two years to repay the money and support her family.",
  },
];
