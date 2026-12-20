import React from "react";
import { notFound } from "next/navigation";
import Hero from "../components/ui/Hero";
import Gallery from "../components/ui/Gallery";

export default function page() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <div className="w-auto m-h-screen font-sans">
      <Hero />
      <main className="m-6">
        <Gallery />
      </main>
    </div>
  );
}
