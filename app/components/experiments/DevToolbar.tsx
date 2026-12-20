"use client";

import { useId, useState } from "react";
import { CircleAlert, Info, Settings } from "lucide-react";

const tools = [
  { id: "page", label: "Page", icon: Info },
  { id: "audit", label: "Audit", icon: CircleAlert },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type ToolId = (typeof tools)[number]["id"];

export default function DevToolbar() {
  const panelId = useId();
  // The last tool stays selected while closing so its panel can ease out.
  const [tool, setTool] = useState<ToolId>("page");
  const [isOpen, setIsOpen] = useState(false);
  const [showBadge, setShowBadge] = useState(true);

  const handleSelect = (id: ToolId) => {
    setIsOpen(!isOpen || id !== tool);
    setTool(id);
  };

  return (
    <div
      className="relative text-sm text-[#B0B0B0]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          // Stops Escape from also closing a <dialog> this sits inside.
          event.preventDefault();
          setIsOpen(false);
        }
      }}
    >
      <div
        id={panelId}
        className={`absolute bottom-full left-1/2 mb-2 w-64 origin-bottom -translate-x-1/2 rounded-xl border border-white/10 bg-[#181818] p-4 shadow-lg transition-[opacity,scale,visibility] ease-panel motion-reduce:transition-none ${
          isOpen ? "duration-200" : "invisible scale-97 opacity-0 duration-150"
        }`}
      >
        {tool === "page" && (
          <dl className="grid grid-cols-2 gap-y-1">
            <dt>Route</dt>
            <dd className="text-right text-white">/</dd>
            <dt>Rendering</dt>
            <dd className="text-right text-white">Static</dd>
          </dl>
        )}

        {tool === "audit" && (
          <ul className="space-y-1">
            <li className="text-white">Image is missing alt text</li>
            <li className="text-white">Button has no label</li>
          </ul>
        )}

        {tool === "settings" && (
          <button
            type="button"
            role="switch"
            aria-checked={showBadge}
            onClick={() => setShowBadge((show) => !show)}
            className="relative flex w-full items-center justify-between rounded text-left before:absolute before:-inset-3 text-white focus-visible:outline-white!"
          >
            Show audit badge
            <span
              aria-hidden="true"
              className={`flex h-5 w-9 rounded-full p-0.5 transition-colors duration-150 motion-reduce:transition-none ${
                showBadge ? "bg-[#7C5CFF]" : "bg-white/20"
              }`}
            >
              <span
                className={`size-4 rounded-full bg-white transition-[translate] duration-150 ease-panel motion-reduce:transition-none ${
                  showBadge ? "translate-x-4" : ""
                }`}
              />
            </span>
          </button>
        )}
      </div>

      <div
        role="group"
        aria-label="Dev toolbar"
        className="flex items-center gap-1 rounded-2xl border border-white/10 bg-[#181818] p-1 shadow-lg"
      >
        {tools.map(({ id, label, icon: Icon }) => {
          const isActive = isOpen && id === tool;
          const hasBadge = id === "audit" && showBadge;

          return (
            <button
              key={id}
              type="button"
              aria-label={hasBadge ? `${label}, 2 issues` : label}
              aria-expanded={isActive}
              aria-controls={panelId}
              onClick={() => handleSelect(id)}
              className={`flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl px-3 py-2.5 font-medium transition-colors duration-200 focus-visible:outline-white! motion-reduce:transition-none ${
                isActive
                  ? "bg-white/10 text-white"
                  : "hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="relative">
                <Icon
                  className="size-4.5 shrink-0"
                  strokeWidth={isActive ? 2 : 1.75}
                  aria-hidden="true"
                />
                {hasBadge && (
                  <span className="absolute -top-1 -right-1 size-2 rounded-full bg-[#FF6B6B] ring-2 ring-[#181818]" />
                )}
              </span>
              <span
                className={`grid overflow-hidden transition-[grid-template-columns,margin] duration-250 ease-panel motion-reduce:transition-none ${
                  isActive ? "ml-1.5 grid-cols-[1fr]" : "grid-cols-[0fr]"
                }`}
              >
                <span className="min-w-0 overflow-hidden whitespace-nowrap">
                  {label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
