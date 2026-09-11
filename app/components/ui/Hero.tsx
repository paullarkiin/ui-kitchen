import React from "react";
import Link from "next/link";
import InfoModal from "../experiments/InfoModal";

export default function Hero() {
  return (
    <div className="flex flex-row items-center justify-center m-w-3xl gap-6">
      <div className="h-36 m-6 flex flex-col items-start justify-center">
        <p className="mb-2">UI Kitchen</p>
        <p>A collection of UI experiments from across the web</p>
        <Link href="/dev">Dev mode</Link>
      </div>
      <div>
        <InfoModal />
      </div>
    </div>
  );
}
