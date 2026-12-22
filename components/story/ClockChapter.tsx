"use client";

import React, { useState } from "react";
import { Flag, Moon, Pause } from "lucide-react";
import { homeContent } from "@/content/home";
import { CLOSE, DAYS, OPEN, formatMinute, runSlaClock } from "@/lib/sla";
import { cn } from "@/lib/cn";
import { Scene, SceneHeading } from "./Scene";

const TARGET = 8 * 60;
const pct = (minute: number) => ((minute - OPEN) / (CLOSE - OPEN)) * 100;

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className="relative flex min-h-10 cursor-pointer items-center gap-3 text-sm font-medium text-foreground lg:text-base">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 shrink-0 rounded-full bg-subtle-foreground transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-primary peer-checked:after:translate-x-5 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
      />
      {label}
    </label>
  );
}

export function ClockChapter() {
  const { clock } = homeContent;
  const [reportedAt, setReportedAt] = useState(10 * 60 + 40);
  const [holiday, setHoliday] = useState(false);
  const [waiting, setWaiting] = useState(false);

  const { segments, due } = runSlaClock({
    reportedAt,
    targetMinutes: TARGET,
    waitMinutes: waiting ? 120 : 0,
    holidays: holiday ? [1] : [],
  });
  const plain = reportedAt + TARGET;

  return (
    <Scene id={clock.id} tone="white">
      <div className="grid gap-3.5 lg:grid-cols-12 lg:items-end lg:gap-12">
        <SceneHeading
          stamp={clock.stamp}
          title={clock.title}
          lead={clock.lead}
          className="lg:col-span-7"
        />
        <div className="space-y-1.5 lg:col-span-5">
          <label className="block text-sm font-medium text-foreground lg:text-base">
            {clock.reportedLabel}{" "}
            <span className="font-semibold tabular-nums">{formatMinute(reportedAt)}</span>
            <input
              type="range"
              min={OPEN}
              max={CLOSE - 30}
              step={10}
              value={reportedAt}
              aria-valuetext={formatMinute(reportedAt)}
              onChange={(e) => setReportedAt(Number(e.target.value))}
              className="mt-1 block h-8 w-full cursor-pointer accent-[#C40F2E]"
            />
          </label>
          <Toggle label={clock.holidayLabel} checked={holiday} onChange={setHoliday} />
          <Toggle label={clock.waitingLabel} checked={waiting} onChange={setWaiting} />
        </div>
      </div>

      {/* Four working days, side by side. The nights are the gaps. */}
      <div className="rise mt-10 flex lg:mt-18" aria-hidden="true">
        {DAYS.map((day, dayIndex) => {
          const closed = holiday && dayIndex === 1;
          const flagLeft = pct(due.minute) > 60 || dayIndex === 3;
          return (
            <React.Fragment key={day}>
              {dayIndex > 0 ? (
                <div className="flex h-14 w-5 shrink-0 items-center justify-center text-[#A3A9B8] lg:h-20 lg:w-12">
                  <Moon className="h-3.5 w-3.5 lg:h-5 lg:w-5" strokeWidth={1.75} />
                </div>
              ) : null}
              <div className="min-w-0 flex-1">
                <div
                  className={cn(
                    "relative h-14 rounded-md lg:h-20",
                    closed ? "hatch" : "bg-[#E4E6EB]"
                  )}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-md">
                    {segments
                      .filter((s) => s.day === dayIndex)
                      .map((s, i) => (
                        <div
                          key={`${s.kind}-${i}`}
                          className={cn(
                            "absolute inset-y-0 flex items-center justify-center transition-[left,width] duration-300 ease-out",
                            s.kind === "run" ? "bg-primary" : "bg-[#FEF3C7] text-[#92400E]"
                          )}
                          style={{
                            left: `${pct(s.from)}%`,
                            width: `${pct(s.to) - pct(s.from)}%`,
                          }}
                        >
                          {s.kind === "wait" ? <Pause className="h-4 w-4" /> : null}
                        </div>
                      ))}
                  </div>
                  {closed ? (
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-muted-foreground lg:text-base">
                      Holiday
                    </span>
                  ) : null}
                  {due.day === dayIndex ? (
                    <div
                      className="absolute -top-7 bottom-0 w-0.5 bg-accent-strong transition-[left] duration-300 lg:-top-9"
                      style={{ left: `${pct(due.minute)}%` }}
                    >
                      <span
                        className={cn(
                          "absolute top-0 flex items-center gap-1.5 whitespace-nowrap bg-accent-strong px-2 py-1 text-xs font-semibold text-white lg:text-sm",
                          flagLeft ? "right-0 rounded-l-md" : "left-0 rounded-r-md"
                        )}
                      >
                        <Flag className="h-3.5 w-3.5" />
                        Due
                      </span>
                    </div>
                  ) : null}
                </div>
                <p className="mt-2 text-xs font-semibold text-foreground lg:text-base">
                  <span className="lg:hidden">{day.slice(0, 3)}</span>
                  <span className="hidden lg:inline">{day}</span>
                </p>
                <p className="hidden text-sm text-muted-foreground lg:block">9 am to 6 pm</p>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 lg:pt-5 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
        <dl className="grid grid-cols-2 gap-6 lg:flex lg:gap-14" aria-live="polite">
          <div>
            <dt className="text-sm text-muted-foreground">{clock.stopwatchLabel}</dt>
            <dd className="mt-1 font-heading text-lg font-semibold tabular-nums text-muted-foreground lg:text-2xl">
              {DAYS[Math.floor(plain / 1440)]?.slice(0, 3)}, {formatMinute(plain)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">{clock.atlasLabel}</dt>
            <dd className="mt-1 font-heading text-lg font-bold tabular-nums text-foreground lg:text-2xl">
              {DAYS[due.day]?.slice(0, 3)}, {formatMinute(due.minute)}
            </dd>
          </div>
        </dl>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{clock.footnote}</p>
      </div>
    </Scene>
  );
}
