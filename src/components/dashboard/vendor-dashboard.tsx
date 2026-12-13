"use client";

import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Pizza,
  Settings,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProfileDialog } from "@/components/profile-dialog";
import { authClient } from "@/lib/auth-client";

type SectionId = "overview" | "orders";

const workspaceItems: { id: SectionId; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "My Orders", icon: ShoppingBag },
];

const sectionCopy: Record<Exclude<SectionId, "overview">, string> = {
  orders: "Customer orders will appear here when order tracking is connected.",
};

export function VendorDashboard() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { openProfileDialog } = useProfileDialog();
  const [active, setActive] = useState<SectionId>("overview");

  const fullName = session?.user?.name || "";
  const firstName = fullName.split(" ")[0] || "chef";
  const initial = (fullName || session?.user?.email || "P")
    .charAt(0)
    .toUpperCase();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  return (
    <main className="flex-1 bg-[#fdf7f0] text-[#241a15]">
      <div className="mx-auto flex max-w-[1400px] flex-col lg:flex-row">
        {/* ── Sidebar ─────────────────────────────── */}
        <aside className="hidden shrink-0 border-r border-[#eee3d5] bg-[#fbf5ec] lg:flex lg:w-[300px] lg:flex-col lg:sticky lg:top-[76px] lg:h-[calc(100vh-76px)]">
          {/* Account card */}
          <div className="flex items-center gap-3 px-5 py-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f8dcc9] text-base font-black text-[#a34127]">
              {initial}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-black">
                {fullName || "Pizzeria owner"}
              </span>
              <span className="block truncate text-xs text-[#6b635c]">
                {firstName}'s Pizzeria account
              </span>
            </span>
          </div>

          <div className="mx-5 border-t border-[#eee3d5]" />

          {/* Workspace nav */}
          <p className="px-5 pt-5 pb-2 text-[11px] font-black tracking-[0.2em] text-[#9c948b] uppercase">
            Workspace
          </p>
          <nav aria-label="Dashboard" className="flex flex-col gap-1 px-3">
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActive(item.id)}
                  className={[
                    "flex items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm transition-colors",
                    isActive
                      ? "bg-[#fbe9e2] font-black text-[#c2431f]"
                      : "font-semibold text-[#3f3830] hover:bg-[#f5ede1]",
                  ].join(" ")}
                >
                  <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Neighborhood card */}
          <div className="mx-3 mt-6 rounded-2xl bg-[#fbeade] p-4">
            <Sparkles className="size-5 text-[#c2431f]" aria-hidden="true" />
            <p className="mt-3 text-sm font-black">
              Made for the neighborhood.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#6b635c]">
              Thanks for being part of PizzaHub.
            </p>
          </div>

          <div className="flex-1" />

          {/* Bottom actions */}
          <div className="border-t border-[#eee3d5] px-3 py-4">
            <button
              type="button"
              onClick={openProfileDialog}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3f3830] transition-colors hover:bg-[#f5ede1]"
            >
              <Settings className="size-[18px]" aria-hidden="true" />
              Profile settings
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#3f3830] transition-colors hover:bg-[#f5ede1]"
            >
              <LogOut className="size-[18px]" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </aside>

        {/* ── Content ─────────────────────────────── */}
        <div className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
          {/* Mobile section pills */}
          <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 lg:hidden">
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={[
                    "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-[#fbe9e2] font-black text-[#c2431f]"
                      : "border border-[#eee3d5] bg-white font-semibold text-[#3f3830]",
                  ].join(" ")}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {active === "overview" ? (
            <Overview
              firstName={firstName}
              onViewAll={() => setActive("orders")}
            />
          ) : (
            <SectionPlaceholder
              title={
                workspaceItems.find((item) => item.id === active)?.label ?? ""
              }
              description={
                sectionCopy[active as Exclude<SectionId, "overview">]
              }
            />
          )}
        </div>
      </div>
    </main>
  );
}

function Overview({
  firstName,
  onViewAll,
}: {
  firstName: string;
  onViewAll: () => void;
}) {
  const { openProfileDialog } = useProfileDialog();

  return (
    <>
      {/* Heading */}
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="text-xs font-black tracking-[0.18em] text-[#c2431f] uppercase">
            Your pizzeria
          </p>
          <h1 className="mt-2.5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium">
            Good {firstName}, here's the scoop.
          </h1>
          <p className="mt-2.5 text-sm text-[#6b635c]">
            Here's what's happening at your shop today.
          </p>
        </div>
        <button
          type="button"
          onClick={openProfileDialog}
          className="flex shrink-0 items-center gap-2 rounded-full border border-[#e7ded0] bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[#f6f1e8]"
        >
          <User className="size-4" aria-hidden="true" />
          Edit profile
        </button>
      </header>

      <section className="mt-8 rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold">
              Shop analytics
            </h2>
            <p className="mt-1.5 text-sm text-[#6b635c]">
              Order totals and status updates for your pizzeria.
            </p>
          </div>
          <span className="rounded-full bg-[#fdf7f0] px-3 py-1.5 text-xs font-bold text-[#9c948b]">
            No order data yet
          </span>
        </div>
        <div className="mt-5 flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-[#e7ded0] bg-[#fdfaf6] px-5 py-7 text-center">
          <ShoppingBag
            className="size-8 text-[#c2431f]/70"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-bold">
            Sales chart not available yet.
          </p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-[#6b635c]">
            This area will show real sales and order status once orders can be
            saved and tracked.
          </p>
        </div>
      </section>

      {/* Orders + promo */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Recent customer orders
              </h2>
              <p className="mt-1.5 text-sm text-[#6b635c]">
                A quick look at what's happening.
              </p>
            </div>
            <button
              type="button"
              onClick={onViewAll}
              className="flex items-center gap-1.5 text-sm font-bold text-[#c2431f] transition-opacity hover:opacity-80"
            >
              View all
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
            <Pizza className="size-9 text-[#e4572e]/70" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-semibold">
              No customer orders yet.
            </p>
            <p className="mt-1.5 text-sm text-[#6b635c]">
              Customer orders will appear after checkout is connected.
            </p>
          </div>
        </section>

        <aside className="flex flex-col rounded-2xl bg-gradient-to-br from-[#b14a2c] to-[#8e3420] p-7 text-[#fdf5e9] shadow-[0_18px_40px_-24px_rgba(142,52,32,0.8)]">
          <span className="grid size-11 place-items-center rounded-xl bg-white/15">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-6 text-xs font-black tracking-[0.18em] text-[#fdf5e9]/85 uppercase">
            Grow your pizzeria
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-medium">
            More room to rise.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#fdf5e9]/85">
            Upgrade for unlimited menu items, a premium badge, and a featured
            spot.
          </p>
          <button
            type="button"
            className="mt-6 flex w-fit items-center gap-2 rounded-full bg-[#fdf5e9] px-5 py-2.5 text-sm font-bold text-[#8e3420] transition-transform hover:-translate-y-px"
          >
            Explore Premium
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </aside>
      </div>
    </>
  );
}

function SectionPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#efe5d8] bg-white p-10 text-center shadow-[0_1px_2px_rgba(20,12,6,0.04)]">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#fbe9e2]">
        <Pizza className="size-7 text-[#c2431f]" aria-hidden="true" />
      </span>
      <h1 className="mt-5 font-display text-3xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-[#6b635c]">{description}</p>
    </div>
  );
}
