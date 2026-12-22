import React from "react";
import type { Metadata } from "next";
import { audiences } from "@/content/audiences";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { AudiencePageView } from "@/components/audience/AudiencePageView";

export const metadata: Metadata = buildMetadata(seoContent.pages.internalIt);

export default function InternalItPage() {
  return (
    <AudiencePageView
      profile={audiences.internal}
      otherProfile={audiences.service}
    />
  );
}
