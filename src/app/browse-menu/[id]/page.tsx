import { Pizza, X } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PizzaDetailsPanel } from "@/components/pizza-details-panel";

// This page always reads live data from the API, so it blocks rendering
// instead of being prerendered (Cache Components / instant-navigation rule).
export const instant = false;

type RawPizza = {
  _id: string;
  name: string;
  category: string;
  price: number;
  pizzeria: string;
  location: string;
  description: string;
  toppings: string[];
  image: string | null;
};

type PizzaDetails = {
  name: string;
  category: string;
  price: number;
  pizzeria: string;
  location: string;
  description: string;
  toppings: string[];
  image: string | null;
};

function toDetails(raw: RawPizza): PizzaDetails {
  return {
    name: raw.name ?? "House special",
    category: raw.category ?? "Pizza",
    price: typeof raw.price === "number" ? raw.price : 0,
    pizzeria: raw.pizzeria ?? "Local pizzeria",
    location: raw.location ?? "",
    description: raw.description ?? "Handmade and baked fresh when you order.",
    toppings: Array.isArray(raw.toppings) ? raw.toppings : [],
    image: raw.image ?? null,
  };
}

/** Same id-based placeholder the menu grid uses, so both screens agree. */
function fallbackRating(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return 4.5 + (hash % 51) / 100;
}

function reviewCount(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 37 + id.charCodeAt(i)) >>> 0;
  }
  return 120 + (hash % 380);
}

export default async function PizzaDetailsPage({
  params,
}: PageProps<"/browse-menu/[id]">) {
  const { id } = await params;

  const res = await fetch(`http://localhost:8000/browse-menu/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  const pizza = toDetails((await res.json()) as RawPizza);
  const rating = fallbackRating(id);
  const reviews = reviewCount(id);
  const priceLabel = pizza.price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#fdf7f0] px-4 py-4 lg:px-6 lg:py-6">
      <div className="mx-auto max-w-5xl rounded-[28px] border border-[#efe5d8] bg-white p-4 shadow-[0_30px_60px_-45px_rgba(20,12,6,0.5)] lg:p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#c2431f] text-white shadow-[0_12px_26px_-14px_rgba(194,67,31,0.95)]">
            <Pizza className="size-6" strokeWidth={2} aria-hidden="true" />
          </span>
          <Link
            href="/browse-menu"
            aria-label="Close and back to menu"
            className="grid size-11 shrink-0 place-items-center rounded-full text-[#241a15] transition-colors hover:bg-[#f6f1e6]"
          >
            <X className="size-6" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-3 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left: heading + hero photo */}
          <div>
            <h1 className="font-display text-3xl leading-tight font-medium text-[#241a15]">
              Your next favorite
            </h1>

            <div className="relative mt-3 aspect-[4/3] max-h-[42vh] overflow-hidden rounded-[24px] bg-[#f7f1e6]">
              {pizza.image ? (
                // biome-ignore lint/performance/noImgElement: menu photo comes from the API as a data URL
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-[#9c948b]">
                  <Pizza
                    className="size-14 text-[#e4572e]/60"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold">No photo yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: details + checkout (with edit / delete) */}
          <PizzaDetailsPanel
            pizza={{
              id,
              name: pizza.name,
              category: pizza.category,
              price: pizza.price,
              pizzeria: pizza.pizzeria,
              location: pizza.location,
              description: pizza.description,
              toppings: pizza.toppings,
              rating,
              reviews,
              priceLabel,
            }}
          />
        </div>
      </div>
    </main>
  );
}
