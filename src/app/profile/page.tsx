import { Settings } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Profile settings — Pizza Hub",
  description: "Manage your Pizza Hub profile.",
};

export default function ProfilePage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-ember-950 px-4 py-20">
      <div className="w-full max-w-lg rounded-3xl border border-ember-700/60 bg-ember-900 p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-cheddar/15">
          <Settings className="size-7 text-cheddar" aria-hidden="true" />
        </span>
        <h1 className="mt-5 font-display text-4xl text-cream">
          Profile settings
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-sand">
          Update your name, email and password here. This page is a placeholder
          for now.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-cheddar px-5 py-2.5 text-sm font-black text-ember-950 transition-colors hover:bg-cheddar-light"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
