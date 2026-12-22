import React from "react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";
import { Scene, SceneHeading } from "./Scene";

const C = 200;
const R = 150;
const SWEEP_MS = 2600;

const VISITS = [
  { day: 45, done: true },
  { day: 130, done: true },
  { day: 215, done: true },
  { day: 300, done: false },
];

/** Point on the year ring; day 0 and day 365 are both at the top. */
function at(day: number, radius = R) {
  const a = (day / 365) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Number((C + Math.cos(a) * radius).toFixed(2)),
    y: Number((C + Math.sin(a) * radius).toFixed(2)),
  };
}

/** Marks appear as the line passes them. */
const delay = (day: number) =>
  ({ "--d": `${Math.round(300 + (day / 365) * SWEEP_MS)}ms` }) as React.CSSProperties;

function YearRing() {
  const { renewal } = homeContent;
  const warn = at(335);
  const end = at(365);

  return (
    <svg
      viewBox="0 0 400 390"
      role="img"
      aria-label={renewal.ringAlt}
      className="mx-auto h-[min(16rem,29svh)] w-auto max-w-full lg:h-[min(32rem,68svh)]"
    >
      {Array.from({ length: 12 }, (_, m) => {
        const inner = at((m * 365) / 12, R - 21);
        const outer = at((m * 365) / 12, R - 13);
        return (
          <line key={m} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="#A3A9B8" strokeWidth="2" />
        );
      })}
      <circle cx={C} cy={C} r={R} fill="none" stroke="#E4E6EB" strokeWidth="14" />
      <circle
        cx={C}
        cy={C}
        r={R}
        pathLength={1}
        fill="none"
        stroke="#0B0D12"
        strokeWidth="14"
        transform={`rotate(-90 ${C} ${C})`}
        className="draw"
        style={{ "--d": "300ms", "--t": `${SWEEP_MS}ms`, "--e": "linear" } as React.CSSProperties}
      />
      {VISITS.map((v) => {
        const p = at(v.day);
        return (
          <g key={v.day} className="pop" style={delay(v.day)}>
            <circle
              cx={p.x}
              cy={p.y}
              r="13"
              fill={v.done ? "#DCFCE7" : "#FFFFFF"}
              stroke={v.done ? "#166534" : "#5B6070"}
              strokeWidth="3"
              strokeDasharray={v.done ? undefined : "4 4"}
            />
            {v.done ? (
              <path
                d={`M${p.x - 5.5} ${p.y} l4 4.2 l7.5 -8.4`}
                fill="none"
                stroke="#166534"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
          </g>
        );
      })}
      <g className="pop" style={delay(335)}>
        <circle cx={warn.x} cy={warn.y} r="15" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
        <path
          d={`M${warn.x - 7} ${warn.y - 4.5} h14 v9.5 h-14 z l7 5.5 l7 -5.5`}
          fill="none"
          stroke="#92400E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x={warn.x - 22} y={warn.y - 10} textAnchor="end" fontSize="16" fontWeight="600" fill="#92400E">
          30 days left
        </text>
      </g>
      <g className="pop" style={delay(365)}>
        <circle cx={end.x} cy={end.y} r="17" fill="#FF1F3D" stroke="#FFFFFF" strokeWidth="4" />
        <text x={end.x + 26} y={end.y - 12} fontSize="16" fontWeight="600" fill="#C40F2E">
          Last day
        </text>
      </g>
      <text x={C} y={C - 32} textAnchor="middle" fontSize="16" fill="#5B6070">
        {renewal.centreTop}
      </text>
      <text
        x={C}
        y={C + 14}
        textAnchor="middle"
        fontSize="44"
        fontWeight="700"
        letterSpacing="-1.5"
        fill="#0B0D12"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {renewal.centreValue}
      </text>
      <text x={C} y={C + 42} textAnchor="middle" fontSize="16" fill="#5B6070">
        {renewal.centreBottom}
      </text>
    </svg>
  );
}

export function RenewalChapter() {
  const { renewal } = homeContent;
  return (
    <Scene
      id={renewal.id}
      tone="canvas"
      innerClassName="grid items-center gap-5 lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:order-2 lg:col-span-6">
        <SceneHeading stamp={renewal.stamp} title={renewal.title} lead={renewal.lead} />
        <ul className="mt-4 space-y-3 lg:mt-8 lg:space-y-6">
          {renewal.events.map((event) => (
            <li key={event.title} className="flex gap-3.5">
              <span
                className={cn(
                  "mt-1 h-4 w-4 shrink-0 rounded-full border-[3px]",
                  event.kind === "visit" && "border-[#166534] bg-[#DCFCE7]",
                  event.kind === "warn" && "border-[#92400E] bg-[#FEF3C7]",
                  event.kind === "end" && "border-accent bg-accent"
                )}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-base font-semibold text-foreground lg:text-lg">
                  {event.title}
                </h3>
                <p className="mt-0.5 max-w-md text-sm leading-relaxed text-muted-foreground lg:text-base">
                  {event.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-6">
        <YearRing />
      </div>
    </Scene>
  );
}
