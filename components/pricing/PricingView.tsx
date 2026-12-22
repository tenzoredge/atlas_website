import React from "react";
import { pricingContent } from "@/content/pricing";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqChapter } from "@/components/story/FaqChapter";
import { Scene, SceneHeading } from "@/components/story/Scene";

export function PricingView() {
  const { modelHighlight, requestCard, addOns } = pricingContent;

  return (
    <>
      <Scene
        tone="night"
        innerClassName="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
      >
        <div className="lg:col-span-5">
          <SceneHeading as="h1" night title={pricingContent.title} lead={pricingContent.lead} />
          <ul className="mt-6 border-t border-[#262A35] lg:mt-8">
            {modelHighlight.points.map((point) => (
              <li key={point.title} className="border-b border-[#262A35] py-3.5">
                <h2 className="font-heading text-lg font-semibold text-white">{point.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#A3A9B8]">{point.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#A3A9B8]">
            Rather write?{" "}
            <a
              href={`mailto:${siteConfig.pricingEmail}`}
              className="font-semibold text-white underline underline-offset-4"
            >
              {siteConfig.pricingEmail}
            </a>
          </p>
        </div>
        <div id="request-pricing" className="lg:col-span-7">
          <ContactForm intent="pricing" title={requestCard.title} />
        </div>
      </Scene>

      <section className="bg-white">
        <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="font-heading text-h1 font-bold tracking-[-0.03em] text-foreground">
            {addOns.title}
          </h2>
          <ul className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-3 md:gap-10">
            {addOns.items.map((item) => (
              <li key={item.title}>
                <h3 className="font-heading text-h3 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-base text-muted-foreground">{item.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {addOns.roadmapNote}
          </p>
        </div>
      </section>

      <FaqChapter
        title={pricingContent.faqTitle}
        lead="Something else on your mind? Put it in the form above and we’ll answer with the quote."
        linkLabel="Back to the form"
        linkHref="#request-pricing"
        items={pricingContent.faq}
      />
    </>
  );
}
