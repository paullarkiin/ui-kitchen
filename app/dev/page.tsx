import React from "react";
import { notFound } from "next/navigation";
import MenuModal from "../components/experiments/MenuModal";

export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <div className="flex justify-center items-center h-screen w-screen">
      <MenuModal />
    </div>
  );
}
