"use client";

import Dropdown from "../experiments/Dropdown";
import InfoModal from "../experiments/InfoModal";
import Marquee from "../experiments/Marquee";
import { AnimatedGradientTwo } from "../experiments/_chat-loader/AnimatedGraidentTwo";

const experiments = [
  {
    id: 1,
    component: AnimatedGradientTwo,
  },
  {
    id: 2,
    component: Dropdown,
  },
  {
    id: 3,
    component: () => <InfoModal enableShortcut={false} />,
  },
  {
    id: 4,
    component: Marquee,
  },
];

export default function GalleryGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {experiments.map((experiment) => {
        const Component = experiment.component;

        return (
          <div
            key={experiment.id}
            className="flex h-140 w-full items-center justify-center rounded-lg border border-zinc-200 bg-[#F0F0F0] p-6"
          >
            <Component />
          </div>
        );
      })}
    </div>
  );
}
