"use client";

import { useEffect, useState } from "react";
import { Command } from "lucide-react";

// spilt out inside hook
export default function InfoModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.shiftKey && e.code === "KeyK") {
        e.preventDefault();
        console.log("keys pressed");
        setIsOpen(!isOpen);
      }

      if (e.code === "Escape") {
        console.log("exit");
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isOpen]);

  const handleOpen = () => {
    console.log("clicked");
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button
        className=" flex flex-row items-center gap-1 text-2xl p-3 rounded-3xl bg-fuchsia-200"
        onClick={handleOpen}
      >
        <Command /> K
      </button>
      {isOpen && (
        <div className="w-2xl h-fit bg-white border border-gray-100 rounded mt-4 p-4">
          <div className="flex flex-row justify-between">
            <p>Info</p>
            <p>
              Website inspired by xyz, this is a collection of UI components
              hand made without AI{" "}
            </p>
          </div>
          <div className="">Built with love by Paul larkin </div>
        </div>
      )}
    </div>
  );
}
