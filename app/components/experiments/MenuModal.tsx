"use client";

import { useEffect, useRef } from "react";
import { Command } from "lucide-react";

export default function MenuModal({
  enableShortcut = true,
}: {
  enableShortcut?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!enableShortcut) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.metaKey && e.code === "KeyK") {
        e.preventDefault();
        const dialog = dialogRef.current;
        if (dialog?.open) dialog.close();
        else dialog?.showModal();
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [enableShortcut]);

  return (
    <div>
      <button
        type="button"
        className="flex flex-row items-center gap-1 rounded bg-white p-3 text-base"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-label="Menu"
      >
        <Command size={16} aria-hidden="true" /> K
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="menu-modal-title"
        // React bubbles cancel, so Escape would also close a <dialog> around this.
        onCancel={(event) => event.stopPropagation()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto h-fit w-[calc(100%-2rem)] max-w-2xl rounded border border-gray-100 bg-white text-base text-foreground shadow-xl outline-none! backdrop:bg-black/20"
      >
        <div className="p-6">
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
      </dialog>
    </div>
  );
}
