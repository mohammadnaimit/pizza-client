import type { Metadata } from "next";
import { AddPizzaForm } from "@/components/add-pizza-form";

export const metadata: Metadata = {
  title: "Add Pizza — Pizza Hub",
  description: "Add a new pizza to the Pizza Hub menu.",
};

export default function AddPizzaPage() {
  return (
    <main className="flex-1 bg-[#fdf7f0] text-[#241a15]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <header className="max-w-2xl">
          <p className="text-xs font-black tracking-[0.18em] text-[#c2431f] uppercase">
            New on the menu
          </p>
          <h1 className="mt-2.5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium">
            Bake something new.
          </h1>
          <p className="mt-2.5 text-sm text-[#6b635c]">
            Fill in the details and your pizza goes live on the Pizza Hub menu.
          </p>
        </header>

        <div className="mt-8">
          <AddPizzaForm />
        </div>
      </div>
    </main>
  );
}
