import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { TenzorEdgeLogo } from "@/components/layout/BrandLogo";
import { buttonClasses } from "@/components/ui/Button";
import { Scene, SceneHeading } from "./Scene";
import { Waterline } from "./Waterline";

export function MakerChapter() {
  const { maker } = homeContent;
  return (
    <Scene id={maker.id} tone="night">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <TenzorEdgeLogo tone="dark" iconSize={34} className="mb-4 lg:mb-6" />
          <SceneHeading night title={maker.title} lead={maker.body} />
          <figure className="mt-7 hidden max-w-[34rem] lg:block">
            <blockquote className="font-heading text-lg font-medium leading-relaxed text-white">
              “{maker.quote}”
            </blockquote>
            <figcaption className="mt-3 text-sm text-[#A3A9B8]">{maker.quoteBy}</figcaption>
          </figure>
          <Link
            href={maker.linkHref}
            className={buttonClasses("on-night-outline", "lg", "mt-5 lg:mt-7")}
          >
            {maker.linkLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <Waterline className="lg:col-span-6" />
      </div>
      <ul className="mt-9 hidden grid-cols-3 gap-8 border-t border-[#262A35] pt-5 text-base text-[#D5D8DE] lg:grid">
        {maker.india.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Scene>
  );
}
