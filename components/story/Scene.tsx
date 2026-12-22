"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { KeepName } from "@/components/ui/KeepName";

interface SceneProps {
  children: React.ReactNode;
  id?: string;
  tone?: "white" | "canvas" | "night";
  className?: string;
  innerClassName?: string;
}

const TONES = {
  white: "bg-white",
  canvas: "bg-background",
  night: "bg-[#0B0D12] text-white",
};

/**
 * One screen of the site. Fills the viewport below the header and plays its
 * drawings (.draw, .pop, .rise in globals.css) once, when it scrolls into view.
 * Without JavaScript everything is simply visible.
 */
export function Scene({
  children,
  id,
  tone = "white",
  className,
  innerClassName,
}: SceneProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) {
      el.dataset.scene = "in";
      return;
    }
    el.dataset.scene = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.scene = "in";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -28% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={cn("scene", TONES[tone], className)}>
      <div
        className={cn(
          "relative mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

interface SceneHeadingProps {
  title: string;
  lead?: string;
  /** When in the story this happens, e.g. "Monday, 10:40 am". */
  stamp?: string;
  night?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

export function SceneHeading({
  title,
  lead,
  stamp,
  night,
  as: Tag = "h2",
  className,
}: SceneHeadingProps) {
  return (
    <div className={cn("rise", className)}>
      {stamp ? (
        <p
          className={cn(
            "mb-2 font-heading text-base font-semibold",
            night ? "text-[#FF2D3D]" : "text-accent-strong"
          )}
        >
          {stamp}
        </p>
      ) : null}
      <Tag
        className={cn(
          "whitespace-pre-line text-balance font-heading text-h1 font-bold tracking-[-0.03em]",
          night ? "text-white" : "text-foreground"
        )}
      >
        <KeepName>{title}</KeepName>
      </Tag>
      {lead ? (
        <p
          className={cn(
            "mt-3 max-w-[34rem] text-pretty text-base leading-relaxed lg:mt-4 lg:text-lg",
            night ? "text-[#A3A9B8]" : "text-muted-foreground"
          )}
        >
          <KeepName>{lead}</KeepName>
        </p>
      ) : null}
    </div>
  );
}
