"use client";

import { Pizza } from "lucide-react";
import type { Order, OrderDecision } from "@/hooks/use-orders";

export function OrderList({
  orders,
  loading,
  error,
  emptyMessage,
  onDecision,
  updatingOrderId,
}: {
  orders: Order[];
  loading: boolean;
  error: string;
  emptyMessage: string;
  onDecision?: (orderId: string, decision: OrderDecision) => void;
  updatingOrderId?: string;
}) {
  if (loading) {
    return (
      <p className="py-8 text-center text-sm text-[#6b635c]">Loading orders…</p>
    );
  }

  if (error) {
    return (
      <p
        role="alert"
        className="py-8 text-center text-sm font-semibold text-[#c2431f]"
      >
        {error}
      </p>
    );
  }

  if (orders.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-[#6b635c]">{emptyMessage}</p>
    );
  }

  return (
    <ul className="divide-y divide-[#efe5d8]">
      {orders.map((order) => (
        <li
          key={order._id}
          className="flex flex-wrap items-start justify-between gap-3 py-4 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f1ece3]">
              {order.image ? (
                // biome-ignore lint/performance/noImgElement: this is a small image already loaded from the menu API
                <img
                  src={order.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <Pizza className="size-6 text-[#c2431f]" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className="font-bold text-[#241a15]">{order.pizzaName}</p>
              <p className="mt-1 text-sm text-[#6b635c]">
                {order.pizzeria} · Delivery {order.deliveryDate}
              </p>
              <p className="mt-1 text-xs text-[#9c948b]">{order.address}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <p className="font-bold text-[#241a15]">
              ${order.price.toFixed(2)}
            </p>
            <span
              className={[
                "rounded-full px-3 py-1 text-xs font-bold",
                order.status.toLowerCase() === "accepted"
                  ? "bg-green-100 text-green-800"
                  : ["rejected", "cancelled"].includes(
                        order.status.toLowerCase(),
                      )
                    ? "bg-[#fbe9e2] text-[#c2431f]"
                    : "bg-[#fdf7f0] text-[#8e6a31]",
              ].join(" ")}
            >
              {order.status}
            </span>
            {onDecision && order.status.toLowerCase() === "pending" ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onDecision(order._id, "Accepted")}
                  disabled={updatingOrderId === order._id}
                  className="rounded-full bg-green-700 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => onDecision(order._id, "Rejected")}
                  disabled={updatingOrderId === order._id}
                  className="rounded-full bg-[#c2431f] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"
                >
                  Reject
                </button>
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
