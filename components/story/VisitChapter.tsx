"use client";

import React, { useState } from "react";
import { CheckCircle2, IndianRupee } from "lucide-react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";
import { Scene, SceneHeading } from "./Scene";
import { StoryPhone } from "./StoryPhone";

export function VisitChapter() {
  const { visit } = homeContent;
  const [cover, setCover] = useState<"non" | "comp">("non");
  const active = visit.options.find((o) => o.key === cover) ?? visit.options[0];

  return (
    <Scene
      id={visit.id}
      tone="night"
      innerClassName="grid items-center gap-6 lg:grid-cols-12 lg:gap-12"
    >
      <StoryPhone
        {...visit.phone}
        night
        className="rise hidden w-[min(19rem,38svh)] lg:col-span-4 lg:block"
      />

      <div className="lg:col-span-8">
        <SceneHeading night stamp={visit.stamp} title={visit.title} lead={visit.lead} />

        {/* The steps on her phone, as a route */}
        <ol className="relative mt-6 grid grid-cols-4 lg:mt-9">
          <svg
            className="absolute left-0 top-[0.45rem] h-0.5 w-full"
            preserveAspectRatio="none"
            viewBox="0 0 100 2"
            aria-hidden="true"
          >
            <path d="M0 1 H76" stroke="#262A35" strokeWidth="2" />
            <path
              d="M0 1 H76"
              pathLength={1}
              className="draw"
              style={{ "--d": "300ms", "--t": "1600ms" } as React.CSSProperties}
              stroke="#FF2D3D"
              strokeWidth="2"
            />
          </svg>
          {visit.steps.map((step, i) => (
            <li
              key={step}
              className="pop relative"
              style={{ "--d": `${300 + i * 400}ms` } as React.CSSProperties}
            >
              <span
                className="block h-4 w-4 rounded-full border-[3px] border-[#FF2D3D] bg-[#0B0D12]"
                aria-hidden="true"
              />
              <span className="mt-2 block text-sm font-medium text-white lg:text-base">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 lg:mt-9">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-sm text-[#A3A9B8] lg:text-base">{visit.coverLabel}</p>
            <div
              role="group"
              aria-label={visit.coverLabel}
              className="inline-flex rounded-lg border border-[#262A35] bg-[#15181F] p-1"
            >
              {visit.options.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={cover === option.key}
                  onClick={() => setCover(option.key)}
                  className={cn(
                    "min-h-10 cursor-pointer rounded-md px-3.5 text-sm font-semibold transition-colors",
                    cover === option.key
                      ? "bg-white text-[#0B0D12]"
                      : "text-[#A3A9B8] hover:text-white"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <ul
            className="mt-3 divide-y divide-[#262A35] border-y border-[#262A35]"
            aria-live="polite"
          >
            {active.rows.map((row) => (
              <li key={row.item} className="flex items-center justify-between gap-4 py-2.5">
                <span className="text-base font-medium text-white lg:text-lg">{row.item}</span>
                <span
                  key={String(row.covered)}
                  className={cn(
                    "stamp-in inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
                    row.covered ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEF3C7] text-[#92400E]"
                  )}
                >
                  {row.covered ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <IndianRupee className="h-4 w-4" aria-hidden="true" />
                  )}
                  {row.covered ? visit.coveredLabel : visit.chargeableLabel}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A9B8]">{visit.footnote}</p>
        </div>
      </div>
    </Scene>
  );
}
