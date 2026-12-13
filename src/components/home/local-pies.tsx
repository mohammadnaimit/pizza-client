import { ArrowRight, MapPin, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function LocalPies() {
  return (
    <section className="bg-[#fbfaf7]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:min-h-[560px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="relative mx-auto w-full max-w-[650px] lg:mx-0">
          <div className="relative aspect-[1.35/1] overflow-hidden rounded-[14px] bg-[#23150d]">
            <Image
              src="/oven-pizza.jpg"
              alt="A wood-fired pizza fresh from the oven"
              fill
              sizes="(max-width: 1024px) 90vw, 650px"
              className="object-cover"
            />
          </div>

          <div className="absolute right-[-14px] bottom-[-28px] flex min-w-[132px] items-center gap-3 rounded-[10px] bg-white px-4 py-3.5 text-[#251711] shadow-[0_14px_28px_-12px_rgba(31,20,12,0.32)] sm:right-[-18px] sm:min-w-[145px]">
            <Star
              className="size-6 shrink-0 text-tomato"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-[25px] leading-none font-bold">
                4.9
              </p>
              <p className="mt-2 text-[10px] leading-none font-semibold text-[#6e7468]">
                average neighborhood rating
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[520px] lg:mx-0">
          <p className="text-[12px] font-bold tracking-[0.24em] text-tomato uppercase">
            More than a pizza run
          </p>

          <h2 className="mt-5 font-display text-[clamp(3.2rem,5vw,4.6rem)] leading-[0.93] font-medium tracking-[-0.035em] text-[#24150f]">
            Local pies.
            <span className="block italic text-tomato">Full hearts.</span>
          </h2>

          <p className="mt-7 max-w-[510px] text-[15px] leading-[1.8] text-[#697079] sm:text-[16px]">
            We bring the neighborhood&apos;s best ovens a little closer to your
            couch. Every order supports a real local shop and the people who make
            it special.
          </p>

          <div className="mt-7 space-y-4">
            <div className="flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-[9px] bg-white text-tomato shadow-[0_3px_12px_rgba(44,30,20,0.08)]">
                <MapPin
                  className="size-5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="text-[14px] font-bold text-[#241711]">
                  Discover your local legends
                </p>
                <p className="mt-1 text-[12px] text-[#77706a]">
                  Independent pizzerias, all in one delicious place.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-[9px] bg-white text-tomato shadow-[0_3px_12px_rgba(44,30,20,0.08)]">
                <ShieldCheck
                  className="size-5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="text-[14px] font-bold text-[#241711]">
                  Order with confidence
                </p>
                <p className="mt-1 text-[12px] text-[#77706a]">
                  Real reviews, clear updates, and no surprises.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/browse-menu"
            className="mt-8 inline-flex items-center gap-3 rounded-[7px] bg-[#21130d] px-6 py-4 text-[14px] font-bold text-white shadow-[0_12px_24px_-16px_rgba(31,20,12,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#352218]"
          >
            Find your new favorite
            <ArrowRight
              className="size-4"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
