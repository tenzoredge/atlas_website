import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { contactContent } from "@/content/contact";
import { seoContent } from "@/content/seo";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { buttonClasses } from "@/components/ui/Button";
import { ContactForm } from "@/components/contact/ContactForm";
import { Scene, SceneHeading } from "@/components/story/Scene";

export const metadata: Metadata = buildMetadata(seoContent.pages.contact);

export default function ContactPage() {
  return (
    <Scene
      tone="night"
      className="border-b border-[#262A35]"
      innerClassName="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
    >
      <div className="lg:col-span-5">
        <SceneHeading as="h1" night title={contactContent.title} lead={contactContent.lead} />
        <ul className="mt-6 space-y-3 text-base text-white lg:mt-8">
          <li className="flex items-center gap-3">
            <Mail className="h-5 w-5 shrink-0 text-[#A3A9B8]" aria-hidden="true" />
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold underline-offset-4 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-[#A3A9B8]" aria-hidden="true" />
            {siteConfig.companyName}, {siteConfig.companyLocation}
          </li>
        </ul>
        <div className="mt-6 border-t border-[#262A35] pt-6 lg:mt-8">
          <h2 className="font-heading text-lg font-semibold text-white">
            {contactContent.preferDemoTitle}
          </h2>
          <p className="mt-1 text-base text-[#A3A9B8]">{contactContent.preferDemoBody}</p>
          <Link
            href={contactContent.preferDemoHref}
            className={buttonClasses("on-night-outline", "lg", "mt-4")}
          >
            {contactContent.preferDemoLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </Scene>
  );
}
