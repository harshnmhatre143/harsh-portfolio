"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#09090b] text-zinc-100">
      <div className="glass-card max-w-md w-full rounded-3xl p-8 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-indigo-300">
          Something broke
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
          Couldn&apos;t load this view
        </h1>
        <p className="mt-3 text-sm text-zinc-300">
          A temporary rendering error occurred. Try reloading the section or
          return to the portfolio home.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-200 transition"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 text-white border border-white/15 text-sm font-medium hover:bg-white/20 transition"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}