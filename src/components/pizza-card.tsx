import { ArrowRight, Heart, MapPin, Pizza, Star } from "lucide-react";
import Link from "next/link";

export type PizzaCard = {
  id: string;
  name: string;
  category: string;
  price: number;
  pizzeria: string;
  location: string;
  rating: number;
  description: string;
  toppings: string[];
  image: string | null;
  images: string[];
};

export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#efe5d8] bg-white shadow-[0_1px_2px_rgba(20,12,6,0.04)]">
      <div className="aspect-[3/2] animate-pulse bg-[#f1ece3]" />
      <div className="space-y-3 p-6">
        <div className="h-7 w-2/3 animate-pulse rounded bg-[#f1ece3]" />
        <div className="h-9 w-full animate-pulse rounded bg-[#f1ece3]" />
        <div className="h-px w-full animate-pulse rounded bg-[#f1ece3]" />
        <div className="h-5 w-1/3 animate-pulse rounded bg-[#f1ece3]" />
      </div>
    </div>
  );
}

export function PizzaCardView({
  pizza,
  onOpen,
}: {
  pizza: PizzaCard;
  onOpen?: () => void;
}) {
  const initial =
    pizza.pizzeria.trim().charAt(0).toUpperCase() ||
    pizza.name.charAt(0).toUpperCase() ||
    "P";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#efe5d8] bg-white shadow-[0_1px_2px_rgba(20,12,6,0.04)] transition-shadow hover:shadow-[0_16px_32px_-22px_rgba(20,12,6,0.45)]">
      {/* Whole-card opener; sits under the heart so the heart stays independent. */}
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View details for ${pizza.name}`}
          className="absolute inset-0 z-10 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#c2431f] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        />
      ) : (
        <Link
          href={`/browse-menu/${pizza.id}`}
          aria-label={`View details for ${pizza.name}`}
          className="absolute inset-0 z-10 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#c2431f] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        />
      )}

      <div className="relative aspect-[3/2] overflow-hidden bg-[#f1ece3]">
        {pizza.image ? (
          // biome-ignore lint/performance/noImgElement: menu photo comes from the API as a data URL
          <img
            src={pizza.image}
            alt={pizza.name}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#9c948b]">
            <Pizza className="size-8 text-[#e4572e]/70" aria-hidden="true" />
            <p className="text-xs font-semibold">No photo yet</p>
          </div>
        )}

        {/* Decorative only — sits above the card link so clicks land here
            and nothing happens (no save, no navigation). */}
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 z-20 grid size-10 place-items-center rounded-full bg-white shadow-[0_6px_16px_-10px_rgba(20,12,6,0.6)]"
        >
          <Heart className="size-5 text-[#3a2c25]" strokeWidth={1.75} />
        </span>

        <span className="absolute bottom-4 left-5 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-[#241a15] shadow-[0_4px_12px_-6px_rgba(20,12,6,0.5)]">
          {pizza.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl leading-tight font-semibold break-words">
            {pizza.name}
          </h3>
          <p className="shrink-0 font-display text-lg font-semibold text-[#c2431f]">
            ${pizza.price.toFixed(2)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f8dcc9] text-sm font-black text-[#3a2c25]">
              {initial}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">
                {pizza.pizzeria || "Local pizzeria"}
              </span>
              {pizza.location ? (
                <span className="mt-0.5 flex items-center gap-1 text-xs text-[#6b635c]">
                  <MapPin className="size-3" aria-hidden="true" />
                  <span className="truncate">{pizza.location}</span>
                </span>
              ) : null}
            </span>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#241a15]">
            <Star
              className="size-3.5 fill-[#e4572e] text-[#e4572e]"
              aria-hidden="true"
            />
            {pizza.rating.toFixed(1)}
            <span className="sr-only"> out of 5</span>
          </span>
        </div>

        <div className="mt-auto pt-5">
          <div className="border-t border-[#efe5d8]" />
          <div className="mt-4 flex items-center justify-between text-sm font-bold text-[#c2431f]">
            View details
            <ArrowRight className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </article>
  );
}
