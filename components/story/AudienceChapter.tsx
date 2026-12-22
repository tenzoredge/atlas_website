"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { audiences } from "@/content/audiences";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { Scene, SceneHeading } from "./Scene";

export function AudienceChapter() {
  const { audience } = homeContent;
  const [selected, setSelected] = useState<"service" | "internal">("service");
  const profile = audiences[selected];
  const screen = audience.screens[selected];

  return (
    <Scene id={audience.id} tone="white">
      <SceneHeading title={audience.title} lead={audience.lead} />

      <div role="group" aria-label={audience.lead} className="mt-5 grid grid-cols-2 lg:mt-8">
        {[audiences.service, audiences.internal].map((option) => {
          const active = option.key === selected;
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(option.key)}
              className={cn(
                "cursor-pointer border-b-[3px] pb-3 pr-3 text-left font-heading text-base font-semibold transition-colors lg:pb-4 lg:text-2xl",
                active
                  ? "border-accent text-foreground"
                  : "border-border text-muted-foreground hover:border-[#A3A9B8] hover:text-foreground"
              )}
            >
              {option.switchLabel}
            </button>
          );
        })}
      </div>

      <div
        key={selected}
        className="animate-panel-in mt-6 grid items-center gap-6 lg:mt-9 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <p className="text-base leading-relaxed text-foreground lg:text-lg">
            {profile.shortDescription}
          </p>
          <ul className="mt-4 space-y-2.5 lg:mt-5">
            {profile.cardBullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-base text-muted-foreground">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[#166534]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {bullet}
              </li>
            ))}
          </ul>
          <Link href={profile.href} className={buttonClasses("primary", "lg", "mt-5 lg:mt-7")}>
            {profile.cardTitle}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="hidden lg:col-span-7 lg:block">
          <Image
            src={screen.src}
            alt={screen.alt}
            width={1024}
            height={640}
            className="mx-auto block h-auto w-full max-w-[min(100%,72svh)] rounded-xl border border-border shadow-frame"
          />
        </div>
      </div>
    </Scene>
  );
}
