import React from "react";
import type { Metadata } from "next";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { FeatureCatalog } from "@/components/features/FeatureCatalog";
import { FinalCta } from "@/components/ui/FinalCta";

export const metadata: Metadata = buildMetadata(seoContent.pages.features);

export default function FeaturesPage() {
  return (
    <>
      <FeatureCatalog />
      <FinalCta
        title="See every module in the live demo"
        description="Log straight into a working demo company — no sign-up required."
      />
    </>
  );
}
