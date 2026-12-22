import React from "react";
import type { Metadata } from "next";
import { legalContent } from "@/content/legal";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { DarkPageHero } from "@/components/ui/DarkPageHero";
import { LegalDocument } from "@/components/legal/LegalDocument";

export const metadata: Metadata = buildMetadata(seoContent.pages.privacy);

export default function PrivacyPage() {
  const { privacy } = legalContent;

  return (
    <>
      <DarkPageHero
        title={privacy.title}
        lead={`${privacy.subtitle} · ${privacy.updatedLabel}`}
      />
      <LegalDocument sections={privacy.sections} />
    </>
  );
}
