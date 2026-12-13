"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  type PizzaCard,
  PizzaCardView,
  SkeletonCard,
} from "@/components/pizza-card";
import { API_URL } from "@/lib/api";
import { type RawPizza, toCard } from "@/lib/menu";

const SKELETON_KEYS = [
  "preview-1",
  "preview-2",
  "preview-3",
  "preview-4",
  "preview-5",
  "preview-6",
];

/** Home page preview: displays up to six menu cards. */
export function MenuPreview() {
  const [items, setItems] = useState<PizzaCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const response = await fetch(
          `${API_URL}/browse-menu?limit=6`,
          { cache: "no-store" },
        );
        if (!response.ok) throw new Error(`Backend replied ${response.status}`);
        const data = (await response.json()) as RawPizza[];
        if (!cancelled && Array.isArray(data)) {
          setItems(data.slice(0, 6).map(toCard));
        }
      } catch {
        // Quiet by design — the rest of the home page works without it.
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loading && items.length === 0) return null;

  return (
    <section id="menu" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-tomato uppercase sm:text-xs">
              <span aria-hidden="true" className="h-px w-8 bg-tomato sm:w-10" />
              The neighborhood favorites
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.06] font-medium text-ember-950">
              Really good things
              <span className="block italic text-tomato">
                happening near you.
              </span>
            </h2>
          </div>

          <Link
            href="/browse-menu"
            className="group inline-flex items-center gap-2 text-sm font-bold text-tomato transition-colors hover:text-[#c2431f] sm:text-base"
          >
            See the whole menu
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? SKELETON_KEYS.map((key) => <SkeletonCard key={key} />)
            : items.map((pizza) => (
                <PizzaCardView key={pizza.id} pizza={pizza} />
              ))}
        </div>
      </div>
    </section>
  );
}
