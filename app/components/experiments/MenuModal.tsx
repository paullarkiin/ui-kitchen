"use client";

import { useEffect, useState } from "react";
import { Command } from "lucide-react";

// spilt out inside hook
export default function MenuModal({
  enableShortcut = true,
}: {
  enableShortcut?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (enableShortcut && e.metaKey && e.code === "KeyK") {
        e.preventDefault();
        setIsOpen((open) => !open);
      }

      if (e.code === "Escape" && isOpen) {
        // Stops Escape from also closing a <dialog> this menu sits inside.
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [enableShortcut, isOpen]);

  const handleOpen = () => {
    setIsOpen((open) => !open);
  };

  return (
    <div>
      <button
        className="flex flex-row items-center gap-1 rounded bg-white p-3 text-base"
        onClick={handleOpen}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label="Menu"
      >
        <Command size={16} aria-hidden="true" /> K
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="h-fit w-full max-w-2xl rounded border border-gray-100 bg-white p-6 shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="menu-modal-title" className="sr-only">
              Menu
            </h2>

            <div className="flex flex-col gap-8">
              <section>
                <h3 className="mb-3 text-sm font-medium">Navigation</h3>
                <ul className="space-y-2">
                  <li>→ Go to home</li>
                  <li>→ Links</li>
                  <li>→ Colophon</li>
                </ul>
              </section>

              <section>
                <h3 className="mb-3 text-sm font-medium">Socials</h3>
                <ul className="space-y-2">
                  <li>→ Twitter</li>
                  <li>→ Personal site</li>
                  <li>→ Github</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
