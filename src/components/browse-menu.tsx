"use client";

import {
  ChevronDown,
  Loader2,
  MapPin,
  Pizza,
  RefreshCw,
  Search,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  type PizzaCard,
  PizzaCardView,
  SkeletonCard,
} from "@/components/pizza-card";
import { PizzaDetailsDialog } from "@/components/pizza-details-dialog";
import { API_URL } from "@/lib/api";
import { MENU_CATEGORIES, type RawPizza, toCard } from "@/lib/menu";

const SKELETON_KEYS = [
  "skeleton-1",
  "skeleton-2",
  "skeleton-3",
  "skeleton-4",
  "skeleton-5",
  "skeleton-6",
  "skeleton-7",
  "skeleton-8",
];

type SortKey = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const ALL_LOCATIONS = "all";

export function BrowseMenu() {
  const [items, setItems] = useState<PizzaCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [location, setLocation] = useState<string>(ALL_LOCATIONS);
  const [sort, setSort] = useState<SortKey>("featured");
  const [activeId, setActiveId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/browse-menu`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`The backend replied ${response.status}.`);
      }
      const data = (await response.json()) as RawPizza[];
      if (!Array.isArray(data)) throw new Error("Unexpected response shape.");
      setItems(data.map(toCard));
    } catch {
      setError(
        "Couldn't reach your backend at localhost:8000 — make sure it's running.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Deep links: /browse-menu?category=Meat%20Lovers pre-selects the chip
  // (home page category cards use this). Read from the URL on mount so
  // no Suspense boundary is needed around the page.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("category");
    if (wanted && (["All", ...MENU_CATEGORIES] as string[]).includes(wanted)) {
      setCategory(wanted);
    }
  }, []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = items.filter((pizza) => {
      if (category !== "All" && pizza.category !== category) return false;
      if (
        location !== ALL_LOCATIONS &&
        !pizza.location.toLowerCase().includes(location.toLowerCase())
      ) {
        return false;
      }
      if (!needle) return true;
      return (
        pizza.name.toLowerCase().includes(needle) ||
        pizza.pizzeria.toLowerCase().includes(needle) ||
        pizza.location.toLowerCase().includes(needle) ||
        pizza.toppings.some((topping) => topping.toLowerCase().includes(needle))
      );
    });

    if (sort === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [items, query, category, location, sort]);

  const filters = ["All", ...MENU_CATEGORIES];

  /** Every location that actually appears on a card, so the filter suggests real places. */
  const locationOptions = useMemo(() => {
    const seen = new Set<string>();
    for (const pizza of items) {
      const name = pizza.location.trim();
      if (name) seen.add(name);
    }
    return Array.from(seen).sort((a, b) => a.localeCompare(b));
  }, [items]);

  // A selection that no longer exists (refreshed data, deleted pizza) falls back.
  useEffect(() => {
    if (location === ALL_LOCATIONS) return;
    if (!locationOptions.includes(location)) setLocation(ALL_LOCATIONS);
  }, [locationOptions, location]);

  const activePizza = activeId
    ? (items.find((pizza) => pizza.id === activeId) ?? null)
    : null;

  return (
    <div>
      {/* ── Search + filters ───────────────── */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#9c948b]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pizzas, pizzerias, toppings…"
            className="h-12 w-full rounded-xl border border-[#e7ded0] bg-white pr-4 pl-11 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {filters.map((option) => {
              const active = category === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  className={
                    active
                      ? "rounded-full bg-[#c2431f] px-4 py-2 text-xs font-bold text-[#fdf5e9] transition-colors"
                      : "rounded-full border border-[#e7ded0] bg-white px-4 py-2 text-xs font-bold text-[#6b635c] transition-colors hover:border-[#c2431f]/40 hover:text-[#c2431f]"
                  }
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* ── Location filter ── */}
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#6b635c]"
                aria-hidden="true"
              />
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                aria-label="Filter by location"
                className="h-11 cursor-pointer appearance-none rounded-xl border border-[#e7ded0] bg-white pr-9 pl-9 text-sm font-medium text-[#241a15] shadow-[0_1px_2px_rgba(20,12,6,0.04)] outline-none transition-shadow focus:border-[#c2431f] focus:ring-4 focus:ring-[#c2431f]/15"
              >
                <option value={ALL_LOCATIONS}>All locations</option>
                {locationOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#6b635c]"
                aria-hidden="true"
              />
            </div>

            {/* ── Sort ── */}
            <div className="relative">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                aria-label="Sort the menu"
                className="h-11 cursor-pointer appearance-none rounded-xl border border-[#e7ded0] bg-white pr-9 pl-4 text-sm font-medium text-[#241a15] shadow-[0_1px_2px_rgba(20,12,6,0.04)] outline-none transition-shadow focus:border-[#c2431f] focus:ring-4 focus:ring-[#c2431f]/15"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#6b635c]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Results ────────────────────────── */}
      <div className="mt-6 flex items-center justify-between gap-4">
        {loading ? (
          <p className="text-sm font-semibold text-[#6b635c]">
            Loading the menu…
          </p>
        ) : (
          <h2 className="font-display text-2xl font-semibold text-[#241a15] sm:text-[28px]">
            {visible.length} delicious {visible.length === 1 ? "find" : "finds"}
          </h2>
        )}
        {!loading && !error && visible.length > 0 ? (
          <p className="hidden flex-1 text-center text-sm text-[#6b635c] sm:block">
            Made by your neighborhood pizzerias
          </p>
        ) : null}
        {!loading && !error && items.length > 0 ? (
          <button
            type="button"
            onClick={load}
            className="flex items-center gap-1.5 text-sm font-bold text-[#c2431f] transition-colors hover:text-[#a34127]"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Refresh
          </button>
        ) : null}
      </div>

      {loading ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKELETON_KEYS.map((key) => (
            <SkeletonCard key={key} />
          ))}
        </div>
      ) : error ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-[#efe5d8] bg-white px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-[#fbe9e2]">
            <Pizza className="size-7 text-[#c2431f]" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-semibold">
            The oven is offline.
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#6b635c]">{error}</p>
          <button
            type="button"
            onClick={load}
            className="mt-6 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#c2431f] px-6 text-sm font-bold text-[#fdf5e9] transition-colors hover:bg-[#a34127]"
          >
            <Loader2 className="size-4" aria-hidden="true" />
            Try again
          </button>
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-[#efe5d8] bg-white px-6 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-[#fbe9e2]">
            <Pizza className="size-7 text-[#c2431f]" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-semibold">
            {items.length === 0 ? "The menu is empty." : "Nothing matches."}
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#6b635c]">
            {items.length === 0
              ? "Add the first pizza and it will show up right here."
              : "Try a different search, category, or location."}
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((pizza) => (
            <PizzaCardView
              key={pizza.id}
              pizza={pizza}
              onOpen={() => setActiveId(pizza.id)}
            />
          ))}
        </div>
      )}

      {activePizza ? (
        <PizzaDetailsDialog
          pizza={activePizza}
          onClose={() => setActiveId(null)}
          onSaved={(id, patch) =>
            setItems((current) =>
              current.map((item) =>
                item.id === id ? { ...item, ...patch } : item,
              ),
            )
          }
          onDeleted={(id) => {
            setItems((current) => current.filter((item) => item.id !== id));
            setActiveId(null);
          }}
        />
      ) : null}
    </div>
  );
}
