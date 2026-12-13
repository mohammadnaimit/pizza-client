import { ArrowRight, Flame, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const stars = [1, 2, 3, 4, 5];

const reviewers = [
  { initial: "A", className: "bg-sand text-ember-950" },
  { initial: "M", className: "bg-cheddar text-ember-950" },
  { initial: "J", className: "bg-cream text-ember-950" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ember-950">
      {/* Background */}
      <Image
        src="/hero-pizza.jpg"
        alt="Freshly baked cheese pizza sliced on a wooden board"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ember-950 via-ember-950/85 to-ember-950/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ember-950 via-ember-950/20 to-ember-950/50"
      />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1200px] flex-col justify-center px-4 py-16 sm:px-6 md:min-h-[640px] lg:py-20">
        <div className="max-w-[36rem]">
          <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-coral uppercase sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-coral sm:w-10" />
            Your neighborhood, extra cheesy
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.97] font-medium text-cream">
            Good pizza.
            <span className="block italic text-coral">Good people.</span>
            Right on time.
          </h1>

          <p className="mt-7 max-w-md text-[15px] leading-[1.65] text-sand sm:text-[16px]">
            Find the little local pizzerias making the big, beautiful pies worth
            staying in for.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/browse-menu"
              className="group inline-flex items-center gap-2 rounded-lg bg-tomato px-6 py-3.5 text-sm font-bold text-cream shadow-[0_16px_32px_-16px_rgba(228,87,46,0.95)] transition-all hover:-translate-y-0.5 hover:bg-[#ef6a41] hover:shadow-[0_20px_36px_-16px_rgba(228,87,46,1)] active:translate-y-0 sm:text-base"
            >
              Explore the menu
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <p className="text-sm text-sand sm:text-base">
              Own a pizzeria?{" "}
              <Link
                href="/#partner"
                className="font-semibold text-cream underline decoration-2 underline-offset-4 transition-colors hover:text-cheddar"
              >
                Partner with us
              </Link>
            </p>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2.5" aria-hidden="true">
              {reviewers.map((reviewer) => (
                <span
                  key={reviewer.initial}
                  className={`grid size-9 place-items-center rounded-full text-[11px] font-black ring-2 ring-ember-950/60 ${reviewer.className}`}
                >
                  {reviewer.initial}
                </span>
              ))}
              <span className="grid size-9 place-items-center rounded-full bg-tomato text-sm font-black text-cream ring-2 ring-ember-950/60">
                +
              </span>
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm">
                <span className="flex text-cheddar" aria-hidden="true">
                  {stars.map((star) => (
                    <Star key={star} className="size-3.5 fill-cheddar" />
                  ))}
                </span>
                <span className="font-bold text-cream">4.9</span>
                <span className="sr-only">out of 5 stars</span>
              </p>
              <p className="mt-1 text-xs text-sand sm:text-sm">
                Loved by 12,000+ pizza people
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute right-4 bottom-8 hidden items-center gap-3 rounded-2xl bg-cream px-4 py-3.5 shadow-[0_24px_48px_-20px_rgba(20,12,6,0.8)] lg:flex xl:right-8">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tomato/12 text-tomato">
          <Flame className="size-5" aria-hidden="true" />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-sm leading-tight font-bold text-ember-950">
            Fresh from the oven
          </span>
          <span className="text-xs leading-tight text-ember-950/60">
            Local favorites near you
          </span>
        </span>
      </div>
    </section>
  );
}
