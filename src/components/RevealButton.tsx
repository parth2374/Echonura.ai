"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function RevealButton({
  label = "Intervyu AI",
  className = "",
  onClick,
}: {
  label?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={
        // group lets children react to hover/focus on the parent
        `group relative flex items-center justify-center overflow-hidden rounded-full bg-white text-stone-900 py-3 px-5 font-medium shadow-sm hover:brightness-95 text-sm
         transition-all duration-300 ease-out w-10 hover:w-40 focus-visible:w-40
         motion-reduce:transition-none ${className}`
      }
    >
      {/* Arrow — positioned at left so it's visible even when collapsed */}
      <span
        aria-hidden="true"
        className={
          `absolute left-2 top-1/2 -translate-y-1/2 transform transition-transform duration-300 ease-out
           group-hover:translate-x-0 group-focus-visible:translate-x-0`
        }
      >
        <ArrowRight className="w-6 h-6" />
      </span>

      {/* Text — initially hidden (opacity + translate); becomes visible on hover/focus */}
      <span
        className={
          `ml-1 inline-block whitespace-nowrap transform transition-all duration-300 ease-out
           opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0
           group-focus-visible:opacity-100 group-focus-visible:translate-x-0
           motion-reduce:opacity-100 motion-reduce:translate-x-0`
        }
      >
        {label}
      </span>
    </button>
  );
}