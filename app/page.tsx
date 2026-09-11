"use client";

import Gallery from "./components/ui/Gallery";
import Hero from "./components/ui/Hero";

export default function Home() {
  return (
    <div className="w-auto m-h-screen font-sans">
      <Hero />
      <main className="m-6">
        <Gallery />
      </main>
    </div>
  );
}
