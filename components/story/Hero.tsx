import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { buttonClasses } from "@/components/ui/Button";
import { AtlasGlobe } from "./AtlasGlobe";
import { Scene } from "./Scene";

export function Hero() {
  const { hero } = homeContent;

  return (
    <Scene
      id="top"
      tone="night"
      innerClassName="grid items-center gap-5 lg:grid-cols-12 lg:gap-6"
    >
      <div className="lg:col-span-6">
        <h1 className="font-heading text-[2.35rem] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[3.2rem] lg:text-[3.9rem]">
          {hero.headline.map((line, i) => (
            <span
              key={line}
              className={i === 2 ? "block text-[#FF2D3D]" : "block"}
            >
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-[33rem] text-pretty text-base leading-relaxed text-[#D5D8DE] lg:mt-6 lg:text-lg">
          {hero.lead}
        </p>
        <div className="mt-5 flex gap-3 lg:mt-8">
          <Link
            href={hero.primaryCta.href}
            className={buttonClasses("accent", "xl", "flex-1 px-3 sm:flex-none sm:px-7")}
          >
            {hero.primaryCta.label}
            <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className={buttonClasses("on-night-outline", "xl", "flex-1 px-3 sm:flex-none sm:px-7")}
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
        <p className="mt-6 hidden max-w-md text-sm leading-relaxed text-[#A3A9B8] lg:block">
          {hero.note}
        </p>
      </div>

      <div className="flex justify-center lg:col-span-6">
        <AtlasGlobe className="h-[clamp(13rem,calc(100svh-32rem),21rem)] lg:h-[min(37rem,calc(100svh-8rem))]" />
      </div>
    </Scene>
  );
}
