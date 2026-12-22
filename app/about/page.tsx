import React from "react";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { aboutContent } from "@/content/about";
import { seoContent } from "@/content/seo";
import { buildMetadata } from "@/lib/seo";
import { TenzorEdgeLogo } from "@/components/layout/BrandLogo";
import { Scene, SceneHeading } from "@/components/story/Scene";
import { buttonClasses } from "@/components/ui/Button";
import { FinalCta } from "@/components/ui/FinalCta";
import { KeepName } from "@/components/ui/KeepName";

export const metadata: Metadata = buildMetadata(seoContent.pages.about);

const timing = (d: number, t = 600) =>
  ({ "--d": `${d}ms`, "--t": `${t}ms` }) as React.CSSProperties;

/** From the server room to Atlas-V, one step at a time. */
function CareerClimb() {
  const { path } = aboutContent;
  return (
    <ol className="space-y-2 lg:space-y-3">
      {path.map((step, i) => {
        const last = i === path.length - 1;
        return (
          <li
            key={step.title}
            className="pop rounded-lg px-4 py-3 lg:px-6 lg:py-4"
            style={{
              ...timing(i * 260),
              marginLeft: `${(path.length - 1 - i) * 7}%`,
              background: last ? "#C40F2E" : "#1E222C",
            }}
          >
            <h3 className="font-heading text-base font-semibold text-white lg:text-lg">
              {step.title}
            </h3>
            <p className={last ? "hidden text-base text-white lg:block" : "hidden text-base text-[#A3A9B8] lg:block"}>
              {step.detail}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <>
      <Scene
        tone="night"
        innerClassName="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
      >
        <div className="lg:col-span-6">
          <TenzorEdgeLogo tone="dark" iconSize={40} className="mb-5 lg:mb-7" />
          <SceneHeading as="h1" night title={aboutContent.title} lead={aboutContent.lead} />
          <p className="mt-4 text-base text-white">{aboutContent.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={aboutContent.links.website}
              target="_blank"
              rel="noopener"
              className={buttonClasses("on-night-primary", "lg")}
            >
              Visit tenzoredge.com
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={aboutContent.links.linkedin}
              target="_blank"
              rel="noopener"
              className={buttonClasses("on-night-outline", "lg")}
            >
              LinkedIn
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <CareerClimb />
        </div>
      </Scene>

      <Scene tone="white">
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-14">
          {aboutContent.story.map((block, i) => (
            <article key={block.heading} className="rise" style={timing(i * 140)}>
              <h2 className="font-heading text-h2 font-bold tracking-[-0.02em] text-foreground">
                <KeepName>{block.heading}</KeepName>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:text-lg">
                {block.body}
              </p>
            </article>
          ))}
        </div>
        <figure className="mt-8 border-t border-border pt-7 lg:mt-10 lg:pt-8">
          <blockquote className="max-w-4xl text-pretty font-heading text-h2 font-semibold tracking-[-0.02em] text-foreground">
            “{aboutContent.quote}”
          </blockquote>
          <figcaption className="mt-4 text-base text-muted-foreground">
            {aboutContent.quoteBy}
          </figcaption>
        </figure>
      </Scene>

      <section className="bg-background">
        <div className="mx-auto grid max-w-site gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20">
          <div className="lg:col-span-4">
            <h2 className="text-balance font-heading text-h1 font-bold tracking-[-0.03em] text-foreground">
              {aboutContent.pillarsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
              {aboutContent.pillarsSubtitle}
            </p>
          </div>
          <ul className="border-t border-border lg:col-span-8">
            {aboutContent.pillars.map((pillar) => (
              <li
                key={pillar.title}
                className="grid gap-1 border-b border-border py-4 sm:grid-cols-2 sm:gap-8 lg:py-5"
              >
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-base text-muted-foreground">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        title={aboutContent.cta.title}
        description={aboutContent.cta.description}
        primaryLabel={aboutContent.cta.primaryLabel}
        primaryHref={aboutContent.cta.primaryHref}
        secondaryLabel={aboutContent.cta.secondaryLabel}
        secondaryHref={aboutContent.cta.secondaryHref}
      />
    </>
  );
}
