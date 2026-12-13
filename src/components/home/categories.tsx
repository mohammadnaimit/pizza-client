import { ArrowRight } from "lucide-react";
import Link from "next/link";

/**
 * Menu buckets shown on the home page, numbered like the design.
 * Each card deep-links into browse-menu with its filter chip active —
 * the bucket names come straight from `MENU_CATEGORIES` so the home
 * cards, the filter chips, and the add-pizza dropdown never drift.
 */
const categories: {
  number: string;
  title: string;
  query: Record<string, string>;
}[] = [
  {
    number: "01",
    title: "Classic Pizzas",
    query: { category: "Classic Pizzas" },
  },
  {
    number: "02",
    title: "Vegetarian Pizzas",
    query: { category: "Vegetarian Pizzas" },
  },
  { number: "03", title: "Meat Lovers", query: { category: "Meat Lovers" } },
  {
    number: "04",
    title: "Specialty & Gourmet Pizzas",
    query: { category: "Specialty & Gourmet Pizzas" },
  },
  {
    number: "05",
    title: "Sides & Appetizers",
    query: { category: "Sides & Appetizers" },
  },
  {
    number: "06",
    title: "Beverages & Desserts",
    query: { category: "Beverages & Desserts" },
  },
];

export function Categories() {
  return (
    <section id="categories" className="bg-[#f7f3ee]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-[72px]">
        <p className="text-[14px] font-black tracking-[0.16em] text-[#c34220] uppercase">
          A little something for everyone
        </p>

        <h2 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.25rem)] leading-[1.05] font-medium text-[#241a15]">
          What sounds <span className="italic text-[#c34220]">good?</span>
        </h2>

        <p className="mt-3 max-w-[330px] text-[15px] leading-[1.45] text-[#777487]">
          From the classics to &ldquo;one more slice,&rdquo; find your kind of
          delicious.
        </p>

        <div className="mt-9 grid gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.number}
              href={{ pathname: "/browse-menu", query: category.query }}
              className="group relative flex min-h-[154px] flex-col justify-between overflow-hidden rounded-[10px] border border-[#e9e1d6] bg-[#fffdf9] px-5 pt-5 pb-6 shadow-[0_1px_2px_rgba(20,12,6,0.02)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-22px_rgba(20,12,6,0.45)]"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[48px] right-[22px] size-[146px] rounded-full bg-[#f7ede4]"
              />

              <span className="relative text-[11px] font-black tracking-[0.14em] text-[#c34220]">
                {category.number}
              </span>

              <span className="relative flex items-end justify-between gap-4">
                <span className="font-display text-[19px] leading-snug font-bold text-[#241a15] sm:text-[21px]">
                  {category.title}
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-[#241a15] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
