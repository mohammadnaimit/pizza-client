import type { Metadata } from "next";
import { Categories } from "@/components/home/categories";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { MenuPreview } from "@/components/home/menu-preview";
import { SignInOverlay } from "@/components/sign-in-overlay";

export const metadata: Metadata = {
  title: "Sign in — Pizza Hub",
  description: "Sign in to your PizzaHub account.",
};

export default function SignInPage() {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <MenuPreview />
        <Categories />
      </main>
      <SignInOverlay />
    </>
  );
}
