import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { seoContent } from "@/content/seo";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function buildMetadata({
  title,
  description,
  path,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, siteConfig.siteUrl).toString();
  const ogImageUrl = new URL("/og/og-image.png", siteConfig.siteUrl).toString();

  return {
    title,
    description,
    keywords: [...seoContent.keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.productName,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.productName} — ${siteConfig.taglineShort}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
