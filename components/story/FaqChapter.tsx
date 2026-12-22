import React from "react";
import Link from "next/link";
import type { FaqItem } from "@/content/faq";
import { buttonClasses } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Scene, SceneHeading } from "./Scene";

interface FaqChapterProps {
  id?: string;
  title: string;
  lead: string;
  linkLabel: string;
  linkHref: string;
  items: readonly FaqItem[];
}

export function FaqChapter({ id, title, lead, linkLabel, linkHref, items }: FaqChapterProps) {
  return (
    <Scene
      id={id}
      tone="canvas"
      innerClassName="grid items-center gap-6 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-4">
        <SceneHeading title={title} lead={lead} />
        <Link href={linkHref} className={buttonClasses("outline", "lg", "mt-5 lg:mt-7")}>
          {linkLabel}
        </Link>
      </div>
      <FaqAccordion items={items} className="lg:col-span-8" />
    </Scene>
  );
}
