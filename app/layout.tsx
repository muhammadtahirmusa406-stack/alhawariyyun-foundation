import type { Metadata, Viewport } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  FOUNDATION_CONTACT,
  FOUNDATION_INFO,
  FOUNDATION_LEADERSHIP,
} from "@/lib/constants";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const siteUrl = getSiteUrl();
const socialImage = siteUrl ? new URL("/images/logo.png", siteUrl) : undefined;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: FOUNDATION_INFO.name,
  alternateName: FOUNDATION_INFO.shortName,
  description: FOUNDATION_INFO.mission,
  foundingDate: String(FOUNDATION_INFO.foundedYear),
  url: siteUrl,
  telephone: FOUNDATION_CONTACT.phoneHref,
  ...(FOUNDATION_CONTACT.email ? { email: FOUNDATION_CONTACT.email } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Takur Site",
    addressLocality: "Dutse",
    addressRegion: "Jigawa State",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "general inquiries",
    name: FOUNDATION_CONTACT.secretary,
    telephone: FOUNDATION_CONTACT.phoneHref,
    ...(FOUNDATION_CONTACT.email ? { email: FOUNDATION_CONTACT.email } : {}),
    areaServed: "NG",
    availableLanguage: ["en", "ha"],
  },
  founder: {
    "@type": "Person",
    name: FOUNDATION_LEADERSHIP.patronName,
    jobTitle: FOUNDATION_LEADERSHIP.patronRole,
  },
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: FOUNDATION_INFO.name,
    template: `%s | ${FOUNDATION_INFO.name}`,
  },
  description: FOUNDATION_INFO.mission,
  applicationName: FOUNDATION_INFO.name,
  keywords: [
    "Al-Hawariyyun Dutse Islamic Foundation",
    "Islamic charity Dutse",
    "Jigawa State NGO",
    "orphan welfare Nigeria",
    "Da'wah Dutse",
    "rural village outreach",
    "Ramadan lectures Dutse",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_NG",
    title: FOUNDATION_INFO.name,
    description: FOUNDATION_INFO.tagline,
    siteName: FOUNDATION_INFO.name,
    url: siteUrl,
    images: socialImage
      ? [{ url: socialImage, alt: `${FOUNDATION_INFO.name} logo` }]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: FOUNDATION_INFO.name,
    description: FOUNDATION_INFO.tagline,
    images: socialImage ? [socialImage] : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f6b3e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-foundation-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          href="#main-content"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
