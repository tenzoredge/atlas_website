import React from "react";
import Image from "next/image";
import { homeContent } from "@/content/home";
import { Scene, SceneHeading } from "./Scene";

const timing = (d: number, t = 700) =>
  ({ "--d": `${d}ms`, "--t": `${t}ms` }) as React.CSSProperties;

export function VisibilityChapter() {
  const { visibility } = homeContent;
  const { screen, marks, life } = visibility;

  return (
    <Scene id={visibility.id} tone="white">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SceneHeading title={visibility.title} lead={visibility.lead} />
          <p className="mt-6 hidden text-sm leading-relaxed text-muted-foreground lg:block">
            {screen.label}
          </p>
        </div>

        <figure className="rise lg:col-span-8">
          <div className="relative mx-auto w-full max-w-[min(100%,84svh)]">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={1024}
              height={640}
              className="block h-auto w-full rounded-lg border border-border shadow-frame"
            />
            {/* Red pen, the way you'd mark it up for a colleague */}
            {marks.map((mark, i) => (
              <div
                key={mark.label}
                className="absolute"
                style={{
                  top: `${mark.top}%`,
                  left: `${mark.left}%`,
                  width: `${mark.width}%`,
                  height: `${mark.height}%`,
                }}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 200 60"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible"
                >
                  <path
                    d="M28 12 C 78 -4, 172 -2, 194 24 C 206 46, 128 62, 66 58 C 16 55, -8 38, 6 22 C 16 8, 62 2, 112 4"
                    pathLength={1}
                    className="draw"
                    style={timing(700 + i * 700)}
                    fill="none"
                    stroke="#FF1F3D"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <span
                  className="pop absolute left-[106%] top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-accent-strong px-2 py-0.5 text-xs font-semibold text-white lg:px-2.5 lg:py-1 lg:text-sm"
                  style={timing(1200 + i * 700)}
                >
                  {mark.label}
                </span>
              </div>
            ))}
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted-foreground lg:hidden">
            {screen.label}
          </figcaption>
        </figure>
      </div>

      {/* One asset, one line, start to finish */}
      <ol
        className="relative mt-7 grid grid-cols-4 gap-y-4 lg:mt-12 lg:grid-cols-8"
        aria-label="What the asset page remembers, in order"
      >
        <svg
          className="absolute left-0 top-[0.4rem] hidden h-0.5 w-full lg:block"
          preserveAspectRatio="none"
          viewBox="0 0 100 2"
          aria-hidden="true"
        >
          <path
            d="M0 1 H88"
            pathLength={1}
            className="draw"
            style={timing(400, 2400)}
            stroke="#0B0D12"
            strokeWidth="2"
          />
        </svg>
        {life.map((step, i) => (
          <li key={step} className="pop relative" style={timing(400 + i * 320)}>
            <span className="block h-3.5 w-3.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="mt-1.5 block text-xs font-semibold text-foreground min-[380px]:text-sm lg:text-base">
              {step}
            </span>
          </li>
        ))}
      </ol>
    </Scene>
  );
}
