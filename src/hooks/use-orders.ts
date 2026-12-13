"use client";

import { useEffect, useState } from "react";

export type Order = {
  _id: string;
  pizzaName: string;
  pizzeria: string;
  price: number;
  deliveryDate: string;
  address: string;
  instructions: string;
  status: string;
  createdAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOrder(value: unknown): value is Order {
  return (
    isRecord(value) &&
    typeof value._id === "string" &&
    typeof value.pizzaName === "string" &&
    typeof value.pizzeria === "string" &&
    typeof value.price === "number" &&
    typeof value.deliveryDate === "string" &&
    typeof value.address === "string" &&
    typeof value.instructions === "string" &&
    typeof value.status === "string" &&
    typeof value.createdAt === "string"
  );
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadOrders() {
      try {
        const response = await fetch("http://localhost:8000/orders", {
          credentials: "include",
        });
        if (!response.ok) {
          throw new Error(`Couldn't load orders (${response.status}).`);
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isOrder)) {
          throw new Error("The backend sent an invalid orders list.");
        }

        if (!cancelled) setOrders(data);
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Couldn't load orders.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadOrders();
    return () => {
      cancelled = true;
    };
  }, []);

  return { orders, loading, error };
}
