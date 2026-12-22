"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface ChapterRailProps {
  chapters: readonly { id: string; label: string; night?: boolean }[];
}

/** Wide screens only: where you are in the story, and a way to jump. */
export function ChapterRail({ chapters }: ChapterRailProps) {
  const [current, setCurrent] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const { id } of chapters) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [chapters]);

  const night = chapters.find((c) => c.id === current)?.night;

  return (
    <nav
      aria-label="Story chapters"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <ul>
        {chapters.map((chapter) => {
          const active = chapter.id === current;
          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                aria-current={active ? "true" : undefined}
                className="group flex h-6 items-center justify-end gap-2.5"
              >
                <span
                  className={cn(
                    "pointer-events-none rounded px-2 py-0.5 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
                    night ? "bg-white text-[#0B0D12]" : "bg-primary text-white"
                  )}
                >
                  {chapter.label}
                </span>
                <span
                  className={cn(
                    "block h-0.5 rounded-full transition-all duration-200",
                    active
                      ? "w-7 bg-accent"
                      : cn("w-3.5 group-hover:w-5", night ? "bg-[#6B7080]" : "bg-[#A3A9B8]")
                  )}
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
