"use client";

import Footer from "./components/ui/Footer";
import GalleryGrid from "./components/ui/GalleryGrid";
import Hero from "./components/ui/Hero";

export default function Home() {
  return (
    <div className="w-auto m-h-screen font-sans">
      <Hero />
      <main className="mx-8 mb-16">
        <GalleryGrid />
      </main>
      <Footer />
    </div>
  );
}
