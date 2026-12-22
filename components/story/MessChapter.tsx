"use client";

import React, { useEffect, useState } from "react";
import {
  BatteryCharging,
  BookOpen,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { Scene, SceneHeading } from "./Scene";

const ICONS: Record<string, LucideIcon> = {
  sheet: FileSpreadsheet,
  phone: Phone,
  chat: MessageCircle,
  diary: BookOpen,
  mail: Mail,
};

/* Where each note lies on the messy desk: x (% of own width), y (rem), rotation. */
const SCATTER = [
  { x: -5, y: -3.4, r: -5 },
  { x: 6, y: -2, r: 4 },
  { x: -7, y: -0.4, r: -3 },
  { x: 5, y: 0.6, r: 5 },
  { x: -3, y: 1.6, r: -4 },
];

export function MessChapter() {
  const { mess } = homeContent;
  const [stageRef, inView] = useInView<HTMLDivElement>();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [autoTidy, setAutoTidy] = useState(false);
  const tidy = choice ?? autoTidy;

  /* Let the reader take in the mess, then clear the desk for them. */
  useEffect(() => {
    if (!inView) return;
    const timer = window.setTimeout(() => setAutoTidy(true), 3200);
    return () => window.clearTimeout(timer);
  }, [inView]);

  return (
    <Scene
      id={mess.id}
      tone="white"
      innerClassName="grid items-center gap-5 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-5">
        <SceneHeading stamp={mess.stamp} title={mess.title} lead={mess.lead} />
        <div
          role="group"
          aria-label="Compare"
          className="mt-4 inline-flex rounded-lg border border-border bg-muted p-1 lg:mt-8"
        >
          {[mess.messyLabel, mess.tidyLabel].map((label, i) => {
            const active = tidy === (i === 1);
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => setChoice(i === 1)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-md px-3.5 text-sm font-semibold transition-colors sm:px-4",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={stageRef} className="lg:col-span-7">
        <div className="relative mx-auto max-w-[36rem] px-3 sm:px-8">
          {/* The record the notes settle into */}
          <div
            className={cn(
              "absolute inset-0 rounded-2xl border bg-card transition-all duration-700 sm:inset-x-5",
              tidy ? "border-border opacity-100 shadow-frame" : "border-transparent opacity-0"
            )}
            aria-hidden="true"
          />
          <div
            className={cn(
              "relative flex items-center gap-3 px-2 pb-3 pt-4 transition-opacity duration-500 sm:px-4 sm:pt-5",
              tidy ? "opacity-100 delay-300" : "opacity-0"
            )}
            aria-hidden={!tidy}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-subtle text-accent">
              <BatteryCharging className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="font-heading text-lg font-semibold text-foreground">
              {mess.recordTitle}
            </p>
            <p className="ml-auto font-mono text-sm text-muted-foreground">{mess.recordTag}</p>
          </div>

          <ul className="relative pb-3">
            {mess.notes.map((note, i) => {
              const Icon = ICONS[note.icon] ?? Mail;
              const spot = SCATTER[i]!;
              return (
                <li
                  key={note.field}
                  className="relative h-[3.2rem] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[4.4rem]"
                  style={{
                    transitionDelay: `${i * 70}ms`,
                    transform: tidy
                      ? "none"
                      : `translate(${spot.x}%, ${spot.y}rem) rotate(${spot.r}deg)`,
                    zIndex: i,
                  }}
                >
                  {/* The scrap of information */}
                  <div
                    aria-hidden={tidy}
                    className={cn(
                      "absolute inset-y-1 left-[6%] right-[6%] flex items-center gap-3 rounded-lg border border-input bg-card px-4 shadow-md transition-opacity duration-500",
                      tidy ? "opacity-0" : "opacity-100"
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-xs text-muted-foreground lg:text-sm">{note.source}</p>
                      <p className="truncate text-sm font-semibold text-foreground lg:text-base">
                        {note.text}
                      </p>
                    </div>
                  </div>
                  {/* The same fact, where it belongs */}
                  <div
                    aria-hidden={!tidy}
                    className={cn(
                      "absolute inset-0 flex items-center justify-between gap-4 border-t border-border px-2 transition-opacity duration-500 sm:px-4",
                      tidy ? "opacity-100 delay-300" : "opacity-0"
                    )}
                  >
                    <span className="text-sm text-muted-foreground lg:text-base">{note.field}</span>
                    <span className="text-right text-sm font-semibold text-foreground lg:text-base">
                      {note.value}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Scene>
  );
}
