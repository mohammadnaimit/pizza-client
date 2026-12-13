"use client";

import { Pizza, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { PizzaCard } from "@/components/pizza-card";
import { PizzaDetailsPanel } from "@/components/pizza-details-panel";

/** Same id-based counts the details route uses, so both screens agree. */
function reviewCount(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 37 + id.charCodeAt(i)) >>> 0;
  }
  return 120 + (hash % 380);
}

type SavedPatch = {
  name: string;
  category: string;
  price: number;
  pizzeria: string;
  location: string;
  description: string;
  toppings: string[];
};

/**
 * Floating details dialog opened from a menu card — the page behind it
 * stays put, the panel scrolls inside its own box.
 */
export function PizzaDetailsDialog({
  pizza,
  onClose,
  onSaved,
  onDeleted,
}: {
  pizza: PizzaCard;
  onClose: () => void;
  onSaved: (id: string, patch: SavedPatch) => void;
  onDeleted: (id: string) => void;
}) {
  // Bumped after every save so the panel remounts with fresh values.
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const priceLabel = pizza.price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${pizza.name} details`}
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/45"
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: clicking the backdrop closes the dialog */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard users close with the X button */}
      <div
        className="flex min-h-full items-center justify-center px-3 py-6 sm:px-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="relative w-full max-w-4xl rounded-[28px] bg-[#fdfaf4] p-4 text-[#241a15] shadow-[0_40px_90px_-30px_rgba(20,12,6,0.8)] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#c2431f] text-white shadow-[0_12px_26px_-14px_rgba(194,67,31,0.95)]">
              <Pizza className="size-5.5" strokeWidth={2} aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="grid size-10 shrink-0 place-items-center rounded-full text-[#241a15] transition-colors hover:bg-[#241a15]/6"
            >
              <X className="size-5.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Left: heading + hero photo */}
            <div>
              <h2 className="font-display text-3xl leading-tight font-medium">
                Your next favorite
              </h2>

              <div className="relative mt-3 aspect-[4/5] overflow-hidden rounded-[24px] bg-[#f7f1e6]">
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
              key={`${pizza.id}-${revision}`}
              pizza={{
                id: pizza.id,
                name: pizza.name,
                category: pizza.category,
                price: pizza.price,
                pizzeria: pizza.pizzeria,
                location: pizza.location,
                description: pizza.description,
                toppings: pizza.toppings,
                rating: pizza.rating,
                reviews: reviewCount(pizza.id),
                priceLabel,
              }}
              onSaved={(patch) => {
                onSaved(pizza.id, patch);
                setRevision((value) => value + 1);
              }}
              onDeleted={() => onDeleted(pizza.id)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
