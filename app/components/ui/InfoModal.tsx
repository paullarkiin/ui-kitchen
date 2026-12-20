"use client";

import { useEffect, useRef, useState } from "react";
import { experiments } from "./experiments";

export default function InfoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Escape") setIsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyPress);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        className="rounded bg-[#F0F0F0] p-3 text-base transition-[scale] duration-150 ease-out motion-safe:active:scale-96 motion-reduce:transition-none"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls="info-modal"
      >
        Info
      </button>
      <div
        id="info-modal"
        className={`absolute right-0 top-full z-50 mt-2 w-[min(56rem,calc(100vw-4rem))] origin-top-right rounded border border-gray-100 bg-white p-6 shadow-xl transition-[opacity,scale,visibility] ease-panel motion-reduce:transition-none ${
          isOpen ? "duration-150" : "invisible scale-97 opacity-0 duration-[120ms]"
        }`}
        role="dialog"
        aria-labelledby="info-modal-title"
      >
        <h2 id="info-modal-title" className="sr-only">
          Site information
        </h2>

        <div className="grid grid-cols-[minmax(6rem,1fr)_3fr] gap-x-8">
          <p>Info</p>
          <p className="max-w-md">
            Each component is inspired by a different product or UI element
            I liked and wanted to re-create myself.
          </p>

          <ul className="col-span-2 mt-12 grid grid-cols-subgrid gap-y-1">
            {experiments.map(({ id, company, inspiration }) => (
              <li key={id} className="col-span-2 grid grid-cols-subgrid">
                <span>{company}</span>
                <span className="text-gray-500">{inspiration}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
