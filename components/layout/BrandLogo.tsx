import React from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface AtlasLogoProps {
  tone?: "light" | "dark";
  markSize?: number;
  variant?: "default" | "endorsed" | "tagline" | "mark-only";
  hideSubtitleOnMobile?: boolean;
  className?: string;
}

/**
 * Atlas product lockup — strictly follows docs/design-system/README.md:
 *   - Mark: atlas_mark.png (light) / atlas_mark_white.png (dark)
 *   - Wordmark: "ATLAS" in Sora Bold capitals, tracking 0.01em, size 0.46 × S, gap 0.22 × S
 *   - Subtitle (optional): "A Tenzor Edge product" (endorsed) or "Integrated infrastructure & service desk" (tagline)
 *   - Product name in body copy stays "Atlas-V".
 */
export function AtlasLogo({
  tone = "light",
  markSize = 34,
  variant = "default",
  hideSubtitleOnMobile = false,
  className,
}: AtlasLogoProps) {
  const isDark = tone === "dark";
  const wordmarkSize = Math.round(markSize * 0.46 * 10) / 10;
  const gap = Math.round(markSize * 0.22 * 10) / 10;
  const subtitleSize = Math.max(9, Math.round(wordmarkSize * 0.26 * 10) / 10);

  const subtitle =
    variant === "endorsed"
      ? "A Tenzor Edge product"
      : variant === "tagline"
        ? "Integrated infrastructure & service desk"
        : null;

  return (
    <span
      className={cn("inline-flex items-center shrink-0", className)}
      style={{ gap: `${gap}px` }}
    >
      <Image
        src={isDark ? "/brand/atlas_mark_white.png" : "/brand/atlas_mark.png"}
        alt={variant === "mark-only" ? "Atlas-V" : ""}
        width={markSize}
        height={markSize}
        priority={!isDark}
        className="block shrink-0"
        style={{ width: markSize, height: markSize }}
      />
      {variant !== "mark-only" ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading font-bold uppercase tracking-[0.01em] leading-none",
              isDark ? "text-white" : "text-foreground"
            )}
            style={{ fontSize: `${wordmarkSize}px` }}
          >
            ATLAS
          </span>
          {subtitle ? (
            <span
              className={cn(
                "mt-1 font-heading font-medium uppercase tracking-[0.12em] leading-none whitespace-nowrap",
                isDark ? "text-[#A3A9B8]" : "text-muted-foreground",
                hideSubtitleOnMobile && "hidden lg:block"
              )}
              style={{ fontSize: `${subtitleSize}px` }}
            >
              {subtitle}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}

interface TenzorEdgeLogoProps {
  tone?: "light" | "dark";
  iconSize?: number;
  className?: string;
}

/**
 * Tenzor Edge maker's mark — strictly follows docs/design-system/README.md:
 *   - Icon: tenzor-icon-light.svg / tenzor-icon-dark.svg
 *   - Wordmark: "Tenzor Edge" in Sora Bold, tracking -0.03em, size 0.62 × S, gap 0.3 × S
 *   - "Edge" is always Edge Red #FF2D3D
 */
export function TenzorEdgeLogo({
  tone = "light",
  iconSize = 24,
  className,
}: TenzorEdgeLogoProps) {
  const isDark = tone === "dark";
  const wordmarkSize = Math.round(iconSize * 0.62 * 10) / 10;
  const gap = Math.round(iconSize * 0.3 * 10) / 10;

  return (
    <span
      className={cn("inline-flex items-center shrink-0", className)}
      style={{ gap: `${gap}px` }}
    >
      <Image
        src={isDark ? "/brand/tenzor-icon-dark.svg" : "/brand/tenzor-icon-light.svg"}
        alt=""
        width={iconSize}
        height={iconSize}
        className="block shrink-0"
        style={{ width: iconSize, height: iconSize }}
      />
      <span
        className="font-heading font-bold tracking-[-0.03em] leading-none whitespace-nowrap"
        style={{ fontSize: `${wordmarkSize}px` }}
      >
        <span className={isDark ? "text-white" : "text-foreground"}>Tenzor </span>
        <span className="text-[#FF2D3D]">Edge</span>
      </span>
    </span>
  );
}
