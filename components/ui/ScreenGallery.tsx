"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { AudienceScreenshot } from "@/content/audiences";
import { cn } from "@/lib/cn";

interface ScreenGalleryProps {
  heading: React.ReactNode;
  shots: readonly AudienceScreenshot[];
}

/** A list of real screens beside one large, readable view of the chosen one. */
export function ScreenGallery({ heading, shots }: ScreenGalleryProps) {
  const [index, setIndex] = useState(0);
  const shot = shots[index] ?? shots[0];
  if (!shot) return null;
  const isPhone = shot.frame === "phone";

  return (
    <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-4">
        {heading}
        <div
          role="group"
          aria-label="Choose a screen"
          className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:mt-7 lg:block lg:border-t lg:border-border lg:px-0"
        >
          {shots.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "relative min-h-11 shrink-0 cursor-pointer rounded-md border px-3.5 text-left text-sm font-semibold transition-colors lg:block lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:border-border lg:px-0 lg:py-3 lg:text-base",
                i === index
                  ? "border-primary bg-primary text-white lg:bg-transparent lg:text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "absolute -left-4 bottom-2.5 top-2.5 hidden w-1 rounded-full bg-accent transition-transform duration-200 lg:block",
                  i === index ? "scale-y-100" : "scale-y-0"
                )}
                aria-hidden="true"
              />
              {item.caption}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-8">
        <div
          key={shot.src}
          className={cn(
            "animate-panel-in mx-auto flex aspect-square max-h-[74svh] items-center justify-center sm:aspect-[1024/640]",
            isPhone && "rounded-xl bg-muted"
          )}
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            width={isPhone ? 474 : 1024}
            height={isPhone ? 1024 : 640}
            className={cn(
              "block border border-border shadow-frame",
              isPhone
                ? "h-[94%] w-auto rounded-2xl"
                : "h-auto max-h-full w-auto max-w-full rounded-xl"
            )}
          />
        </div>
      </div>
    </div>
  );
}
