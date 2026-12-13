import { ArrowRight, Pizza } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#fdf7f0] px-4 py-20 text-[#241a15]">
      <section
        aria-labelledby="not-found-title"
        className="w-full max-w-xl rounded-3xl border border-[#efe5d8] bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgba(36,21,15,0.35)] sm:p-12"
      >
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#fbe9e2] text-[#c2431f]">
          <Pizza className="size-8" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm font-black tracking-[0.2em] text-[#c2431f] uppercase">
          404 — Page not found
        </p>
        <h1
          id="not-found-title"
          className="mt-3 font-display text-4xl font-semibold sm:text-5xl"
        >
          This slice is missing.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#6b635c] sm:text-base">
          That page may have moved or the address may be incorrect. Let&apos;s
          get you back to something delicious.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#c2431f] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a34127]"
          >
            Back to home
          </Link>
          <Link
            href="/browse-menu"
            className="inline-flex items-center gap-2 rounded-full border border-[#e7ded0] px-5 py-3 text-sm font-bold transition-colors hover:border-[#c2431f] hover:text-[#c2431f]"
          >
            Browse the menu
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
