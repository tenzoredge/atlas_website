import React from "react";
import type { Metadata } from "next";
import { legalContent } from "@/content/legal";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { DarkPageHero } from "@/components/ui/DarkPageHero";
import { LegalDocument } from "@/components/legal/LegalDocument";

export const metadata: Metadata = buildMetadata(seoContent.pages.terms);

export default function TermsPage() {
  const { terms } = legalContent;

  return (
    <>
      <DarkPageHero
        title={terms.title}
        lead={`${terms.subtitle} · ${terms.updatedLabel}`}
      />
      <LegalDocument sections={terms.sections} />
    </>
  );
}
