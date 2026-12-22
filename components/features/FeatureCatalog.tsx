"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Compass } from "lucide-react";
import {
  featuresPageContent,
  type AudienceTag,
} from "@/content/features";
import { cn } from "@/lib/cn";
import { AudienceBadge } from "@/components/ui/Badge";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { ScreenFrame } from "@/components/ui/ScreenFrame";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { DarkPageHero } from "@/components/ui/DarkPageHero";
import { buttonClasses } from "@/components/ui/Button";

type FilterOption = "all" | "service" | "internal";

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All features" },
  { id: "service", label: "For service companies" },
  { id: "internal", label: "For internal IT" },
];

const CHAPTER_META: Record<
  string,
  {
    shortLabel: string;
    act: string;
    storyHeadline: string;
  }
> = {
  "asset-management": {
    shortLabel: "Assets",
    act: "track what you own",
    storyHeadline: "Every laptop, UPS and licence — accounted for",
  },
  "qr-asset-tags": {
    shortLabel: "QR tags",
    act: "track what you own",
    storyHeadline: "One scan replaces five phone calls",
  },
  "service-desk": {
    shortLabel: "Service desk",
    act: "fix issues faster",
    storyHeadline: "One queue. Clear owners. Fair business-hour SLAs.",
  },
  "field-service-visits": {
    shortLabel: "Field visits",
    act: "fix issues faster",
    storyHeadline: "Guide every technician on site, right from their phone",
  },
  "contracts-and-amc": {
    shortLabel: "AMCs",
    act: "stay ahead of renewals",
    storyHeadline: "Never miss an AMC renewal again",
  },
  "procurement-and-stock": {
    shortLabel: "Procurement",
    act: "stay ahead of renewals",
    storyHeadline: "From vendor PO to received stock in one flow",
  },
  portals: {
    shortLabel: "Portals",
    act: "give everyone clarity",
    storyHeadline: "Let customers and staff check updates themselves",
  },
  "dashboard-and-reports": {
    shortLabel: "Reports",
    act: "give everyone clarity",
    storyHeadline: "Answers ready whenever management asks",
  },
  platform: {
    shortLabel: "Platform",
    act: "give everyone clarity",
    storyHeadline: "Quiet, reliable foundations for daily operations",
  },
};

function matchesFilter(tag: AudienceTag, filter: FilterOption): boolean {
  if (filter === "all") return true;
  return tag === "both" || tag === filter;
}

export function FeatureCatalog() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [activeId, setActiveId] = useState<string>(
    featuresPageContent.groups[0]?.id ?? ""
  );
  const [progress, setProgress] = useState(0);
  const subNavScrollRef = useRef<HTMLDivElement>(null);

  const visibleGroups = useMemo(
    () =>
      featuresPageContent.groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => matchesFilter(item.audience, filter)),
        }))
        .filter((group) => group.items.length > 0),
    [filter]
  );

  // Subtle reading progress bar along the bottom edge of the slim chapter bar
  useEffect(() => {
    function updateProgress() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setProgress(ratio * 100);
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Scrollspy for active chapter underline
  useEffect(() => {
    const ids = visibleGroups.map((g) => g.id).concat("roadmap");
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (intersecting[0]?.target.id) {
          setActiveId(intersecting[0].target.id);
        }
      },
      { rootMargin: "-130px 0px -58% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [visibleGroups]);

  // Keep active chapter link visible on smaller screens
  useEffect(() => {
    const container = subNavScrollRef.current;
    if (!container || !activeId) return;
    const link = container.querySelector<HTMLAnchorElement>(
      `a[href="#${CSS.escape(activeId)}"]`
    );
    if (!link) return;
    const left =
      link.offsetLeft - container.clientWidth / 2 + link.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activeId]);

  const resolvedActiveId =
    activeId === "roadmap" || visibleGroups.some((g) => g.id === activeId)
      ? activeId
      : visibleGroups[0]?.id ?? "";

  return (
    <>
      <DarkPageHero
        title={featuresPageContent.title}
        lead={featuresPageContent.lead}
      >
        <div
          role="tablist"
          aria-label="Filter features by team type"
          className="inline-flex flex-wrap gap-2 rounded-lg border border-[#262A35] bg-[#15181F] p-1.5"
        >
          {FILTERS.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={cn(
                  "min-h-10 rounded-md px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "bg-white text-[#0B0D12]"
                    : "text-[#A3A9B8] hover:bg-[#1E222C] hover:text-white"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </DarkPageHero>

      {/* Discreet, slim full-width sticky chapter strip (zero wasted sidebar width) */}
      <nav
        aria-label="Feature chapters"
        className="sticky top-16 z-30 border-b border-border bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div
            ref={subNavScrollRef}
            className="no-scrollbar flex h-11 items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {visibleGroups.map((group) => {
              const meta = CHAPTER_META[group.id];
              const isCurrent = resolvedActiveId === group.id;
              return (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  onClick={() => setActiveId(group.id)}
                  aria-current={isCurrent ? "true" : undefined}
                  className={cn(
                    "relative inline-flex h-full shrink-0 items-center whitespace-nowrap px-2.5 text-[13px] transition-colors",
                    isCurrent
                      ? "font-semibold text-foreground"
                      : "font-medium text-subtle-foreground hover:text-foreground"
                  )}
                >
                  {meta?.shortLabel ?? group.title}
                  {isCurrent ? (
                    <span
                      className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              );
            })}
            <span className="mx-1 hidden h-3.5 w-px shrink-0 bg-border sm:inline-block" aria-hidden="true" />
            <a
              href="#roadmap"
              onClick={() => setActiveId("roadmap")}
              aria-current={resolvedActiveId === "roadmap" ? "true" : undefined}
              className={cn(
                "relative inline-flex h-full shrink-0 items-center whitespace-nowrap px-2.5 text-[13px] transition-colors",
                resolvedActiveId === "roadmap"
                  ? "font-semibold text-foreground"
                  : "font-medium text-subtle-foreground hover:text-foreground"
              )}
            >
              Roadmap
              {resolvedActiveId === "roadmap" ? (
                <span
                  className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
              ) : null}
            </a>
          </div>
        </div>
        {/* Subtle reading progress hairline */}
        <div
          className="h-[1.5px] bg-accent/80 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </nav>

      {/* Full-width story-oriented chapters */}
      <div>
        {visibleGroups.map((group, idx) => {
          const meta = CHAPTER_META[group.id];
          const reversed = idx % 2 === 1;
          const isPhone = group.screenshot?.frame === "phone";
          const hasScreen = Boolean(group.screenshot);

          return (
            <section
              key={group.id}
              id={group.id}
              className={cn(
                "scroll-mt-28 py-12 lg:flex lg:min-h-[calc(100svh-7.1rem)] lg:flex-col lg:justify-center lg:py-3",
                idx % 2 === 0 ? "bg-white" : "bg-background"
              )}
            >
              <div className="mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8">
                <div
                  className={cn(
                    "grid gap-8 lg:gap-10 lg:items-center",
                    hasScreen ? "lg:grid-cols-12" : "lg:grid-cols-1"
                  )}
                >
                  {/* Story & capability list */}
                  <div
                    className={cn(
                      "min-w-0",
                      hasScreen ? "lg:col-span-6" : "max-w-4xl",
                      hasScreen && reversed && "lg:order-2"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-foreground shadow-xs">
                        <FeatureIcon name={group.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-muted-foreground">
                        {group.title}
                        <span className="hidden sm:inline">, to {meta?.act}</span>
                      </span>
                      {group.groupAudience !== "both" ? (
                        <AudienceBadge audience={group.groupAudience} />
                      ) : null}
                    </div>

                    <h2 className="mt-3 text-balance font-heading text-h2 font-bold tracking-[-0.02em] text-foreground">
                      {meta?.storyHeadline ?? group.title}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {group.subtitle}
                    </p>

                    <ul
                      className={cn(
                        "mt-3 divide-y divide-border border-y border-border",
                        !hasScreen && "sm:grid sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0"
                      )}
                    >
                      {group.items.map((item) => (
                        <li
                          key={item.text}
                          className={cn(
                            "flex items-start gap-2.5 py-1.5 lg:py-2",
                            !hasScreen && "border-b border-border"
                          )}
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#166534]"
                            strokeWidth={2.25}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm leading-snug text-foreground lg:text-base lg:leading-snug">
                              {item.text}
                            </p>
                            {item.audience !== "both" ? (
                              <div className="mt-1">
                                <AudienceBadge audience={item.audience} />
                              </div>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ul>

                    {group.groupAudience !== "both" ? (
                      <Link
                        href={
                          group.groupAudience === "service"
                            ? "/for-service-companies/"
                            : "/for-internal-it/"
                        }
                        className={buttonClasses("outline", "sm", "mt-5")}
                      >
                        {group.groupAudience === "service"
                          ? "See Service Provider story"
                          : "See Internal IT story"}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>

                  {/* Full-size visual showcase sized to fit inside one viewport */}
                  {group.screenshot ? (
                    <div
                      className={cn(
                        "min-w-0 lg:col-span-6",
                        reversed && "lg:order-1"
                      )}
                    >
                      {isPhone ? (
                        <div className="flex items-center justify-center rounded-2xl border border-border bg-card/70 px-6 py-6 sm:py-8">
                          <PhoneFrame
                            src={group.screenshot.src}
                            alt={group.screenshot.alt}
                            caption={group.screenshot.caption}
                            compact
                          />
                        </div>
                      ) : (
                        <div className="stage-tilt">
                          <ScreenFrame
                            src={group.screenshot.src}
                            alt={group.screenshot.alt}
                            urlLabel={group.screenshot.caption}
                          />
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Quiet roadmap band */}
      <section
        id="roadmap"
        className="scroll-mt-28 border-t border-border bg-muted py-14 lg:py-16"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <p className="inline-flex items-center gap-2 text-base font-semibold text-muted-foreground">
                <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
                {featuresPageContent.roadmap.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-h2 font-semibold text-foreground">
                {featuresPageContent.roadmap.title}
              </h2>
            </div>

            <div className="grid flex-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:max-w-2xl">
              {featuresPageContent.roadmap.items.map((item) => (
                <div key={item.title} className="bg-card p-6">
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
