import type { PizzaCard } from "@/components/pizza-card";

/**
 * Every bucket the app knows about. The add-pizza dropdown, the
 * browse-menu filter chips, and the home page category cards all
 * read from this one list so they always agree.
 */
export const MENU_CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty & Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

/** Shape the menu API actually returns — every field is optional. */
export type RawPizza = {
  _id?: string;
  name?: string;
  category?: string;
  price?: number | string;
  pizzeria?: string;
  location?: string;
  rating?: number | string;
  description?: string;
  toppings?: string[];
  image?: string | null;
  images?: string[] | null;
};

/**
 * The API doesn't send ratings yet, so each card gets a stable
 * pseudo-rating derived from its id — the same pizza always shows
 * the same number. Uses `raw.rating` as soon as the backend sends it.
 */
export function fallbackRating(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return 4.5 + (hash % 51) / 100;
}

/** Normalizes one API row into the card shape used across the app. */
export function toCard(raw: RawPizza, index: number): PizzaCard {
  const price = Number(raw.price);
  const id = raw._id ?? String(index);
  const rating = Number(raw.rating);
  const imageList = Array.isArray(raw.images)
    ? raw.images.filter(
        (image): image is string => typeof image === "string" && Boolean(image),
      )
    : [];
  const legacyImage =
    typeof raw.image === "string" && raw.image ? raw.image : null;
  const images =
    imageList.length > 0 ? imageList : legacyImage ? [legacyImage] : [];
  return {
    id,
    name: typeof raw.name === "string" ? raw.name : "Untitled pizza",
    category:
      typeof raw.category === "string" && raw.category ? raw.category : "Menu",
    price: Number.isFinite(price) ? price : 0,
    pizzeria: typeof raw.pizzeria === "string" ? raw.pizzeria : "",
    location: typeof raw.location === "string" ? raw.location : "",
    rating:
      Number.isFinite(rating) && rating > 0
        ? Math.min(5, Math.round(rating * 10) / 10)
        : fallbackRating(id),
    description: typeof raw.description === "string" ? raw.description : "",
    toppings: Array.isArray(raw.toppings)
      ? raw.toppings.filter((item): item is string => typeof item === "string")
      : [],
    image: images[0] ?? null,
    images,
  };
}

export type MenuItemInput = {
  name: string;
  category: MenuCategory;
  price: number;
  pizzeria: string;
  location: string;
  description: string;
  toppings: string[];
  image: string | null;
};

export type ParseResult =
  | { ok: true; value: MenuItemInput }
  | { ok: false; error: string };

const MAX_IMAGE_LENGTH = 4_000_000; // ~3MB of base64 text

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/**
 * Validates the payload coming from the Add Pizza form.
 * Used by the API route so bad data never reaches the database.
 */
export function parseMenuItem(input: unknown): ParseResult {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Send the pizza details as JSON." };
  }

  const body = input as Record<string, unknown>;

  const name = clean(body.name, 120);
  if (name.length < 2) {
    return { ok: false, error: "Give your pizza a name." };
  }

  const category = clean(body.category, 60);
  if (!(MENU_CATEGORIES as readonly string[]).includes(category)) {
    return { ok: false, error: "Pick a valid category." };
  }

  const price = Number(body.price);
  if (!Number.isFinite(price) || price <= 0 || price > 999) {
    return { ok: false, error: "Enter a price between 0.01 and 999." };
  }

  const pizzeria = clean(body.pizzeria, 120);
  if (pizzeria.length < 2) {
    return { ok: false, error: "Add the name of your pizzeria." };
  }

  const location = clean(body.location, 120);
  if (location.length < 2) {
    return { ok: false, error: "Add where you're located." };
  }

  const description = clean(body.description, 600);

  const rawToppings = Array.isArray(body.toppings) ? body.toppings : [];
  const toppings = rawToppings
    .map((item) => clean(item, 40))
    .filter(Boolean)
    .slice(0, 12);

  const image = typeof body.image === "string" ? body.image : null;
  if (image && !image.startsWith("data:image/") && !image.startsWith("http")) {
    return { ok: false, error: "That image doesn't look right." };
  }
  if (image && image.length > MAX_IMAGE_LENGTH) {
    return { ok: false, error: "That photo is too large — try a smaller one." };
  }

  return {
    ok: true,
    value: {
      name,
      category: category as MenuCategory,
      price: Math.round(price * 100) / 100,
      pizzeria,
      location,
      description,
      toppings,
      image,
    },
  };
}
