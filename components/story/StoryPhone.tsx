import React from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface StoryPhoneProps {
  src: string;
  alt: string;
  caption: string;
  night?: boolean;
  className?: string;
}

/** Real phone screenshot, cropped to the part that matters so it fits one screen. */
export function StoryPhone({ src, alt, caption, night, className }: StoryPhoneProps) {
  return (
    <figure className={cn("mx-auto", className)}>
      <div
        className={cn(
          "overflow-hidden rounded-[1.6rem] border-[6px] shadow-frame",
          night ? "border-[#262A35] bg-[#262A35]" : "border-[#0B0D12] bg-[#0B0D12]"
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={474}
          height={1024}
          className="block aspect-[474/850] h-auto w-full rounded-[1.1rem] object-cover object-top"
        />
      </div>
      <figcaption
        className={cn(
          "mt-3 text-center text-sm",
          night ? "text-[#A3A9B8]" : "text-muted-foreground"
        )}
      >
        {caption}
      </figcaption>
    </figure>
  );
}
