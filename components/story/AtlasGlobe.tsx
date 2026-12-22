"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AirVent,
  BatteryCharging,
  Cctv,
  FileText,
  KeyRound,
  Laptop,
  Printer,
  Router,
  Server,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/use-in-view";

interface GlobeNode {
  icon: LucideIcon;
  lat: number;
  lon: number;
}

/* The UPS comes first: it faces the reader and carries the story. */
const NODES: GlobeNode[] = [
  { icon: BatteryCharging, lat: 2, lon: -8 },
  { icon: Laptop, lat: 44, lon: -38 },
  { icon: Cctv, lat: 40, lon: 34 },
  { icon: AirVent, lat: 16, lon: 58 },
  { icon: Server, lat: -28, lon: 36 },
  { icon: Printer, lat: -20, lon: -58 },
  { icon: Router, lat: 74, lon: 10 },
  { icon: FileText, lat: -46, lon: -14 },
  { icon: KeyRound, lat: 12, lon: 150 },
  { icon: Zap, lat: -30, lon: 110 },
  { icon: Smartphone, lat: 30, lon: -120 },
];
const LINKS = [
  [0, 1], [0, 2], [0, 4], [0, 5], [0, 7], [1, 6], [2, 6], [2, 3], [3, 4],
  [4, 7], [5, 7], [1, 5], [3, 9], [9, 8], [8, 10], [10, 5], [4, 9], [10, 1],
] as const;

const CX = 250;
const CY = 185;
const R = 170;
const TILT = 0.22;
const RAD = Math.PI / 180;

function project(lat: number, lon: number, spin: number) {
  const a = lon * RAD + spin;
  const x = Math.cos(lat * RAD) * Math.sin(a);
  const y0 = Math.sin(lat * RAD);
  const z0 = Math.cos(lat * RAD) * Math.cos(a);
  const y = y0 * Math.cos(TILT) - z0 * Math.sin(TILT);
  const z = y0 * Math.sin(TILT) + z0 * Math.cos(TILT);
  return { x: CX + x * R, y: CY - y * R, z };
}

function linePath(points: { x: number; y: number }[]) {
  return points
    .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join("");
}

function meridians(spin: number) {
  let d = "";
  for (let lon = 0; lon < 360; lon += 30) {
    const points = [];
    for (let lat = -90; lat <= 90; lat += 10) points.push(project(lat, lon, spin));
    d += linePath(points);
  }
  return d;
}

const PARALLELS = [-60, -30, 0, 30, 60]
  .map((lat) =>
    linePath(Array.from({ length: 37 }, (_, i) => project(lat, i * 10, 0)))
  )
  .join("");

function linkPath(spin: number) {
  const points = NODES.map((n) => project(n.lat, n.lon, spin));
  return LINKS.map(([a, b]) => linePath([points[a]!, points[b]!])).join("");
}

function nodeStyle(node: GlobeNode, spin: number) {
  const p = project(node.lat, node.lon, spin);
  const near = (p.z + 1) / 2;
  return {
    left: `${((p.x / 500) * 100).toFixed(3)}%`,
    top: `${((p.y / 545) * 100).toFixed(3)}%`,
    opacity: Math.min(1, 0.1 + near * near * 1.15).toFixed(3),
    transform: `translate(-50%, -50%) scale(${(0.55 + near * 0.45).toFixed(3)})`,
    zIndex: String(Math.round(near * 10)),
  };
}

const UPS_TONES = [
  "bg-[#FEF3C7] text-[#92400E]",
  "bg-[#DBEAFE] text-[#1E40AF]",
  "bg-[#DCFCE7] text-[#166534]",
];

/** The world of equipment somebody has to carry, held up by the V. */
export function AtlasGlobe({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const meridianRef = useRef<SVGPathElement>(null);
  const linkRef = useRef<SVGPathElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [upsState, setUpsState] = useState(0);
  const { upsStates, globeAlt } = homeContent.hero;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    let frame = 0;
    let elapsed = 0;
    let last = 0;

    function tick(now: number) {
      elapsed += last ? Math.min(now - last, 50) : 0;
      last = now;
      const spin = Math.sin(elapsed / 5200) * 0.42;
      meridianRef.current?.setAttribute("d", meridians(spin));
      linkRef.current?.setAttribute("d", linkPath(spin));
      NODES.forEach((node, i) => {
        const el = nodeRefs.current[i];
        if (el) Object.assign(el.style, nodeStyle(node, spin));
      });
      setUpsState(Math.floor(elapsed / 3400) % 3);
      frame = requestAnimationFrame(tick);
    }

    /* Only turn while somebody can see it. */
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={globeAlt}
      className={cn("relative aspect-[500/545]", className)}
    >
      <svg viewBox="0 0 500 545" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx={CX} cy={CY} r={R} fill="#11141B" stroke="#3A3F4C" strokeWidth="1.5" />
        <path d={PARALLELS} fill="none" stroke="#262A35" strokeWidth="1" />
        <path ref={meridianRef} d={meridians(0)} fill="none" stroke="#262A35" strokeWidth="1" />
        <path ref={linkRef} d={linkPath(0)} fill="none" stroke="#6B7080" strokeWidth="1.25" />
        {/* The V: two flat facets, cupped under the globe like a pair of arms */}
        <g className="globe-lift">
          <path d="M47.7 192.5 L250 481 L250 533 L23 210 Z" fill="#C40F2E" />
          <path d="M452.3 192.5 L250 481 L250 533 L477 210 Z" fill="#FF2D3D" />
        </g>
      </svg>

      {NODES.map((node, i) => {
        const Icon = node.icon;
        const isUps = i === 0;
        return (
          <span
            key={i}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
            style={nodeStyle(node, 0)}
            className="absolute"
            aria-hidden="true"
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-500 lg:h-13 lg:w-13",
                isUps ? UPS_TONES[upsState] : "border border-[#3A3F4C] bg-[#1E222C] text-white"
              )}
            >
              <Icon className="h-[48%] w-[48%]" strokeWidth={1.75} />
            </span>
            {isUps ? (
              <span
                className={cn(
                  "absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-500 lg:text-sm",
                  UPS_TONES[upsState]
                )}
              >
                {upsStates[upsState]}
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}
