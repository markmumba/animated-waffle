import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { APPLY_SAVED_SETTINGS } from "@/lib/accessibility";
import { getSiteSettings } from "@/lib/data/cms";
import "@/styles/tokens.css";
import "@/styles/site.css";
import "@/styles/accessibility-modes.css";

// Atkinson Hyperlegible Next: designed by the Braille Institute for low-vision readers.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NUDIPU — National Union of Disabled Persons of Uganda",
    template: "%s · NUDIPU",
  },
  description:
    "The umbrella union of persons with disabilities in Uganda: advocacy, inclusive education, livelihoods and health across 112 district unions.",
};

// Public website layout. Lives in the (site) route group so the Payload admin
// can later have its own root layout in a separate (payload) group.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  // CMS: Payload global "site" (navigation, contact details, footer links).
  const { mainNav, donateHref } = getSiteSettings();
  return (
    // The script below adds data attributes to <html> before React starts.
    <html lang="en" className={atkinson.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_SETTINGS }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <UtilityBar />
        <SiteHeader mainNav={mainNav} donateHref={donateHref} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
