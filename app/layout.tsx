import type { Metadata, Viewport } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FOUNDATION_INFO } from "@/lib/constants";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const socialImage = siteUrl ? new URL("/images/logo.png", siteUrl) : undefined;
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: FOUNDATION_INFO.name,
  description: FOUNDATION_INFO.mission,
  url: siteUrl,
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: FOUNDATION_INFO.name,
    template: `%s | ${FOUNDATION_INFO.name}`,
  },
  description: FOUNDATION_INFO.mission,
  applicationName: FOUNDATION_INFO.name,
  openGraph: {
    type: "website",
    title: FOUNDATION_INFO.name,
    description: FOUNDATION_INFO.mission,
    siteName: FOUNDATION_INFO.name,
    images: socialImage
      ? [{ url: socialImage, alt: `${FOUNDATION_INFO.name} logo` }]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: FOUNDATION_INFO.name,
    description: FOUNDATION_INFO.mission,
    images: socialImage ? [socialImage] : undefined,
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
