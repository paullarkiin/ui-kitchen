"use client";

import React, { useState } from "react";

export default function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    // container
    <div>
      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        className="flex flex-row justify-between items-center bg-white w-2xs p-4 text-left"
      >
        <span className="text-black">This is a list item</span>
        <span className="text-black" aria-hidden="true">➕</span>
      </button>
      {isOpen && (
        <div className="bg-white p-4 text-black">
          Hello this is some text
        </div>
      )}
    </div>
  );
}
