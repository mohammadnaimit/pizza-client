import { Bike, Clock, Heart, MapPin } from "lucide-react";

const features = [
  { icon: Clock, label: "Made fresh, always" },
  { icon: MapPin, label: "Local shops, real flavor" },
  { icon: Bike, label: "At your door, fast" },
  { icon: Heart, label: "Good food does good" },
];

export function Features() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <ul className="divide-y divide-ember-700/15 border-b border-ember-700/15 lg:flex lg:divide-x lg:divide-y-0">
          {features.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex flex-1 items-center justify-center gap-3 px-2 py-5 text-center lg:px-4"
            >
              <Icon
                className="size-[18px] shrink-0 text-tomato"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold tracking-tight text-ember-900">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
