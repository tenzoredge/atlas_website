import React from "react";
import type { Metadata } from "next";
import { demoContent } from "@/content/demo";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { DarkPageHero } from "@/components/ui/DarkPageHero";
import { DemoDirectory } from "@/components/demo/DemoDirectory";

export const metadata: Metadata = buildMetadata(seoContent.pages.demo);

export default function DemoPage() {
  return (
    <>
      <DarkPageHero
        title={demoContent.title}
        lead={demoContent.lead}
      />
      <DemoDirectory />
    </>
  );
}
