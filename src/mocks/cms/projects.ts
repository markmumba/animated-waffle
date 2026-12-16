// Project pages (Payload collection "project-pages"). Each entry adds the
// public story to a CRM project, matched on the CRM project ID. Titles, dates,
// status, areas and districts come from the CRM.

export type ProjectPage = {
  summary: string;
  image?: string;
  imageAlt?: string;
  /** Shown large at the top of the projects page. Only one should be set. */
  featured?: boolean;
  /** Replaces the counted districts, e.g. "Nationwide". */
  coverage?: string;
};

export const projectPages: Record<number, ProjectPage> = {
  101: {
    summary: "Linking young people with disabilities to jobs, skills and fair employers.",
    // From the nudipu.org story on job readiness trainings (a WordPress uploads path).
    image: "2025/04/WhatsApp-Image-2025-04-09-at-2.27.17-PM.jpeg",
  },
  102: {
    summary:
      "Training district unions and local governments to plan and budget for women and girls with disabilities, and tracking what changes on the ground.",
    featured: true,
    image: "/images/nudipu-group.jpg",
    imageAlt: "NUDIPU staff and partners, some using wheelchairs, at an inclusion forum",
  },
  103: {
    summary: "Reliable data on persons with disabilities to guide inclusive planning.",
    coverage: "Nationwide",
    image: "/images/community-meeting-group.jpg",
    imageAlt: "District union members and partners, one woman using a wheelchair, standing together outside a meeting venue",
  },
  104: {
    summary: "Finding girls and women with visual impairment who are out of school, and supporting them to learn, with USDC.",
    image: "/images/visual-impairment-education-group.jpg",
  },
  105: { summary: "Wheelchairs, hearing aids and repairs through district health centres." },
  106: { summary: "Monitoring polling stations and training electoral officers on access.", coverage: "National" },
  107: { summary: "Sign language interpreters and accessible cells in partnership with Uganda Prisons." },
  108: { summary: "Setting up savings and loan groups run by members of district unions." },
  109: {
    summary: "Teacher training and learning materials for children who are blind or Deaf.",
    image: "/images/inclusive-education-symposium-tororo.jpg",
  },
  110: { summary: "The first phase: district plans that count women and girls with disabilities." },
  111: { summary: "Three districts piloted budgets that set aside funds for disability services." },
  112: { summary: "Ramps, accessible toilets and trained staff at rural health centres." },
};
