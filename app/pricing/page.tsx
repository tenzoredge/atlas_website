import React from "react";
import type { Metadata } from "next";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { PricingView } from "@/components/pricing/PricingView";
import { FinalCta } from "@/components/ui/FinalCta";

export const metadata: Metadata = buildMetadata(seoContent.pages.pricing);

export default function PricingPage() {
  return (
    <>
      <PricingView />
      <FinalCta
        title="Want to explore before asking for a quote?"
        description="Log in to a real demo company right now — no sign-up needed."
      />
    </>
  );
}
