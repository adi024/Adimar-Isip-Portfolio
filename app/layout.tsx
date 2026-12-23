import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PointerLight } from "@/components/PointerLight";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getSiteUrl, siteConfig, siteMeta } from "@/lib/site-config";
import "./globals.css";

// Dusk's two faces. next/font downloads them at build time and serves them from this site,
// so visitors make no request to Google.
const display = Wix_Madefor_Display({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-wix-display",
  display: "swap",
});
const body = Wix_Madefor_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-wix-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: siteMeta.title, template: `%s | ${siteMeta.shortTitle}` },
  description: siteMeta.description,
  applicationName: siteMeta.shortTitle,
  authors: [{ name: siteConfig.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#14161c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.professionalTitle,
  email: `mailto:${siteConfig.email}`,
  sameAs: [siteConfig.linkedinUrl].filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <PointerLight />
        <ScrollReveal />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
