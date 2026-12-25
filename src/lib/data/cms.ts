/**
 * Website content that NUDIPU staff will edit in Payload CMS.
 *
 * Each function names the Payload collection or global it will read. Until
 * Payload is installed, they return the mock content in src/mocks/cms/.
 * Pages and components get content only through this file (and crm.ts), so
 * connecting Payload means changing these function bodies and nothing else.
 */
import * as about from "@/mocks/cms/about";
import * as accessibility from "@/mocks/cms/accessibility";
import * as enterprise from "@/mocks/cms/enterprise";
import * as home from "@/mocks/cms/home";
import * as media from "@/mocks/cms/media";
import * as members from "@/mocks/cms/members";
import * as partner from "@/mocks/cms/partner";
import * as projects from "@/mocks/cms/projects";
import * as site from "@/mocks/cms/site";
import type { VideoEntry } from "@/mocks/cms/media";
import * as testimonies from "@/mocks/cms/testimonies";
import { cacheLife } from "next/cache";
import wpNews from "@/mocks/cms/wp/news.json";
import wpOpportunities from "@/mocks/cms/wp/opportunities.json";
import wpResources from "@/mocks/cms/wp/resources.json";
import wpNewsletters from "@/mocks/cms/wp/newsletters.json";
import { getProjects } from "./crm";

export type { HeroPhoto, HeroSlide, ProgrammeArea } from "@/mocks/cms/home";
export type { NavLink } from "@/mocks/cms/site";
export type { Person } from "@/mocks/cms/about";
export type { Partner } from "@/mocks/cms/partner";
export type { MemberOrganisation } from "@/mocks/cms/members";

/** Payload global "home": hero photo, structure facts. */
export async function getHomeContent() {
  return {
    heroPhoto: home.heroPhoto,
    structureStats: home.structureStats,
  };
}

/** Payload global "home": the slides of the homepage slideshow. */
export async function getHeroSlides() {
  return home.heroSlides;
}

/** Payload collection "programme-areas". */
export async function getProgrammeAreas() {
  return home.programmeAreas;
}

export type YouthStory = {
  firstName: string;
  place?: string;
  quote: string;
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  href: string;
};

/** The "testimonies" marked for the homepage. */
export async function getYouthStories(): Promise<YouthStory[]> {
  return [testimonies.featuredTestimony, ...testimonies.testimonies].flatMap((item) =>
    item.home
      ? {
          firstName: item.home.firstName,
          place: item.home.place,
          quote: item.home.quote ?? item.quote,
          name: item.name,
          role: item.role,
          photo: mediaUrl(item.photo),
          photoAlt: item.photoAlt,
          photoPosition: item.photoPosition,
          href: item.storySlug ? `/news/${item.storySlug}` : "/testimonies",
        }
      : [],
  );
}

/** Payload global "about" plus collections "people" and "partners". */
export async function getAboutContent() {
  const people = about.people.map((person) => ({ ...person, photo: person.photo && mediaUrl(person.photo) }));
  return {
    ...about,
    people,
    partners: (await getPartners()).filter((item) => item.featured),
    /** The board and management, shown on the About page. */
    leadership: people.filter((person) => LEADERSHIP_TEAMS.includes(person.team)),
    /** Everyone else, by team, for the Team page. */
    staffTeams: [...new Set(people.map((person) => person.team))]
      .filter((team) => !LEADERSHIP_TEAMS.includes(team))
      .map((team) => ({ team, people: people.filter((person) => person.team === team) })),
  };
}

/** Payload global "accessibility", with the known gaps counted from the content itself. */
export async function getAccessibilityContent() {
  const photos = wpNews.flatMap((n) => [
    ...(n.image ? [n.image.alt] : []),
    ...(n.blocks as Block[]).flatMap((b) => (b.type === "image" ? [b.alt] : [])),
  ]);
  return {
    ...accessibility,
    videos: {
      total: media.videos.length,
      signed: media.videos.filter((v) => v.signed).length,
      captioned: media.videos.filter((v) => v.captioned).length,
    },
    newsPhotos: { total: photos.length, undescribed: photos.filter((alt) => !alt).length },
  };
}

/** Payload collection "partners". */
export async function getPartners() {
  return partner.partners.map((item) => ({ ...item, logo: mediaUrl(item.logo) }));
}

/** Payload global "partner" plus the collections it points to. */
export async function getPartnerContent() {
  const resources = await getResources();
  return {
    heroPhoto: { ...partner.heroPhoto, src: mediaUrl(partner.heroPhoto.src) },
    partners: await getPartners(),
    examples: partner.examples.map((item) => ({ ...item, photo: mediaUrl(item.photo), href: `/news/${item.slug}` })),
    documents: partner.documentSlugs.flatMap((slug) => {
      const doc = resources.find((item) => item.slug === slug);
      const file = doc?.files[0];
      return doc && file ? [{ title: doc.title, dateLabel: doc.dateLabel, ...file }] : [];
    }),
  };
}

const LEADERSHIP_TEAMS = ["Board of directors", "Management"];

/** Payload global "social-enterprise": NUDIPU Forever Limited's services and contacts. */
export async function getEnterpriseContent() {
  return { ...enterprise, logo: mediaUrl(enterprise.logo) };
}

export type Video = VideoEntry & {
  poster: string;
  dateLabel: string;
  /** "17:27", shown on the poster. */
  length: string;
  /** "17 minutes", read out by screen readers. */
  lengthLabel: string;
};

/** Payload collection "videos" (newest first) and global "media". */
export async function getMediaContent() {
  const videos: Video[] = media.videos.map((video) => {
    const minutes = Math.round(video.seconds / 60);
    return {
      ...video,
      poster: `/images/videos/${video.youtubeId}.jpg`,
      dateLabel: formatDate(video.date),
      length: `${Math.floor(video.seconds / 60)}:${String(video.seconds % 60).padStart(2, "0")}`,
      lengthLabel: minutes === 1 ? "1 minute" : `${minutes} minutes`,
    };
  });
  return {
    videos,
    featured: videos.find((video) => video.youtubeId === media.featuredVideo) ?? videos[0],
    printFeatures: media.printFeatures.map((item) => ({ ...item, href: mediaUrl(item.file) })),
    channelUrl: media.channelUrl,
  };
}

/** Payload collection "testimonies": quotes, and stories told by NUDIPU. */
export async function getTestimonies() {
  const resolve = <T extends { photo?: string; storySlug?: string }>({ photo, storySlug, ...rest }: T) => ({
    ...rest,
    photo: photo && mediaUrl(photo),
    storyHref: storySlug && `/news/${storySlug}`,
  });
  return {
    featured: resolve(testimonies.featuredTestimony),
    quotes: testimonies.testimonies.map(resolve),
    stories: testimonies.impactStories.map(resolve),
  };
}

/** Payload global "members-page" plus collection "member-organisations". */
export async function getMembersContent() {
  return members;
}

/** Payload global "site": navigation, contact details, footer links. */
export function getSiteSettings() {
  return site;
}

const STATUS_LABEL: Record<string, string> = { "ON-PROGRESS": "Ongoing", COMPLETED: "Completed", PENDING: "Starting soon" };

export type ProjectSummary = {
  id: number;
  title: string;
  theme: string;
  status: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  startYear: number;
  endYear: number;
  /** Share of the project's time that has passed, 0 to 100. */
  timeElapsed: number;
  districts: string[];
  regions: string[];
  /** Each district with its region. */
  places: { district: string; region: string }[];
  coverage: string;
};

/**
 * Every project: CRM record (title, dates, status, area, districts) joined
 * with its CMS "project-pages" entry (summary, photo, featured).
 * Cached for an hour, which also fixes "today" for the time-elapsed figure.
 */
export async function getProjectList(): Promise<ProjectSummary[]> {
  "use cache";
  cacheLife("hours");
  const { data } = await getProjects();
  const now = Date.now();
  return data.map((p) => {
    const page = projects.projectPages[p.ID] ?? { summary: "" };
    const start = Date.parse(p.start_date);
    const end = Date.parse(p.end_date);
    const places = p.entities.map((e) => (e.location ?? "").split(",").map((part) => part.trim()));
    const districts = [...new Set(places.map(([d]) => d).filter(Boolean))].sort();
    const regions = [...new Set(places.map(([, r]) => r).filter(Boolean))].sort();
    return {
      id: p.ID,
      title: p.title,
      theme: p.goals[0]?.thematic_area ?? "",
      status: STATUS_LABEL[p.status] ?? p.status,
      summary: page.summary,
      image: page.image && mediaUrl(page.image),
      imageAlt: page.imageAlt,
      featured: Boolean(page.featured),
      startYear: new Date(start).getUTCFullYear(),
      endYear: new Date(end).getUTCFullYear(),
      timeElapsed: Math.round(Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100))),
      districts,
      regions,
      places: places.filter(([d]) => d).map(([district, region = ""]) => ({ district, region })),
      coverage: page.coverage ?? `${districts.length} ${districts.length === 1 ? "district" : "districts"}`,
    };
  });
}

/** The homepage's project cards: the first ongoing projects. */
export async function getProjectCards(limit = 3) {
  const list = await getProjectList();
  return list
    .filter((p) => p.status === "Ongoing" && !p.featured)
    .slice(0, limit)
    .map((p) => ({
      id: p.id,
      title: p.title,
      tag: p.theme,
      status: p.status,
      summary: p.summary,
      meta: `${p.coverage} · ${p.startYear}–${p.endYear}`,
      image: p.image,
    }));
}

// ---------------------------------------------------------------------------
// Content imported from nudipu.org (scripts/import-wordpress.py writes
// src/mocks/cms/wp/). In Payload these become the "news", "opportunities",
// "resources" and "newsletters" collections.

/** Where WordPress uploads are served from. nudipu.org until the uploads folder is copied into /public. */
const UPLOADS = process.env.WP_UPLOADS_BASE || "https://nudipu.org/wp-content/uploads/";
export const mediaUrl = (path: string) => (/^https?:|^\//.test(path) ? path : UPLOADS + path);

const formatDate = (iso: string, withYear = true) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });

/** Inline text: bold, italic and links only. */
export type Run = { t: string; b?: number; i?: number; href?: string };
export type Media = { src: string; width: number; height: number; alt: string; caption?: string };
export type Block =
  | { type: "p" | "h2" | "h3" | "quote"; runs: Run[] }
  | { type: "list"; ordered: boolean; items: Run[][] }
  | ({ type: "image" } & Media);

export type NewsStory = {
  slug: string;
  title: string;
  topic: string;
  date: string;
  dateLabel: string;
  summary: string;
  readMinutes: number;
  image: Media | null;
  href: string;
};

const toStory = (n: (typeof wpNews)[number]): NewsStory => ({
  slug: n.slug,
  title: n.title,
  topic: n.topic,
  date: n.date,
  dateLabel: formatDate(n.date),
  summary: n.summary,
  readMinutes: n.readMinutes,
  image: n.image ? { ...n.image, src: mediaUrl(n.image.src) } : null,
  href: `/news/${n.slug}`,
});

/** Payload collection "news", newest first, without the story text. */
export async function getNewsList(): Promise<NewsStory[]> {
  return wpNews.map(toStory);
}

/** One news story with its text, or null. */
export async function getNewsStory(slug: string) {
  const n = wpNews.find((s) => s.slug === slug);
  if (!n) return null;
  const blocks = (n.blocks as Block[]).map((b) => (b.type === "image" ? { ...b, src: mediaUrl(b.src) } : b));
  return { ...toStory(n), blocks, sourceUrl: n._wp_url };
}

/** The homepage news block: the newest story large, then four more. */
export async function getLatestNews() {
  const [first, ...rest] = await getNewsList();
  return {
    featured: {
      topic: first.topic,
      date: first.dateLabel,
      title: first.title,
      summary: first.summary,
      image: first.image?.src,
      imageAlt: first.image?.alt ?? "",
      href: first.href,
    },
    others: rest.slice(0, 4).map((s) => ({
      topic: s.topic,
      date: s.dateLabel,
      title: s.title,
      href: s.href,
      image: s.image?.src,
    })),
  };
}

export type OpportunityStatus = "Open" | "Closed";
export type Opportunity = {
  slug: string;
  title: string;
  type: string;
  summary: string;
  date: string;
  postedLabel: string;
  deadline: string | null;
  deadlineLabel: string | null;
  /** Days until the deadline; null when the advert gives no date. */
  daysLeft: number | null;
  status: OpportunityStatus;
  applyHref: string | null;
  documents: { title: string; format: string; href: string }[];
  href: string;
};

/** Adverts without a closing date count as open for this many days after posting. */
const OPEN_WITHOUT_DEADLINE_DAYS = 45;
const DAY = 86_400_000;

/**
 * Payload collection "opportunities": jobs, grants, consultancies and tenders,
 * newest first. Cached for an hour, which also fixes "today" for open/closed.
 */
export async function getOpportunityList(): Promise<Opportunity[]> {
  "use cache";
  cacheLife("hours");
  const today = Math.floor(Date.now() / DAY) * DAY;
  return wpOpportunities.map((o) => {
    const deadline = o.deadline ? Date.parse(`${o.deadline}T00:00:00Z`) : null;
    const daysLeft = deadline === null ? null : Math.round((deadline - today) / DAY);
    const open =
      daysLeft === null ? today - Date.parse(`${o.date}T00:00:00Z`) < OPEN_WITHOUT_DEADLINE_DAYS * DAY : daysLeft >= 0;
    return {
      slug: o.slug,
      title: o.title,
      type: o.type,
      summary: o.summary,
      date: o.date,
      postedLabel: formatDate(o.date),
      deadline: o.deadline,
      deadlineLabel: o.deadline ? formatDate(o.deadline) : null,
      daysLeft,
      status: open ? "Open" : "Closed",
      applyHref: o.applyHref,
      documents: o.documents.map((d) => ({ title: d.title, format: d.format, href: mediaUrl(d.file) })),
      href: `/opportunities/${o.slug}`,
    };
  });
}

/** One opportunity with its full advert text, or null. */
export async function getOpportunity(slug: string) {
  const o = (await getOpportunityList()).find((x) => x.slug === slug);
  const raw = wpOpportunities.find((x) => x.slug === slug);
  if (!o || !raw) return null;
  const blocks = (raw.blocks as Block[]).map((b) => (b.type === "image" ? { ...b, src: mediaUrl(b.src) } : b));
  return { ...o, blocks, sourceUrl: raw._wp_url };
}

/** The homepage list: open opportunities first, topped up with the latest closed ones. */
export async function getOpportunities(limit = 4) {
  const list = await getOpportunityList();
  const ordered = [...list.filter((o) => o.status === "Open"), ...list.filter((o) => o.status === "Closed")];
  return ordered.slice(0, limit).map((o) => ({
    type: o.type,
    title: o.title,
    detail: o.status === "Open" ? `Posted ${o.postedLabel}` : "Closed",
    closes: o.deadlineLabel ?? "See advert",
    href: o.href,
  }));
}

export type Resource = {
  slug: string;
  title: string;
  type: string;
  theme: string | null;
  date: string;
  dateLabel: string;
  year: number;
  files: { format: string; href: string }[];
};

/** Payload collection "resources": reports, plans, guides and statements, newest first. */
export async function getResources(): Promise<Resource[]> {
  return wpResources.map((r) => ({
    ...r,
    dateLabel: new Date(`${r.date}T12:00:00Z`).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }),
    year: Number(r.date.slice(0, 4)),
    files: r.files.map((f) => ({ format: f.format, href: mediaUrl(f.file) })),
  }));
}

/** The homepage list: the three newest documents. */
export async function getLatestResources() {
  return (await getResources()).slice(0, 3).map((r) => ({
    type: r.type,
    title: r.title,
    // only the format the row links to; other formats are on the Resources page
    file: r.files[0]?.format ?? "",
    href: r.files[0]?.href ?? "/resources",
  }));
}

/** Payload collection "newsletters": quarterly PDF issues, newest first. */
export async function getNewsletters() {
  return wpNewsletters.map((n) => ({ ...n, href: mediaUrl(n.file), dateLabel: formatDate(n.date) }));
}

/**
 * Stories about skills, jobs and young people, for the We Can Work page.
 * Picked by keyword until stories can be tagged in Payload.
 */
export async function getWorkStories(limit = 6) {
  const pattern = /youth|young|skill|job readiness|entrepreneur|tailoring|welding|employ|we can work/i;
  return (await getNewsList()).filter((s) => pattern.test(s.title)).slice(0, limit);
}
