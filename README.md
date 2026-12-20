# UI Kitchen

A collection of UI experiments from across the web. I find a component I like on a real site or app, then rebuild it myself to see how it works.

## Experiments

| Experiment | Inspired by | What it does |
| --- | --- | --- |
| [Gradient loader](app/components/experiments/_chat-loader/AnimatedGraidentTwo.tsx) | OpenAI | Soft gradients that drift behind a blur, all in CSS |
| [Dropdown](app/components/experiments/Dropdown.tsx) | Apple | Rows that expand one at a time to show more detail |
| [Command menu](app/components/experiments/MenuModal.tsx) | Linear | A menu for navigation and links that sits above the page |
| [Dev toolbar](app/components/experiments/DevToolbar.tsx) | Astro | A floating toolbar where each tool opens its own panel |
| [Marquee](app/components/experiments/Marquee.tsx) | Vercel | A looping row of names that pauses on hover |
| [Comment box](app/components/experiments/CommentBox.tsx) | Todoist | A single line that opens into a full editor on focus |

These are my own remakes for learning. They aren't affiliated with or endorsed by the companies that inspired them.

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/paullarkiin/ui-kitchen.git
cd ui-kitchen
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## Add an experiment

1. Build the component in `app/components/experiments/`.
2. Add it to the list in [`experiments.tsx`](app/components/ui/experiments.tsx), with its title, description and the company that inspired it.

The gallery, detail view and info panel all read from that list.

## Built with

- [Next.js](https://nextjs.org) and [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide](https://lucide.dev) icons

Made by [Paul Larkin](https://www.paullarkin.info).
