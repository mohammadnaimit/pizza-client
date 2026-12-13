import { LoaderCircle, Pizza } from "lucide-react";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading PizzaHub"
      className="flex flex-1 items-center justify-center bg-[#fdf7f0] px-4 py-20 text-[#241a15]"
    >
      <div className="flex flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-[#fbe9e2] text-[#c2431f]">
          <Pizza className="size-8" aria-hidden="true" />
        </span>
        <LoaderCircle
          className="mt-6 size-6 animate-spin text-[#c2431f]"
          aria-hidden="true"
        />
        <output
          aria-live="polite"
          className="mt-3 text-sm font-semibold text-[#6b635c]"
        >
          Loading PizzaHub…
        </output>
      </div>
    </main>
  );
}
