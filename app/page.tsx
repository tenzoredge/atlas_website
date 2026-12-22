import React from "react";
import type { Metadata } from "next";
import { homeContent } from "@/content/home";
import { homeFaq } from "@/content/faq";
import { seoContent } from "@/content/seo";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/story/Hero";
import { MessChapter } from "@/components/story/MessChapter";
import { ScanChapter } from "@/components/story/ScanChapter";
import { ClockChapter } from "@/components/story/ClockChapter";
import { VisitChapter } from "@/components/story/VisitChapter";
import { RenewalChapter } from "@/components/story/RenewalChapter";
import { VisibilityChapter } from "@/components/story/VisibilityChapter";
import { ModulesChapter } from "@/components/story/ModulesChapter";
import { AudienceChapter } from "@/components/story/AudienceChapter";
import { MakerChapter } from "@/components/story/MakerChapter";
import { FaqChapter } from "@/components/story/FaqChapter";
import { DemoChapter } from "@/components/story/DemoChapter";
import { ChapterRail } from "@/components/story/ChapterRail";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = buildMetadata(seoContent.pages.home);

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.productName,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  provider: {
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.companyWebsite,
  },
};

const c = homeContent;
const chapters = [
  { id: "top", label: "Start", night: true },
  { id: c.mess.id, label: c.mess.navLabel },
  { id: c.scan.id, label: c.scan.navLabel },
  { id: c.clock.id, label: c.clock.navLabel },
  { id: c.visit.id, label: c.visit.navLabel, night: true },
  { id: c.renewal.id, label: c.renewal.navLabel },
  { id: c.visibility.id, label: c.visibility.navLabel },
  { id: c.modules.id, label: c.modules.navLabel },
  { id: c.audience.id, label: c.audience.navLabel },
  { id: c.maker.id, label: c.maker.navLabel, night: true },
  { id: c.faq.id, label: c.faq.navLabel },
  { id: c.demo.id, label: c.demo.navLabel, night: true },
];

export default function HomePage() {
  return (
    <div className="story">
      <JsonLd data={softwareSchema} />
      <ChapterRail chapters={chapters} />
      <Hero />
      <MessChapter />
      <ScanChapter />
      <ClockChapter />
      <VisitChapter />
      <RenewalChapter />
      <VisibilityChapter />
      <ModulesChapter />
      <AudienceChapter />
      <MakerChapter />
      <FaqChapter
        id={c.faq.id}
        title={c.faq.title}
        lead={c.faq.lead}
        linkLabel={c.faq.linkLabel}
        linkHref={c.faq.linkHref}
        items={homeFaq}
      />
      <DemoChapter />
    </div>
  );
}
