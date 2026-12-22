import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { buttonClasses } from "@/components/ui/Button";
import { Scene, SceneHeading } from "./Scene";

export function DemoChapter() {
  const { demo } = homeContent;
  return (
    <Scene
      id={demo.id}
      tone="night"
      innerClassName="grid items-center gap-6 lg:grid-cols-12 lg:gap-14"
    >
      <div className="lg:col-span-5">
        <SceneHeading night title={demo.title} lead={demo.lead} />
        <p className="mt-3 text-base font-semibold text-white lg:mt-4 lg:text-lg">{demo.hint}</p>
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:mt-8 lg:flex-col lg:items-start">
          <Link href={demo.primaryCta.href} className={buttonClasses("accent", "xl", "px-6")}>
            {demo.primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={demo.secondaryCta.href}
            className={buttonClasses("on-night-outline", "xl", "px-6")}
          >
            {demo.secondaryCta.label}
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-2.5 lg:col-span-7 lg:gap-4">
        {demo.people.map((person, i) => (
          <li
            key={person.name}
            className="pop"
            style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
          >
            <Link
              href={`/demo/#${person.tab}`}
              className="group flex h-full items-center gap-2.5 rounded-xl border border-[#262A35] bg-[#15181F] p-2.5 transition-colors hover:border-[#5B6070] hover:bg-[#1E222C] lg:gap-4 lg:p-5"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F3F5] font-heading text-base font-bold text-[#0B0D12] transition-colors group-hover:bg-[#FF2D3D] lg:h-14 lg:w-14 lg:text-xl"
                aria-hidden="true"
              >
                {person.name[0]}
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-sm font-semibold leading-snug text-white lg:text-lg">
                  {person.name}
                </span>
                <span className="block text-xs leading-snug text-[#A3A9B8] lg:text-base">
                  {person.role}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Scene>
  );
}
