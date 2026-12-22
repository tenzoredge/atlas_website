import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { buttonClasses } from "@/components/ui/Button";
import { KeepName } from "@/components/ui/KeepName";

const { finalCta } = homeContent;

interface FinalCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/** Closing band for the inner pages. The V from the home page, seen from above. */
export function FinalCta({
  title = finalCta.title,
  description = finalCta.description,
  primaryLabel = finalCta.primaryCta.label,
  primaryHref = finalCta.primaryCta.href,
  secondaryLabel = finalCta.secondaryCta.label,
  secondaryHref = finalCta.secondaryCta.href,
}: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#262A35] bg-[#0B0D12] text-white">
      <svg
        viewBox="0 0 454 341"
        className="pointer-events-none absolute -bottom-16 right-[4%] hidden h-[125%] lg:block"
        aria-hidden="true"
      >
        <path d="M24.7 0 L227 288 L227 341 L0 17 Z" fill="#C40F2E" />
        <path d="M429.3 0 L227 288 L227 341 L454 17 Z" fill="#FF2D3D" />
      </svg>
      <div className="relative mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="max-w-xl text-balance font-heading text-h1 font-bold tracking-[-0.03em] text-white">
          <KeepName>{title}</KeepName>
        </h2>
        <p className="mt-3 max-w-lg text-lead text-[#A3A9B8]">{description}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href={primaryHref} className={buttonClasses("accent", "xl")}>
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href={secondaryHref} className={buttonClasses("on-night-outline", "xl")}>
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
