import type { ComponentType } from "react";
import CommentBox from "../experiments/CommentBox";
import DevToolbar from "../experiments/DevToolbar";
import Dropdown from "../experiments/Dropdown";
import Marquee from "../experiments/Marquee";
import MenuModal from "../experiments/MenuModal";
import { AnimatedGradientTwo } from "../experiments/_chat-loader/AnimatedGraidentTwo";

export type Experiment = {
  id: number;
  title: string;
  company: string;
  inspiration: string;
  description: string;
  date: string;
  // Interactive components keep their own clicks in the grid.
  interactive: boolean;
  component: ComponentType;
};

export const experiments: Experiment[] = [
  {
    id: 1,
    title: "Gradient loader",
    company: "OpenAI",
    inspiration: "Animated gradient loader from the ChatGPT interface.",
    description:
      "Three soft radial gradients drift behind a blur, so the tile feels active without a spinner or progress bar. It is all CSS, and it holds still when reduced motion is on.",
    date: "Jan 2026",
    interactive: false,
    component: AnimatedGradientTwo,
  },
  {
    id: 2,
    title: "Dropdown",
    company: "Apple",
    inspiration: "Expanding rows on the iPhone page.",
    description:
      "Three rows that open one at a time to show more detail underneath. The card grows downwards to make room, and the chevron folds flat and back the other way instead of rotating.",
    date: "Jan 2026",
    interactive: true,
    component: Dropdown,
  },
  {
    id: 3,
    title: "Command menu",
    company: "Linear",
    inspiration: "Command menu opened with ⌘K.",
    description:
      "A menu that sits above the page and keeps navigation and links in one place. Click the button to open it, then press Escape or click outside to close it.",
    date: "Sep 2026",
    interactive: true,
    component: () => <MenuModal enableShortcut={false} />,
  },
  {
    id: 4,
    title: "Dev toolbar",
    company: "Astro",
    inspiration: "Floating dev toolbar from the Astro dev server.",
    description:
      "A small toolbar that floats over a site while you build it. Each tool opens a panel above the bar, and its name slides open beside the icon, a detail borrowed from the navigation on my own site.",
    date: "Dec 2026",
    interactive: true,
    component: DevToolbar,
  },
  {
    id: 5,
    title: "Marquee",
    company: "Vercel",
    inspiration: "Smooth scrolling marquee of logos.",
    description:
      "A row of names that scrolls in a continuous loop and fades out at both edges. It pauses on hover and whenever it is off screen.",
    date: "Dec 2026",
    interactive: false,
    component: Marquee,
  },
  {
    id: 6,
    title: "Comment box",
    company: "Todoist",
    inspiration: "Comment box from the Todoist task view.",
    description:
      "A single line that opens into a full editor when you focus it, then folds away if you leave it empty. Press ⌘ and Enter to post, or Escape to cancel.",
    date: "Dec 2026",
    interactive: true,
    component: CommentBox,
  },
];
