"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { API_URL } from "@/lib/api";
import { toast } from "@/components/ui/toast";

const fieldClass =
  "mt-2 w-full rounded-xl border bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-[#c2431f] focus:ring-4 focus:ring-[#c2431f]/12";

export function OrderForm({
  pizzaId,
  priceLabel,
}: {
  pizzaId: string;
  priceLabel: string;
}) {
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date) {
      setError("Pick a delivery date.");
      return;
    }
    if (address.trim().length < 5) {
      setError("Add your full delivery address.");
      return;
    }

    setError("");
    setSending(true);

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pizzaId,
          deliveryDate: date,
          address: address.trim(),
          instructions: instructions.trim(),
        }),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setError(
          result?.error ??
            `The backend replied ${response.status} — try again.`,
        );
        return;
      }

      toast.add({
        type: "success",
        title: "Order placed",
        description: "Your order was saved. Payment is not processed online.",
      });
    } catch {
      setError(
        "Couldn't reach your backend at localhost:8000 — make sure it's running.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <label
        htmlFor="delivery-date"
        className="text-sm font-semibold text-[#241a15]"
      >
        Delivery date
      </label>
      <input
        id="delivery-date"
        type="date"
        min={new Date().toISOString().slice(0, 10)}
        value={date}
        onChange={(event) => setDate(event.target.value)}
        className={`${fieldClass} h-11`}
      />

      <label
        htmlFor="delivery-address"
        className="mt-3.5 block text-sm font-semibold text-[#241a15]"
      >
        Delivery address
      </label>
      <input
        id="delivery-address"
        type="text"
        value={address}
        onChange={(event) => setAddress(event.target.value)}
        placeholder="Street, apartment, city"
        className={`${fieldClass} h-11`}
      />

      <label
        htmlFor="special-instructions"
        className="mt-3.5 block text-sm font-semibold text-[#241a15]"
      >
        Special instructions
      </label>
      <p className="mt-0.5 text-xs text-[#9c948b]">optional</p>
      <textarea
        id="special-instructions"
        rows={2}
        value={instructions}
        onChange={(event) => setInstructions(event.target.value)}
        placeholder="Extra crispy, please..."
        className={`${fieldClass} resize-y py-3`}
      />

      {error ? (
        <p className="mt-3 text-sm font-semibold text-[#c2431f]">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="mt-4 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#c2431f] text-base font-bold text-white shadow-[0_18px_34px_-20px_rgba(194,67,31,0.95)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sending ? (
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <>
            Place order · ${priceLabel}
            <ArrowRight className="size-5" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="mt-2 text-center text-xs text-[#9c948b]">
        Your order is saved to your account. Online payment is not available.
      </p>
    </form>
  );
}
