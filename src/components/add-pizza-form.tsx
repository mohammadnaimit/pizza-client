"use client";

import {
  ArrowRight,
  Check,
  ImagePlus,
  Loader2,
  MapPin,
  Pizza,
  Star,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import { API_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { MENU_CATEGORIES, type MenuCategory } from "@/lib/menu";

type Status = "idle" | "saving" | "saved";
const MAX_PHOTO_COUNT = 5;

const inputBase =
  "mt-2 h-11 w-full rounded-lg border bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15";

function fieldClass(hasError: boolean) {
  return hasError
    ? `${inputBase} border-[#c2431f]`
    : `${inputBase} border-[#e7ded0]`;
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#241a15]">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-semibold text-[#c2431f]">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-[#9c948b]">{hint}</p>
      ) : null}
    </div>
  );
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}

/** Shrink the photo in the browser so the payload stays small. */
async function downscaleImage(file: File): Promise<string> {
  const dataUrl = await readFileAsDataUrl(file);
  const element = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load that image."));
    image.src = dataUrl;
  });

  const maxWidth = 900;
  const scale = Math.min(1, maxWidth / element.width);
  const width = Math.max(1, Math.round(element.width * scale));
  const height = Math.max(1, Math.round(element.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return dataUrl;

  context.drawImage(element, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

export function AddPizzaForm() {
  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [category, setCategory] = useState<MenuCategory>(MENU_CATEGORIES[0]);
  const [price, setPrice] = useState("");
  const [pizzeria, setPizzeria] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [toppings, setToppings] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const ownerName = session?.user?.name || "";

  useEffect(() => {
    if (!pizzeria && ownerName) setPizzeria(ownerName);
  }, [pizzeria, ownerName]);

  const priceValue = Number(price);
  const showPrice =
    Number.isFinite(priceValue) && priceValue > 0
      ? priceValue.toFixed(2)
      : "0.00";

  const handlePhotos = async (fileList: FileList | null) => {
    const files = Array.from(fileList ?? []);
    if (files.length === 0) return;
    setServerError("");
    if (files.length > MAX_PHOTO_COUNT) {
      setErrors((current) => ({
        ...current,
        photo: `Choose up to ${MAX_PHOTO_COUNT} photos.`,
      }));
      return;
    }
    if (files.some((file) => !file.type.startsWith("image/"))) {
      setErrors((current) => ({
        ...current,
        photo: "Please choose image files only.",
      }));
      return;
    }
    if (files.some((file) => file.size > 12 * 1024 * 1024)) {
      setErrors((current) => ({
        ...current,
        photo: "A photo is over 12MB — pick smaller files.",
      }));
      return;
    }

    try {
      const nextImages: string[] = [];
      for (const file of files) {
        nextImages.push(await downscaleImage(file));
      }
      setImages(nextImages);
      setErrors((current) => {
        const { photo: _photo, ...rest } = current;
        return rest;
      });
    } catch {
      setErrors((current) => ({
        ...current,
        photo: "Couldn't read that photo — try another one.",
      }));
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Give your pizza a name.";
    if (
      !price ||
      !Number.isFinite(priceValue) ||
      priceValue <= 0 ||
      priceValue > 999
    ) {
      next.price = "Enter a price between 0.01 and 999.";
    }
    if (pizzeria.trim().length < 2) next.pizzeria = "Add your pizzeria name.";
    if (location.trim().length < 2)
      next.location = "Add your neighborhood or city.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError("");
    if (!validate()) return;

    setStatus("saving");
    try {
      const response = await fetch(`${API_URL}/add-pizza`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          category,
          price: priceValue,
          pizzeria: pizzeria.trim(),
          location: location.trim(),
          description: description.trim(),
          toppings: toppings
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
          image: images[0] ?? null,
          images,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setServerError(
          data?.error ??
            `The backend replied ${response.status} — check the server logs.`,
        );
        setStatus("idle");
        return;
      }

      setStatus("saved");
      toast.add({
        type: "success",
        title: "Added to the menu",
        description: `${name.trim()} is live on your menu.`,
      });
    } catch {
      setServerError(
        "Couldn't reach your backend at localhost:8000 — make sure it's running and allows CORS.",
      );
      setStatus("idle");
    }
  };

  const resetForm = () => {
    setName("");
    setCategory(MENU_CATEGORIES[0]);
    setPrice("");
    setLocation("");
    setDescription("");
    setToppings("");
    setImages([]);
    setErrors({});
    setServerError("");
    setStatus("idle");
  };

  const initial = (pizzeria || session?.user?.email || "P")
    .charAt(0)
    .toUpperCase();

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
      {/* ── Form ─────────────────────────────── */}
      <section className="rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] sm:p-8">
        {!isPending && !session ? (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#f3d9cc] bg-[#fbe9e2] px-4 py-3">
            <p className="text-sm text-[#6b635c]">
              You need an account to publish a pizza.
            </p>
            <Link
              href="/signin"
              className="text-sm font-bold text-[#c2431f] underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </div>
        ) : null}

        {status === "saved" ? (
          <div className="flex flex-col items-center py-10 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-[#fbe9e2]">
              <Check className="size-7 text-[#c2431f]" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold">
              It&apos;s on the menu.
            </h2>
            <p className="mt-2 text-sm text-[#6b635c]">
              {name.trim()} is live and ready to be ordered.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-[#e7ded0] bg-white px-5 py-3 text-sm font-bold text-[#241a15] transition-colors hover:bg-[#f6f1e8]"
              >
                Add another
              </button>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-xl bg-[#c2431f] px-5 py-3 text-sm font-bold text-[#fdf5e9] transition-colors hover:bg-[#a34127]"
              >
                Go to dashboard
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="pizza-name" label="Pizza name" error={errors.name}>
                  <input
                    id="pizza-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="The Margherita"
                    className={fieldClass(Boolean(errors.name))}
                  />
                </Field>
              </div>

              <Field id="pizza-category" label="Category">
                <select
                  id="pizza-category"
                  name="category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as MenuCategory)
                  }
                  className={`${fieldClass(false)} cursor-pointer`}
                >
                  {MENU_CATEGORIES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="pizza-price"
                label="Price"
                error={errors.price}
                hint="In US dollars."
              >
                <input
                  id="pizza-price"
                  name="price"
                  type="number"
                  min="0.01"
                  max="999"
                  step="0.01"
                  inputMode="decimal"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  placeholder="14.00"
                  className={fieldClass(Boolean(errors.price))}
                />
              </Field>

              <Field
                id="pizza-pizzeria"
                label="Pizzeria"
                error={errors.pizzeria}
              >
                <input
                  id="pizza-pizzeria"
                  name="pizzeria"
                  type="text"
                  value={pizzeria}
                  onChange={(event) => setPizzeria(event.target.value)}
                  placeholder="North &amp; Dough"
                  className={fieldClass(Boolean(errors.pizzeria))}
                />
              </Field>

              <Field
                id="pizza-location"
                label="Location"
                error={errors.location}
                hint="Neighborhood, city."
              >
                <input
                  id="pizza-location"
                  name="location"
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Queens, NY"
                  className={fieldClass(Boolean(errors.location))}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field
                  id="pizza-description"
                  label="Description"
                  hint="San Marzano tomatoes, fior di latte, fresh basil."
                >
                  <textarea
                    id="pizza-description"
                    name="description"
                    rows={3}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="What makes this one special?"
                    className={`${fieldClass(false)} h-auto resize-y py-3`}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field
                  id="pizza-toppings"
                  label="Toppings"
                  hint="Separate with commas — pepperoni, chili oil, olives."
                >
                  <input
                    id="pizza-toppings"
                    name="toppings"
                    type="text"
                    value={toppings}
                    onChange={(event) => setToppings(event.target.value)}
                    placeholder="Pepperoni, chili oil, basil"
                    className={fieldClass(false)}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field
                  id="pizza-photo"
                  label="Photo"
                  error={errors.photo}
                  hint={`Choose up to ${MAX_PHOTO_COUNT} photos. We shrink them in your browser before uploading.`}
                >
                  <label
                    htmlFor="pizza-photo"
                    className="mt-2 flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-[#e7ded0] bg-[#fdfaf6] px-4 py-4 transition-colors hover:border-tomato/60"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fbe9e2]">
                      <ImagePlus
                        className="size-5 text-[#c2431f]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-[#241a15]">
                        {images.length
                          ? `Change photos (${images.length}/${MAX_PHOTO_COUNT})`
                          : "Upload photos"}
                      </span>
                      <span className="block truncate text-xs text-[#6b635c]">
                        JPG or PNG, up to 12MB each.
                      </span>
                    </span>
                    <input
                      id="pizza-photo"
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(event) => {
                        const files = event.currentTarget.files;
                        event.currentTarget.value = "";
                        handlePhotos(files);
                      }}
                    />
                  </label>
                  {images.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-3">
                      {images.map((image, index) => (
                        <div
                          key={`${index}-${image.slice(0, 32)}`}
                          className="relative size-20 overflow-hidden rounded-xl border border-[#efe5d8]"
                        >
                          {/* biome-ignore lint/performance/noImgElement: uploaded photo is a local data URL */}
                          <img
                            src={image}
                            alt={`Selected pizza ${index + 1}`}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            aria-label={`Remove photo ${index + 1}`}
                            onClick={() =>
                              setImages((current) =>
                                current.filter(
                                  (_, photoIndex) => photoIndex !== index,
                                ),
                              )
                            }
                            className="absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-white/95 text-[#6b635c] shadow-sm transition-colors hover:text-[#c2431f]"
                          >
                            <X className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </Field>
              </div>
            </div>

            {serverError ? (
              <p className="rounded-xl border border-[#f3d9cc] bg-[#fbe9e2] px-4 py-3 text-sm font-semibold text-[#a34127]">
                {serverError}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "saving"}
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#c2431f] px-6 text-sm font-bold text-[#fdf5e9] shadow-[0_16px_32px_-18px_rgba(194,67,31,0.9)] transition-colors hover:bg-[#a34127] disabled:opacity-60"
              >
                {status === "saving" ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    Adding…
                  </>
                ) : (
                  <>
                    Add to menu
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="h-12 rounded-xl px-5 text-sm font-bold text-[#6b635c] transition-colors hover:bg-[#f5ede1] hover:text-[#241a15]"
              >
                Clear form
              </button>
            </div>
          </form>
        )}
      </section>

      {/* ── Live preview ─────────────────────── */}
      <aside className="lg:sticky lg:top-[96px] lg:self-start">
        <p className="text-xs font-black tracking-[0.18em] text-[#c2431f] uppercase">
          Live preview
        </p>
        <h2 className="mt-2.5 font-display text-2xl font-semibold">
          This is how it shows up.
        </h2>
        <p className="mt-1.5 text-sm text-[#6b635c]">
          Customers see this card on the menu.
        </p>

        <article className="mt-5 overflow-hidden rounded-2xl border border-[#efe5d8] bg-white shadow-[0_1px_2px_rgba(20,12,6,0.04)]">
          <div className="relative h-56 bg-[#f1ece3] sm:h-64">
            {images[0] ? (
              // biome-ignore lint/performance/noImgElement: the photo is a local data URL
              <img
                src={images[0]}
                alt={name.trim() || "Pizza preview"}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-[#9c948b]">
                <Pizza
                  className="size-8 text-[#e4572e]/70"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold">Your photo goes here</p>
              </div>
            )}
            <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#241a15] shadow-[0_4px_12px_-6px_rgba(20,12,6,0.5)]">
              {category}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl leading-tight font-semibold break-words">
                {name.trim() || "Your pizza name"}
              </h3>
              <p className="shrink-0 font-display text-xl font-semibold text-[#c2431f]">
                ${showPrice}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f8dcc9] text-sm font-black text-[#a34127]">
                  {initial}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">
                    {pizzeria.trim() || "Your pizzeria"}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs text-[#6b635c]">
                    <MapPin className="size-3" aria-hidden="true" />
                    <span className="truncate">
                      {location.trim() || "Your city"}
                    </span>
                  </span>
                </span>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#241a15]">
                <Star
                  className="size-3.5 fill-[#f7b32b] text-[#f7b32b]"
                  aria-hidden="true"
                />
                New
              </span>
            </div>

            {description.trim() ? (
              <p className="mt-4 line-clamp-2 text-sm text-[#6b635c]">
                {description.trim()}
              </p>
            ) : null}

            <div className="mt-4 border-t border-[#efe5d8]" />

            <div className="mt-4 flex items-center justify-between text-sm font-bold text-[#c2431f]">
              View details
              <ArrowRight className="size-4" aria-hidden="true" />
            </div>
          </div>
        </article>
      </aside>
    </div>
  );
}
