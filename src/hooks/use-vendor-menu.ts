"use client";

import { useEffect, useState } from "react";
import type { PizzaCard } from "@/components/pizza-card";
import { API_URL } from "@/lib/api";
import { type RawPizza, toCard } from "@/lib/menu";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRawPizza(value: unknown): value is RawPizza {
  return isRecord(value) && typeof value._id === "string";
}

export function useVendorMenu() {
  const [pizzas, setPizzas] = useState<PizzaCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadMenu() {
      try {
        const response = await fetch(`${API_URL}/my-pizzas`, {
          credentials: "include",
        });
        if (!response.ok) {
          throw new Error(`Couldn't load your menu (${response.status}).`);
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isRawPizza)) {
          throw new Error("The backend sent an invalid menu list.");
        }

        if (!cancelled) {
          setPizzas(data.map((pizza, index) => toCard(pizza, index)));
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Couldn't load your menu.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMenu();
    return () => {
      cancelled = true;
    };
  }, []);

  return { pizzas, loading, error };
}
