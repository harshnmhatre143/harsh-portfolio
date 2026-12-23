import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-[#09090b] text-zinc-100">
      <div className="glass-card max-w-md w-full rounded-3xl p-8 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-indigo-300">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">Page not found</h1>
        <p className="mt-3 text-sm text-zinc-300">
          That link doesn&apos;t exist on this portfolio. Head back to the main
          page to explore projects and skills.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-200 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}