import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Cta() {
  return (
    <section className="bg-[#b0402b]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-[40rem]">
          <p className="text-xs font-bold tracking-[0.18em] text-cream uppercase sm:text-[13px]">
            Good pizza is better together
          </p>

          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium text-cream">
            Bring your neighborhood
            <br className="hidden sm:block" /> to the table.
          </h2>

          <p className="mt-5 text-[15px] text-cream/85 sm:text-base">
            Find a local favorite or share what you make with the block.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/browse-menu"
            className="group inline-flex items-center gap-2 rounded-lg bg-cream px-6 py-3.5 text-sm font-bold text-[#2b1f1a] shadow-[0_16px_32px_-18px_rgba(20,12,6,0.6)] transition-all hover:-translate-y-0.5 hover:bg-white active:translate-y-0 sm:text-base"
          >
            I&apos;m hungry
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/#partner"
            className="inline-flex items-center rounded-lg border border-cream/60 px-6 py-3.5 text-sm font-bold text-cream transition-colors hover:bg-cream/10 sm:text-base"
          >
            I&apos;m a pizzeria
          </Link>
        </div>
      </div>
    </section>
  );
}
