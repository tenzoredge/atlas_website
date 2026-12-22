import React from "react";
import { homeContent } from "@/content/home";
import { Scene, SceneHeading } from "./Scene";
import { StoryPhone } from "./StoryPhone";

const ROW = 74;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Four people report the same UPS; one ticket comes out. */
function FourToOne() {
  const { scan } = homeContent;
  const middle = (ROW * 4 - 14) / 2;

  return (
    <svg
      viewBox={`0 0 440 ${ROW * 4 - 12}`}
      className="h-auto w-full max-w-[33rem]"
      role="img"
      aria-label={`${scan.reporters.length} people report the same UPS. Result: ${scan.resultCount} ${scan.resultLabel}.`}
    >
      {scan.reporters.map((person, i) => {
        const y = i * ROW;
        const from = y + 29;
        const path = `M178 ${from} C 240 ${from}, 236 ${middle}, 304 ${middle}`;
        const first = i === 0;
        return (
          <g key={person.who}>
            <path
              d={path}
              pathLength={1}
              className="draw"
              style={delay(300 + i * 260)}
              fill="none"
              stroke={first ? "#FF1F3D" : "#A3A9B8"}
              strokeWidth={first ? 3 : 2}
            />
            <path
              d={path}
              pathLength={100}
              className="travel"
              style={delay(1600 + i * 500)}
              fill="none"
              stroke={first ? "#FF1F3D" : "#5B6070"}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <g className="pop" style={delay(i * 260)}>
              <rect
                x="1"
                y={y + 1}
                width="176"
                height="57"
                rx="11"
                fill={first ? "#0B0D12" : "#FFFFFF"}
                stroke={first ? "#0B0D12" : "#D5D8DE"}
              />
              <text x="15" y={y + 23} fontSize="13" fill={first ? "#A3A9B8" : "#5B6070"}>
                {person.who}
              </text>
              <text x="15" y={y + 44} fontSize="16" fontWeight="600" fill={first ? "#FFFFFF" : "#0B0D12"}>
                {person.says}
              </text>
            </g>
          </g>
        );
      })}
      <g className="pop" style={delay(1300)}>
        {/* A ticket stub, notches and all */}
        <path
          d={`M314 ${middle - 62} H430 a9 9 0 0 1 9 9 V${middle - 11} a11 11 0 0 0 0 22 V${middle + 53} a9 9 0 0 1 -9 9 H314 a9 9 0 0 1 -9 -9 V${middle + 11} a11 11 0 0 0 0 -22 V${middle - 53} a9 9 0 0 1 9 -9 Z`}
          fill="#FFF0F2"
          stroke="#C40F2E"
          strokeWidth="1.5"
        />
        <text
          x="372"
          y={middle + 13}
          textAnchor="middle"
          fontSize="58"
          fontWeight="700"
          fill="#0B0D12"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {scan.resultCount}
        </text>
        <text x="372" y={middle + 40} textAnchor="middle" fontSize="14" fontWeight="600" fill="#0B0D12">
          {scan.resultLabel}
        </text>
      </g>
    </svg>
  );
}

export function ScanChapter() {
  const { scan } = homeContent;
  return (
    <Scene
      id={scan.id}
      tone="canvas"
      innerClassName="grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:col-span-8">
        <SceneHeading stamp={scan.stamp} title={scan.title} lead={scan.lead} />
        <div className="mt-6 lg:mt-8">
          <FourToOne />
        </div>
        <p className="mt-4 max-w-[33rem] text-sm leading-relaxed text-muted-foreground lg:text-base">
          {scan.resultDetail}
        </p>
      </div>
      <StoryPhone
        {...scan.phone}
        className="rise hidden w-[min(19rem,38svh)] lg:col-span-4 lg:block"
      />
    </Scene>
  );
}
