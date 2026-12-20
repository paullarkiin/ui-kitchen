"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import ExperimentModal from "./ExperimentModal";
import { experiments, type Experiment } from "./experiments";

// Touch screens have no hover, so the title and icon stay visible there.
const hoverLabel =
  "rounded bg-white transition-[opacity,scale] duration-150 motion-reduce:transition-none [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-has-focus-visible:opacity-100";

export default function GalleryGrid() {
  const [selected, setSelected] = useState<Experiment | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {experiments.map((experiment) => {
          const Component = experiment.component;

          return (
            <div
              key={experiment.id}
              onClick={(event) => {
                if (
                  !experiment.interactive ||
                  event.target === event.currentTarget
                ) {
                  setSelected(experiment);
                }
              }}
              className={`group relative flex h-140 w-full cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-[#F0F0F0] p-6 ${
                experiment.interactive ? "*:cursor-auto" : ""
              }`}
            >
              <Component />
              <span
                className={`pointer-events-none absolute bottom-3 left-3 px-3 py-2.5 text-sm ${hoverLabel}`}
              >
                {experiment.title}
              </span>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${experiment.title}, view details`}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelected(experiment);
                }}
                className={`absolute right-3 bottom-3 cursor-pointer! p-3 before:absolute before:-inset-0.5 hover:text-black motion-safe:active:scale-96 ${hoverLabel}`}
              >
                <Maximize2 size={16} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {selected && (
        <ExperimentModal
          experiment={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
