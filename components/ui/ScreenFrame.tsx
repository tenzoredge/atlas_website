import React from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface ScreenFrameProps {
  src: string;
  alt: string;
  caption?: string;
  urlLabel?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  className?: string;
}

export function ScreenFrame({
  src,
  alt,
  caption,
  urlLabel,
  priority = false,
  width = 1024,
  height = 640,
  className,
}: ScreenFrameProps) {
  return (
    <figure className={cn("w-full", className)}>
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-frame">
        <div
          className="flex h-9 items-center gap-2 border-b border-border bg-muted/70 px-3.5"
          aria-hidden="true"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-input" />
            <span className="h-2 w-2 rounded-full bg-input" />
            <span className="h-2 w-2 rounded-full bg-input" />
          </div>
          {urlLabel ? (
            <div className="ml-2 truncate rounded bg-card/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-subtle-foreground border border-border/70">
              {urlLabel}
            </div>
          ) : null}
        </div>
        <div className="relative aspect-[16/10] w-full bg-muted">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-center text-sm text-subtle-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
