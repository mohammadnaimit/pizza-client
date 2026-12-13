import type { Metadata } from "next";
import { Banner } from "@/components/banner";
import { BrowseMenu } from "@/components/browse-menu";

export const metadata: Metadata = {
  title: "Browse the menu — Pizza Hub",
  description: "Find your perfect pie from neighborhood pizzerias.",
};

export default function BrowseMenuPage() {
  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#fdf7f0] px-4 py-6 text-[#241a15] lg:px-6 lg:py-8">
      <div className="mx-auto max-w-6xl">
        <Banner />

        <div className="mt-7">
          <BrowseMenu />
        </div>
      </div>
    </main>
  );
}
