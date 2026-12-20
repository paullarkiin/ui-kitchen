"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import ExperimentModal from "./ExperimentModal";
import { experiments, type Experiment } from "./experiments";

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
              className={`relative flex h-140 w-full cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-[#F0F0F0] p-6 ${
                experiment.interactive ? "*:cursor-auto" : ""
              }`}
            >
              <Component />
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${experiment.title}, view details`}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelected(experiment);
                }}
                className="absolute bottom-3 left-3 flex cursor-pointer! items-center gap-2 rounded px-3 py-2.5 text-sm hover:bg-white"
              >
                {experiment.title}
                <Maximize2 size={14} aria-hidden="true" />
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
