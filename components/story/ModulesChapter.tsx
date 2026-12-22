"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { Scene, SceneHeading } from "./Scene";

export function ModulesChapter() {
  const { modules } = homeContent;
  const [active, setActive] = useState(0);

  return (
    <Scene
      id={modules.id}
      tone="canvas"
      innerClassName="grid items-center gap-5 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-5">
        <SceneHeading title={modules.title} lead={modules.lead} />
        <ul className="mt-4 border-t border-border">
          {modules.items.map((item, i) => (
            <li key={item.title} className="border-b border-border">
              <Link
                href={item.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative flex items-center gap-4 py-2"
              >
                <span
                  className={cn(
                    "absolute -left-4 bottom-2 top-2 hidden w-1 rounded-full bg-accent transition-transform duration-200 lg:block",
                    active === i ? "scale-y-100" : "scale-y-0"
                  )}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-base font-semibold text-foreground lg:text-lg">
                    {item.title}
                  </span>
                  <span className="block text-sm leading-snug text-muted-foreground">
                    {item.line}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Link href={modules.allHref} className={buttonClasses("outline", "default", "mt-4")}>
          {modules.allLabel}
        </Link>
      </div>

      <div className="relative hidden aspect-[1024/640] overflow-hidden rounded-xl border border-border bg-card shadow-frame lg:col-span-7 lg:block">
        {modules.items.map((item, i) => (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            aria-hidden={active !== i}
            width={1024}
            height={640}
            className={cn(
              "absolute inset-0 h-full w-full transition-[opacity,transform] duration-300 ease-out",
              active === i ? "opacity-100" : "translate-y-2 opacity-0"
            )}
          />
        ))}
      </div>
    </Scene>
  );
}
