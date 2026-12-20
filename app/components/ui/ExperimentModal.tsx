"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Experiment } from "./experiments";

export default function ExperimentModal({
  experiment,
  onClose,
}: {
  experiment: Experiment;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const Component = experiment.component;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  // Only opacity is animated: a transform here would trap the fixed overlays
  // that experiments render inside the dialog.
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="experiment-modal-title"
      onClose={(event) => {
        // Strict Mode closes and reopens the dialog on mount; ignore that event.
        if (!event.currentTarget.open) onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-lg bg-white text-foreground shadow-xl transition-opacity duration-200 ease-out backdrop:bg-black/20 starting:opacity-0"
    >
      <div className="grid md:h-[min(44rem,calc(100dvh-2rem))] md:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex h-80 items-center justify-center bg-[#F0F0F0] p-6 md:h-full">
          <Component />
        </div>

        <div className="flex flex-col gap-8 p-6 md:overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
            <h2 id="experiment-modal-title" className="font-semibold">
              {experiment.title}
            </h2>
            <button
              type="button"
              autoFocus
              aria-label="Close"
              onClick={() => dialogRef.current?.close()}
              className="-m-2.5 rounded p-2.5 hover:bg-[#F0F0F0]"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <p>{experiment.description}</p>

          <dl className="flex flex-col gap-4 text-sm md:mt-auto">
            <div>
              <dt className="font-medium">Inspired by {experiment.company}</dt>
              <dd className="text-gray-500">{experiment.inspiration}</dd>
            </div>
            <div>
              <dt className="font-medium">Date</dt>
              <dd className="text-gray-500">{experiment.date}</dd>
            </div>
          </dl>
        </div>
      </div>
    </dialog>
  );
}
