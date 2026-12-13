import { Search, ShoppingBag, Truck } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Find your pie",
    description: "Explore neighborhood favorites and discover your next go-to.",
  },
  {
    num: "02",
    icon: ShoppingBag,
    title: "Make it yours",
    description: "Choose your favorite, add a note, and pick a delivery date.",
  },
  {
    num: "03",
    icon: Truck,
    title: "Stay in. Feast.",
    description: "Your local pizza pros handle the rest. Napkins are on you.",
  },
];

export function Steps() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-tomato uppercase sm:text-[13px]">
            Three steps to very happy
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#241a15]">
            Pizza night, <span className="italic text-tomato">sorted.</span>
          </h2>
        </div>

        <ol className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(({ num, icon: Icon, title, description }) => (
            <li key={num} className="flex flex-col">
              <div className="flex items-start justify-between">
                <Icon
                  className="size-6 text-tomato"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="text-sm font-bold text-[#ddcbb8]">{num}</span>
              </div>

              <h3 className="mt-8 font-display text-[1.75rem] leading-tight font-normal text-[#241a15]">
                {title}
              </h3>
              <p className="mt-3 max-w-[17rem] text-[15px] leading-relaxed text-[#6b635c]">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
