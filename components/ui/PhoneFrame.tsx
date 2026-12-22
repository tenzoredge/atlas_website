import React from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface PhoneFrameProps {
  src: string;
  alt: string;
  badge?: string;
  caption?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Mobile device frame — 24px rounded corners per docs/design-system/README.md section 6.
 */
export function PhoneFrame({
  src,
  alt,
  badge,
  caption,
  compact = false,
  className,
}: PhoneFrameProps) {
  return (
    <figure className={cn("flex flex-col items-center", className)}>
      {badge ? (
        <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold tracking-[0.04em] text-foreground shadow-card">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {badge}
        </span>
      ) : null}
      <div
        className={cn(
          "w-full rounded-[26px] border-[6px] border-[#0B0D12] bg-[#0B0D12] p-1.5 shadow-frame",
          compact ? "max-w-[min(16rem,29svh)]" : "max-w-[16.5rem]"
        )}
      >
        <div
          className="mx-auto mb-1.5 h-1.5 w-12 rounded-full bg-[#262A35]"
          aria-hidden="true"
        />
        <div className="overflow-hidden rounded-[18px] bg-white">
          <Image
            src={src}
            alt={alt}
            width={474}
            height={1024}
            className="block h-auto w-full object-cover object-top"
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-2.5 max-w-[260px] text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
