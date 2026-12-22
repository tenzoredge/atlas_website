import React from "react";
import { Building2, Layers, Wrench } from "lucide-react";
import type { AudienceTag } from "@/content/features";
import { cn } from "@/lib/cn";

interface AudienceBadgeProps {
  audience: AudienceTag;
  className?: string;
}

export function AudienceBadge({ audience, className }: AudienceBadgeProps) {
  if (audience === "service") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-[#1E40AF]/20 bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#1E40AF]",
          className
        )}
      >
        <Wrench className="h-3 w-3" aria-hidden="true" />
        Service companies
      </span>
    );
  }

  if (audience === "internal") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-[#166534]/20 bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#166534]",
          className
        )}
      >
        <Building2 className="h-3 w-3" aria-hidden="true" />
        Internal IT
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-muted-foreground",
        className
      )}
    >
      <Layers className="h-3 w-3" aria-hidden="true" />
      Both
    </span>
  );
}
