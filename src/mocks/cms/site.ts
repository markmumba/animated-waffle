// Site-wide content: navigation, contact details and footer links.
// Kept in one place so it can later come from the CMS (Payload globals).

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Members & Structures", href: "/members" },
  { label: "We Can Work", href: "/youth" },
  { label: "Resource Centre", href: "/resources" },
  { label: "News", href: "/news" },
];

export const contact = {
  address: "Plot 530, Bukoto–Kisasi Road, Kampala",
  addressLines: ["Plot 530, Bukoto–Kisasi Road", "P.O. Box 8567, Kampala"],
  phones: ["+256 759 684 292", "+256 760 724 657"],
  email: "info@nudipu.org",
  hours: "Mon–Fri, 8:00am–5:00pm",
};

export const utilityLinks: NavLink[] = [
  { label: "Social Enterprise", href: "/social-enterprise" },
  { label: "Opportunities", href: "/youth#opportunities" },
  { label: "Whistle Blower", href: "/whistleblower" },
  { label: "Contact", href: "/contact" },
];

export const donateHref = "/donate";

/**
 * The anonymous Microsoft Forms survey NUDIPU already uses for reports
 * (embedded on nudipu.org/whistle-blower). Staff read responses there.
 */
export const whistleblowerForm = {
  url: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=60nfXF5L7kOawX3arN-y8UF4N30J4fVHl6j0mrHBQeJUNVZOS0tJREdNR0ZYRVBJSzkwUkw1UzZLNS4u",
};

/** From nudipu.org/donate. */
export const donation = { momoPayCode: "661816" };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About us", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Members and structures", href: "/members" },
      { label: "We Can Work", href: "/youth" },
      { label: "Social enterprise", href: "/social-enterprise" },
      { label: "Partner with us", href: "/partner" },
      { label: "News", href: "/news" },
      { label: "Testimonies", href: "/testimonies" },
      { label: "Videos and media", href: "/media" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Publications", href: "/resources" },
      { label: "Policy briefs", href: "/resources" },
      { label: "Newsletters", href: "/resources#newsletter" },
      { label: "Careers and tenders", href: "/youth#opportunities" },
      { label: "Whistle Blower", href: "/whistleblower" },
    ],
  },
];

/** Phone number in the form tel: links need, e.g. "+256759684292". */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
