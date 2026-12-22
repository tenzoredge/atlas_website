import React from "react";
import type { Metadata } from "next";
import { legalContent } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";
import { DarkPageHero } from "@/components/ui/DarkPageHero";
import { LegalDocument } from "@/components/legal/LegalDocument";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy — Atlas-V",
  description:
    "Details of browser storage, Google Analytics 4 and Microsoft Clarity consent cookies used on atlaste.com.",
  path: "/cookies/",
});

export default function CookiesPage() {
  const { cookies } = legalContent;

  return (
    <>
      <DarkPageHero
        title={cookies.title}
        lead={`${cookies.subtitle} · ${cookies.updatedLabel}`}
      />
      <LegalDocument sections={cookies.sections} />
    </>
  );
}
