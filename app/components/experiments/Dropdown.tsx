"use client";

import React, { useId, useState } from "react";

const items = [
  {
    title: "Better together",
    text: "Start something on one device, then pick it up on another.",
  },
  {
    title: "Always in sync",
    text: "Photos, notes and files stay up to date wherever you open them.",
  },
  {
    title: "Private by design",
    text: "What you share between devices stays between your devices.",
  },
];

export default function Dropdown() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    // Holds the closed height, so the group stays put while the card grows down.
    <div className="relative h-39.5 w-2xs text-sm">
      <ul className="absolute inset-x-0 top-0 divide-y divide-black/8 rounded-2xl bg-white px-4">
        {items.map(({ title, text }, index) => {
          const isOpen = index === openIndex;
          const panelId = `${baseId}-${index}`;

          return (
            <li key={title}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex h-13 w-full items-center justify-between rounded-lg text-left font-semibold text-[#1D1D1F]"
              >
                {title}
                <svg
                  viewBox="0 0 17 8.85"
                  fill="none"
                  aria-hidden="true"
                  className="w-3.5 shrink-0 overflow-visible text-[#86868B]"
                >
                  {/* Flipping vertically flattens the chevron into a line midway. */}
                  <polyline
                    points="15 1.13 8.5 7.72 2 1.13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    className={`origin-center transition-transform duration-300 ease-in-out [transform-box:fill-box] motion-reduce:transition-none ${
                      isOpen ? "[transform:scaleY(-1)]" : "[transform:scaleY(1)]"
                    }`}
                  />
                </svg>
              </button>
              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-panel motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-4">{text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
