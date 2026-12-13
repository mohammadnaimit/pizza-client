"use client";

import {
  Loader2,
  MapPin,
  Pencil,
  Save,
  Star,
  Store,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { OrderForm } from "@/components/order-form";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";
import { MENU_CATEGORIES } from "@/lib/menu";

type PanelPizza = {
  id: string;
  name: string;
  category: string;
  price: number;
  pizzeria: string;
  location: string;
  description: string;
  toppings: string[];
  rating: number;
  reviews: number;
  priceLabel: string;
};

const inputClass =
  "mt-2 w-full rounded-xl border bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-[#c2431f] focus:ring-4 focus:ring-[#c2431f]/12";

const labelClass = "text-sm font-semibold text-[#241a15]";

const ghostButton =
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#ddd2c3] px-4 py-2 text-sm font-bold text-[#241a15] transition-colors";

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1.5 text-xs text-[#9c948b]">{hint}</p> : null}
    </div>
  );
}

export function PizzaDetailsPanel({
  pizza,
  onSaved,
  onDeleted,
}: {
  pizza: PanelPizza;
  /** Modal mode: hand the fresh values back to the parent list. */
  onSaved?: (patch: {
    name: string;
    category: string;
    price: number;
    pizzeria: string;
    location: string;
    description: string;
    toppings: string[];
  }) => void;
  /** Modal mode: tell the parent to drop the item and close. */
  onDeleted?: () => void;
}) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const role = (session?.user as { role?: string } | undefined)?.role;
  const canManage = role?.toLowerCase() === "vendor";
  const canOrder = role?.toLowerCase() === "customer";
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [name, setName] = useState(pizza.name);
  const [category, setCategory] = useState(pizza.category);
  const [price, setPrice] = useState(pizza.price.toString());
  const [pizzeria, setPizzeria] = useState(pizza.pizzeria);
  const [location, setLocation] = useState(pizza.location);
  const [description, setDescription] = useState(pizza.description);
  const [toppings, setToppings] = useState(pizza.toppings.join(", "));
  const [confirming, setConfirming] = useState(false);

  // Capture phase so Escape closes this confirm box without also
  // closing the details dialog underneath it.
  useEffect(() => {
    if (!confirming) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setConfirming(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [confirming]);

  const priceValue = Number(price);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError("Give it a name.");
      return;
    }
    if (!Number.isFinite(priceValue) || priceValue <= 0 || priceValue > 999) {
      setError("Enter a price between 0.01 and 999.");
      return;
    }
    if (pizzeria.trim().length < 2) {
      setError("Add the pizzeria name.");
      return;
    }
    if (location.trim().length < 2) {
      setError("Add the location.");
      return;
    }

    setError("");
    setSaving(true);
    try {
      const response = await fetch(
        `${API_URL}/browse-menu/${pizza.id}`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            category,
            price: Math.round(priceValue * 100) / 100,
            pizzeria: pizzeria.trim(),
            location: location.trim(),
            description: description.trim(),
            toppings: toppings
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),
          }),
        },
      );

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setError(
          data?.error ?? `The backend replied ${response.status} — try again.`,
        );
        setSaving(false);
        return;
      }

      toast.add({
        type: "success",
        title: "Menu item updated",
        description: `${name.trim()} is live with your changes.`,
      });
      setEditing(false);
      if (onSaved) {
        onSaved({
          name: name.trim(),
          category,
          price: Math.round(priceValue * 100) / 100,
          pizzeria: pizzeria.trim(),
          location: location.trim(),
          description: description.trim(),
          toppings: toppings
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        });
      } else {
        router.refresh();
      }
    } catch {
      setError(
        "Couldn't reach your backend at localhost:8000 — make sure it's running.",
      );
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setConfirming(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      const response = await fetch(
        `${API_URL}/browse-menu/${pizza.id}`,
        { method: "DELETE", credentials: "include" },
      );

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setError(
          data?.error ?? `The backend replied ${response.status} — try again.`,
        );
        setDeleting(false);
        setConfirming(false);
        return;
      }

      toast.add({
        type: "success",
        title: "Removed from the menu",
        description: `${pizza.name} is no longer listed.`,
      });
      setConfirming(false);
      if (onDeleted) {
        onDeleted();
      } else {
        router.push("/browse-menu");
        router.refresh();
      }
    } catch {
      setError(
        "Couldn't reach your backend at localhost:8000 — make sure it's running.",
      );
      setDeleting(false);
      setConfirming(false);
    }
  };

  if (editing) {
    return (
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-bold tracking-[0.16em] text-[#c2431f] uppercase">
            Editing
          </p>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className={`${ghostButton} hover:border-[#c2431f] hover:text-[#c2431f]`}
          >
            <X className="size-4" aria-hidden="true" />
            Cancel
          </button>
        </div>

        <h2 className="mt-2 font-display text-3xl leading-tight font-medium text-[#241a15]">
          Edit menu item
        </h2>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <Field id="edit-name" label="Name">
            <input
              id="edit-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`${inputClass} h-12`}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="edit-category" label="Category">
              <select
                id="edit-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className={`${inputClass} h-12 cursor-pointer`}
              >
                {MENU_CATEGORIES.includes(
                  category as (typeof MENU_CATEGORIES)[number],
                ) ? null : (
                  <option value={category}>{category}</option>
                )}
                {MENU_CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="edit-price" label="Price (USD)">
              <input
                id="edit-price"
                type="number"
                min="0.01"
                max="999"
                step="0.01"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className={`${inputClass} h-12`}
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="edit-pizzeria" label="Pizzeria">
              <input
                id="edit-pizzeria"
                type="text"
                value={pizzeria}
                onChange={(event) => setPizzeria(event.target.value)}
                className={`${inputClass} h-12`}
              />
            </Field>

            <Field id="edit-location" label="Location">
              <input
                id="edit-location"
                type="text"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className={`${inputClass} h-12`}
              />
            </Field>
          </div>

          <Field id="edit-description" label="Description">
            <textarea
              id="edit-description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className={`${inputClass} resize-y py-3`}
            />
          </Field>

          <Field
            id="edit-toppings"
            label="Toppings"
            hint="Separate with commas."
          >
            <input
              id="edit-toppings"
              type="text"
              value={toppings}
              onChange={(event) => setToppings(event.target.value)}
              placeholder="pepperoni, chili oil, olives"
              className={`${inputClass} h-12`}
            />
          </Field>

          {error ? (
            <p
              role="alert"
              className="rounded-xl bg-[#fbe9e2] px-4 py-3 text-sm font-semibold text-[#c2431f]"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={saving}
            className="flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-[#c2431f] text-base font-bold text-white shadow-[0_18px_34px_-20px_rgba(194,67,31,0.95)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {saving ? (
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <Save className="size-5" aria-hidden="true" />
                Save changes
              </>
            )}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-bold tracking-[0.16em] text-[#c2431f] uppercase">
          {pizza.category}
        </p>
        {canManage ? (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setEditing(true)}
              className={`${ghostButton} hover:border-[#c2431f] hover:text-[#c2431f]`}
            >
              <Pencil className="size-4" aria-hidden="true" />
              Edit
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className={`${ghostButton} border-[#eccfc4] text-[#c2431f] hover:border-[#c2431f] hover:bg-[#fbe9e2] disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {deleting ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Trash2 className="size-4" aria-hidden="true" />
              )}
              Delete
            </button>
          </div>
        ) : null}
      </div>

      <h2 className="mt-1.5 font-display text-4xl leading-[1.05] font-medium text-[#241a15] break-words">
        {pizza.name}
      </h2>

      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-sm">
        <span className="flex items-center gap-0.5" aria-hidden="true">
          {["s1", "s2", "s3", "s4", "s5"].map((star, index) => (
            <Star
              key={star}
              className={
                index < Math.floor(pizza.rating)
                  ? "size-4 fill-[#e4572e] text-[#e4572e]"
                  : "size-4 text-[#e0d5c8]"
              }
            />
          ))}
        </span>
        <span className="font-bold text-[#241a15]">
          {pizza.rating.toFixed(1)}
        </span>
        <span className="text-[#9c948b]">
          <span className="sr-only">{pizza.reviews} </span>
          {pizza.reviews}+ local love notes
        </span>
      </div>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6b635c]">
        {pizza.description}
      </p>

      <div className="mt-3.5 space-y-2">
        <p className="flex items-center gap-2.5 text-[15px] text-[#241a15]">
          <MapPin className="size-4.5 text-[#c2431f]" aria-hidden="true" />
          {pizza.location || "Neighborhood, city"}
        </p>
        <p className="flex items-center gap-2.5 text-[15px] text-[#241a15]">
          <Store className="size-4.5 text-[#c2431f]" aria-hidden="true" />
          {pizza.pizzeria}
        </p>
      </div>

      <div className="mt-5 border-t border-[#efe5d8]" />

      <p className="mt-4 flex flex-wrap items-baseline gap-3">
        <span className="font-display text-2xl font-semibold text-[#241a15]">
          ${pizza.priceLabel}
        </span>
        <span className="text-sm text-[#9c948b]">· made fresh to order</span>
      </p>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-[#fbe9e2] px-4 py-3 text-sm font-semibold text-[#c2431f]"
        >
          {error}
        </p>
      ) : null}

      {canOrder ? (
        <OrderForm pizzaId={pizza.id} priceLabel={pizza.priceLabel} />
      ) : null}

      {confirming ? (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 px-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-[#241a15] shadow-[0_30px_70px_-25px_rgba(20,12,6,0.75)]">
            <span className="grid size-11 place-items-center rounded-full bg-[#fbe9e2]">
              <Trash2 className="size-5 text-[#c2431f]" aria-hidden="true" />
            </span>

            <h3
              id="delete-dialog-title"
              className="mt-4 font-display text-xl leading-snug font-semibold"
            >
              Delete this menu item?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6b635c]">
              <span className="font-bold text-[#241a15]">{pizza.name}</span>{" "}
              will be removed for good. This can&apos;t be undone.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                disabled={deleting}
                className="flex-1 rounded-xl border border-[#ddd2c3] py-3 text-sm font-bold text-[#241a15] transition-colors hover:border-[#c2431f] hover:text-[#c2431f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c2431f] py-3 text-sm font-bold text-white shadow-[0_14px_28px_-16px_rgba(194,67,31,0.95)] transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {deleting ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <>
                    <Trash2 className="size-4" aria-hidden="true" />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
