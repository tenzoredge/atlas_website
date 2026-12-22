import React from "react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/cn";

/** One complaint above the line; everything somebody was quietly carrying below it. */
export function Waterline({ className }: { className?: string }) {
  const { maker } = homeContent;
  return (
    <div className={cn("text-white", className)}>
      <p className="text-sm text-[#A3A9B8] lg:text-base">{maker.aboveLabel}</p>
      <p className="pop mt-2 inline-block rounded-lg rounded-bl-none bg-white px-4 py-2 font-heading text-base font-semibold text-[#0B0D12] lg:text-lg">
        {maker.above}
      </p>
      <svg
        viewBox="0 0 600 20"
        preserveAspectRatio="none"
        className="mt-4 block h-4 w-full"
        aria-hidden="true"
      >
        <path
          d="M0 11 C 40 3, 70 3, 105 10 S 175 18, 215 10 S 290 2, 330 10 S 400 17, 440 9 S 520 3, 600 11 V20 H0 Z"
          fill="#15181F"
        />
        <path
          d="M0 11 C 40 3, 70 3, 105 10 S 175 18, 215 10 S 290 2, 330 10 S 400 17, 440 9 S 520 3, 600 11"
          pathLength={1}
          className="draw"
          style={{ "--d": "300ms", "--t": "1500ms" } as React.CSSProperties}
          fill="none"
          stroke="#FF2D3D"
          strokeWidth="2.5"
        />
      </svg>
      <div className="rounded-b-2xl bg-[#15181F] px-4 pb-4 pt-3 lg:px-7 lg:pb-7 lg:pt-5">
        <p className="text-sm text-[#A3A9B8] lg:text-base">{maker.belowLabel}</p>
        <ul className="mt-2 grid grid-cols-2 gap-x-5 gap-y-1 lg:mt-3 lg:gap-y-2.5">
          {maker.below.map((item, i) => (
            <li
              key={item}
              className={cn("rise font-heading text-sm font-medium leading-relaxed text-white lg:text-lg", i > 7 && "hidden lg:block")}
              style={{ "--d": `${900 + i * 130}ms` } as React.CSSProperties}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
