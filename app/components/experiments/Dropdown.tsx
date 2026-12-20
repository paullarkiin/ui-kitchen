"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

export default function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    // container
    <div className="relative">
      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        className="flex flex-row justify-between items-center bg-white w-2xs p-4 text-left"
      >
        <span className="text-black">This is a list item</span>
        <Plus
          size={16}
          aria-hidden="true"
          className={`text-black transition-[rotate] ease-panel motion-reduce:transition-none ${
            isOpen ? "rotate-45 duration-200" : "duration-150"
          }`}
        />
      </button>
      <div
        className={`absolute inset-x-0 top-full bg-white p-4 text-black transition-[opacity,translate,visibility] ease-panel motion-reduce:transition-none ${
          isOpen ? "duration-200" : "invisible -translate-y-1 opacity-0 duration-150"
        }`}
      >
        Hello this is some text
      </div>
    </div>
  );
}
