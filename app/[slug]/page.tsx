import React from "react";
import { notFound } from "next/navigation";

export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <div>Hello from inner page for each item!</div>;
}
