import React from "react";
import { cn } from "@/lib/cn";

interface DarkPageHeroProps {
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
}

/** Short Night opening for inner pages, so the useful part starts on the first screen. */
export function DarkPageHero({ title, lead, children, className }: DarkPageHeroProps) {
  return (
    <section className={cn("bg-[#0B0D12] text-white", className)}>
      <div className="mx-auto max-w-site px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <h1 className="max-w-3xl text-balance font-heading text-h1 font-bold tracking-[-0.03em] text-white">
          {title}
        </h1>
        {lead ? <p className="mt-4 max-w-2xl text-lead text-[#A3A9B8]">{lead}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}
