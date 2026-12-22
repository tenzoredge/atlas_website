import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AudienceProfile } from "@/content/audiences";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { FinalCta } from "@/components/ui/FinalCta";
import { ScreenGallery } from "@/components/ui/ScreenGallery";
import { Scene, SceneHeading } from "@/components/story/Scene";
import { AudienceFaq, RoleGains, ValueLeaks, WorkFlow } from "./AudienceSections";

interface AudiencePageViewProps {
  profile: AudienceProfile;
  otherProfile: AudienceProfile;
}

export function AudiencePageView({ profile, otherProfile }: AudiencePageViewProps) {
  const { page } = profile;

  return (
    <>
      <Scene
        tone="night"
        innerClassName="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <SceneHeading as="h1" night title={page.title} lead={page.lead} />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
            <Link href="/demo/" className={buttonClasses("accent", "xl")}>
              Try the live demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact/" className={buttonClasses("on-night-outline", "xl")}>
              Book a demo
            </Link>
          </div>
        </div>
        <figure className="lg:col-span-7">
          <Image
            src={page.heroScreen.src}
            alt={page.heroScreen.alt}
            width={1024}
            height={640}
            priority
            className="block h-auto w-full rounded-xl border border-[#262A35]"
          />
          <figcaption className="mt-3 text-sm text-[#A3A9B8]">{page.heroScreen.caption}</figcaption>
        </figure>
      </Scene>

      <ValueLeaks value={page.value} />
      <WorkFlow flow={page.flow} />

      <Scene tone="white">
        <div className="rise grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-14">
          <h2 className="text-balance font-heading text-h1 font-bold tracking-[-0.03em] text-foreground">
            {page.introHeading}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
            {page.introBody}
          </p>
        </div>
        <ul
          className={cn(
            "mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-9 lg:gap-x-9 lg:gap-y-7",
            page.benefits.length > 6 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          )}
        >
          {page.benefits.map((benefit, i) => (
            <li
              key={benefit.title}
              className="pop border-t-2 border-foreground pt-4"
              style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
            >
              <FeatureIcon name={benefit.icon} className="h-6 w-6 text-accent" />
              <div className="mt-3">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground lg:text-[0.95rem]">
                  {benefit.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Scene>

      <RoleGains roles={page.roles} />

      <Scene tone="white">
        <ScreenGallery
          heading={<SceneHeading title="Have a look around" lead={page.demoRoleHint} />}
          shots={page.screenshots}
        />
      </Scene>

      <AudienceFaq title={page.faqTitle} items={page.faqs} />

      <section className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-site flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-base text-muted-foreground">
            Not you? Atlas-V also works {otherProfile.cardTitle.replace(/^For/, "for")}.
          </p>
          <Link
            href={otherProfile.href}
            className={buttonClasses("outline", "default", "self-start sm:self-auto")}
          >
            {otherProfile.cardTitle}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FinalCta
        title="Try this setup in the live demo"
        description="The data is made up. Everything else is the real product."
        primaryLabel="Open the live demo"
        secondaryLabel="View all features"
        secondaryHref="/features/"
      />
    </>
  );
}
