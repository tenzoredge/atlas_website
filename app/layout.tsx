import React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { seoContent } from "@/content/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { BackToTop } from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/ui/JsonLd";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
  display: "swap",
});

const verificationOther: Record<string, string> = {};
if (siteConfig.analytics.bingVerification) {
  verificationOther["msvalidate.01"] = siteConfig.analytics.bingVerification;
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: seoContent.pages.home.title,
  description: seoContent.pages.home.description,
  keywords: [...seoContent.keywords],
  ...(siteConfig.analytics.gscVerification || Object.keys(verificationOther).length > 0
    ? {
        verification: {
          ...(siteConfig.analytics.gscVerification
            ? { google: siteConfig.analytics.gscVerification }
            : {}),
          ...(Object.keys(verificationOther).length > 0
            ? { other: verificationOther }
            : {}),
        },
      }
    : {}),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.companyName,
  url: siteConfig.companyWebsite,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  brand: {
    "@type": "Brand",
    name: siteConfig.productName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={organizationSchema} />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
        <CookieConsent />
      </body>
    </html>
  );
}
