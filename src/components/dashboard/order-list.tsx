"use client";

import type { Order } from "@/hooks/use-orders";

export function OrderList({
  orders,
  loading,
  error,
  emptyMessage,
}: {
  orders: Order[];
  loading: boolean;
  error: string;
  emptyMessage: string;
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
          <div>
            <p className="font-bold text-[#241a15]">{order.pizzaName}</p>
            <p className="mt-1 text-sm text-[#6b635c]">
              {order.pizzeria} · Delivery {order.deliveryDate}
            </p>
            <p className="mt-1 text-xs text-[#9c948b]">{order.address}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-[#241a15]">
              ${order.price.toFixed(2)}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#9c948b]">
              {order.status}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
