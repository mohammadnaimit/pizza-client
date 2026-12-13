import type { Metadata } from "next";
import { Categories } from "@/components/home/categories";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { MenuPreview } from "@/components/home/menu-preview";
import { JoinOverlay } from "@/components/join-overlay";

export const metadata: Metadata = {
  title: "Join free — Pizza Hub",
  description: "Create your PizzaHub account.",
};

export default function JoinPage() {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <MenuPreview />
        <Categories />
      </main>
      <JoinOverlay />
    </>
  );
}
