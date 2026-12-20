import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-8 font-sans">
      <h1 className="font-semibold">Page not found</h1>
      <Link href="/" className="underline underline-offset-4">
        Back to UI Kitchen
      </Link>
    </main>
  );
}
