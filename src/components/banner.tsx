import { Pizza } from "lucide-react";


export function Banner() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#f5ece1] px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
      <div className="max-w-2xl">
        <p className="text-xs font-black tracking-[0.18em] text-[#c2431f] uppercase">
          Made around the corner
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] font-medium text-[#241a15]">
          Find your <span className="italic text-[#c2431f]">perfect pie.</span>
        </h1>
        <p className="mt-4 text-sm text-[#6b635c] sm:text-base">
          Good things are baking at an independent pizzeria near you.
        </p>
      </div>

      <span
        aria-hidden="true"
        className="absolute top-1/2 right-8 hidden -translate-y-1/2 place-items-center rounded-full bg-[#efe1d1] size-40 lg:grid xl:right-14 xl:size-44"
      >
        <Pizza
          className="size-16 text-[#c2431f] xl:size-20"
          strokeWidth={1.75}
        />
      </span>
    </section>
  );
}
