import React from "react";
import { Check } from "lucide-react";
import type { AudienceProfile } from "@/content/audiences";
import { cn } from "@/lib/cn";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { KeepName } from "@/components/ui/KeepName";
import { Scene, SceneHeading } from "@/components/story/Scene";

type Page = AudienceProfile["page"];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Today's cost on top, what Atlas-V changes underneath, joined by a drawn arrow. */
export function ValueLeaks({ value }: { value: Page["value"] }) {
  return (
    <Scene tone="canvas">
      <div className="rise grid gap-3 lg:grid-cols-2 lg:items-end lg:gap-14">
        <h2 className="text-balance font-heading text-h1 font-bold tracking-[-0.03em] text-foreground">
          {value.title}
        </h2>
        <p className="text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
          <KeepName>{value.lead}</KeepName>
        </p>
      </div>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-4">
        {value.leaks.map((leak, i) => (
          <li
            key={leak.before}
            className="pop flex flex-col rounded-xl border border-border bg-white p-4 lg:px-5"
            style={delay(150 + i * 110)}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              Today
            </p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground lg:text-[0.95rem]">
              {leak.before}
            </p>
            <svg viewBox="0 0 12 22" className="my-1.5 h-5 w-3" aria-hidden="true">
              <path
                d="M6 1 V19 M2 15 L6 20 L10 15"
                pathLength={1}
                fill="none"
                stroke="#FF1F3D"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="draw"
                style={{ "--d": `${450 + i * 110}ms`, "--t": "500ms" } as React.CSSProperties}
              />
            </svg>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-strong">
              With <span className="whitespace-nowrap">Atlas-V</span>
            </p>
            <p className="mt-1 text-sm font-medium leading-snug text-foreground lg:text-[0.95rem]">
              {leak.after}
            </p>
            <p className="mt-auto pt-2 font-mono text-xs text-muted-foreground">{leak.by}</p>
          </li>
        ))}
      </ol>
    </Scene>
  );
}

/** The life of one record, drawn as a line the steps sit on. */
export function WorkFlow({ flow }: { flow: Page["flow"] }) {
  const n = flow.steps.length;
  return (
    <Scene tone="night">
      <SceneHeading night title={flow.title} lead={flow.lead} />
      <ol className="relative mt-8 grid gap-5 lg:mt-14 lg:grid-cols-6 lg:gap-4">
        {/* Line through the step markers: across on desktop, down on phones. */}
        <svg
          className="pointer-events-none absolute left-[1.375rem] top-2 hidden h-[calc(100%-1rem)] w-0.5 -translate-x-1/2 max-lg:block"
          preserveAspectRatio="none"
          viewBox="0 0 2 100"
          aria-hidden="true"
        >
          <line x1="1" y1="0" x2="1" y2="100" pathLength={1} stroke="#3A3F4C" strokeWidth="2" className="draw" style={{ "--t": "1400ms" } as React.CSSProperties} />
        </svg>
        <div
          className="pointer-events-none absolute top-[1.375rem] hidden h-0.5 -translate-y-1/2 lg:block"
          style={{ left: `${50 / n}%`, right: `${50 / n}%` }}
          aria-hidden="true"
        >
          <svg className="block h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" pathLength={1} stroke="#3A3F4C" strokeWidth="2" className="draw" style={{ "--t": "1400ms" } as React.CSSProperties} />
          </svg>
        </div>
        {flow.steps.map((step, i) => (
          <li
            key={step.label}
            className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center"
          >
            <span
              className={cn(
                "pop relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 bg-[#0B0D12]",
                i === n - 1 ? "border-[#FF2D3D] text-[#FF2D3D]" : "border-[#5B6070] text-white"
              )}
              style={delay(200 + (i * 1200) / n)}
            >
              <FeatureIcon name={step.icon} className="h-5 w-5" />
            </span>
            <div className="rise lg:mt-4" style={delay(300 + (i * 1200) / n)}>
              <p className="font-mono text-xs text-[#A3A9B8]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-heading text-lg font-semibold text-white lg:text-xl">{step.label}</h3>
              <p className="mt-1 text-sm leading-snug text-[#A3A9B8] lg:mx-auto lg:max-w-[14rem] lg:text-base">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Scene>
  );
}

/** What each person gets, side by side. */
export function RoleGains({ roles }: { roles: Page["roles"] }) {
  return (
    <Scene tone="canvas">
      <SceneHeading title={roles.title} lead={roles.lead} />
      <ul
        className={cn(
          "mt-7 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-5",
          roles.items.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        )}
      >
        {roles.items.map((item, i) => (
          <li
            key={item.role}
            className="pop rounded-xl border border-border bg-white p-5 lg:p-6"
            style={delay(150 + i * 120)}
          >
            <h3 className="font-heading text-lg font-semibold text-foreground lg:text-xl">
              {item.role}
            </h3>
            {item.productRole ? (
              <p className="mt-1 text-xs text-muted-foreground">
                In <span className="whitespace-nowrap">Atlas-V</span>:{" "}
                <span className="font-mono">{item.productRole}</span>
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">From reports and exports</p>
            )}
            <ul className="mt-4 space-y-2.5">
              {item.gains.map((gain) => (
                <li key={gain} className="flex gap-2.5 text-sm leading-snug text-foreground lg:text-[0.95rem]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} aria-hidden="true" />
                  {gain}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Scene>
  );
}

export function AudienceFaq({ title, items }: { title: string; items: Page["faqs"] }) {
  return (
    <Scene tone="canvas" innerClassName="grid gap-6 lg:grid-cols-12 lg:gap-12">
      <SceneHeading className="lg:col-span-4" title={title} />
      <FaqAccordion items={items} className="rise lg:col-span-8" />
    </Scene>
  );
}
