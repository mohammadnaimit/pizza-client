"use client";

import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  LogOut,
  Pizza,
  Settings,
  ShoppingBag,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OrderList } from "@/components/dashboard/order-list";
import { useProfileDialog } from "@/components/profile-dialog";
import { useOrders } from "@/hooks/use-orders";
import { authClient } from "@/lib/auth-client";

type SectionId = "overview" | "orders";

const workspaceItems: { id: SectionId; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: User },
  { id: "orders", label: "My Orders", icon: ShoppingBag },
];

export function CustomerDashboard() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { openProfileDialog } = useProfileDialog();
  const [active, setActive] = useState<SectionId>("overview");
  const { orders, loading, error } = useOrders();

  const fullName = session?.user?.name || "";
  const firstName = fullName.split(" ")[0] || "friend";
  const initial = (fullName || session?.user?.email || "U")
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
                {fullName || "Pizza lover"}
              </span>
              <span className="block truncate text-xs text-[#6b635c]">
                customer account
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
            <Pizza className="size-5 text-[#c2431f]" aria-hidden="true" />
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
              orders={orders}
              loading={loading}
              error={error}
            />
          ) : (
            <OrdersSection orders={orders} loading={loading} error={error} />
          )}
        </div>
      </div>
    </main>
  );
}

function EditProfileButton() {
  const { openProfileDialog } = useProfileDialog();

  return (
    <button
      type="button"
      onClick={openProfileDialog}
      className="flex shrink-0 items-center gap-2 rounded-full border border-[#e7ded0] bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[#f6f1e8]"
    >
      <User className="size-4" aria-hidden="true" />
      Edit profile
    </button>
  );
}

function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-5">
      <div className="min-w-0">
        <p className="text-xs font-black tracking-[0.18em] text-[#c2431f] uppercase">
          Your pizza nights
        </p>
        <h1 className="mt-2.5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium">
          {title}
        </h1>
        <p className="mt-2.5 text-sm text-[#6b635c]">{description}</p>
      </div>
      <EditProfileButton />
    </header>
  );
}

function Overview({
  firstName,
  onViewAll,
  orders,
  loading,
  error,
}: {
  firstName: string;
  onViewAll: () => void;
  orders: ReturnType<typeof useOrders>["orders"];
  loading: boolean;
  error: string;
}) {
  const pendingCount = orders.filter(
    (order) => order.status.toLowerCase() === "pending",
  ).length;
  const acceptedCount = orders.filter(
    (order) => order.status.toLowerCase() === "accepted",
  ).length;
  const closedCount = orders.filter((order) =>
    ["rejected", "cancelled"].includes(order.status.toLowerCase()),
  ).length;
  const stats = [
    { label: "Total orders", value: orders.length, note: "Your pizza history" },
    { label: "Pending", value: pendingCount, note: "Awaiting confirmation" },
    { label: "Accepted", value: acceptedCount, note: "Your pizzeria is on it" },
    {
      label: "Rejected / cancelled",
      value: closedCount,
      note: "Not going ahead",
    },
  ];

  return (
    <>
      <PageHeader
        title={`Good ${firstName}, here's the scoop.`}
        description="Your orders and all the good stuff in one place."
      />

      <section
        aria-label="Order summary"
        className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#efe5d8] bg-white p-5 shadow-[0_1px_2px_rgba(20,12,6,0.04)]"
          >
            <p className="text-sm text-[#6b635c]">{stat.label}</p>
            <p className="mt-3 font-display text-3xl font-semibold">
              {loading || error ? "—" : stat.value}
            </p>
            <p className="mt-2 text-xs text-[#9c948b]">
              {error ? "Orders unavailable" : stat.note}
            </p>
          </div>
        ))}
      </section>

      {/* Recent orders */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Your recent orders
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

          {orders.length === 0 && !loading && !error ? (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <Pizza className="size-9 text-[#e4572e]/70" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-semibold">
                No order history yet.
              </p>
              <p className="mt-1.5 text-sm text-[#6b635c]">
                Browse the menu to place your first order.
              </p>
              <Link
                href="/browse-menu"
                className="mt-6 rounded-xl bg-[#c2431f] px-6 py-3.5 text-sm font-bold text-[#fdf5e9] transition-colors hover:bg-[#a34127]"
              >
                Browse the menu
              </Link>
            </div>
          ) : (
            <OrderList
              orders={orders.slice(0, 3)}
              loading={loading}
              error={error}
              emptyMessage="No order history yet."
            />
          )}
        </section>
      </div>
    </>
  );
}

function OrdersSection({
  orders,
  loading,
  error,
}: {
  orders: ReturnType<typeof useOrders>["orders"];
  loading: boolean;
  error: string;
}) {
  return (
    <>
      <PageHeader
        title="My Orders"
        description="Your orders and all the good stuff in one place."
      />

      <section className="mt-8 rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold">Your orders</h2>
            <p className="mt-1.5 text-sm text-[#6b635c]">
              All the good stuff you&apos;ve ordered.
            </p>
          </div>
          <Link
            href="/browse-menu"
            className="flex items-center gap-2 rounded-xl bg-[#c2431f] px-5 py-3.5 text-sm font-bold text-[#fdf5e9] transition-colors hover:bg-[#a34127]"
          >
            Find a pizza
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <OrderList
          orders={orders}
          loading={loading}
          error={error}
          emptyMessage="Your first delicious order is waiting."
        />
      </section>
    </>
  );
}
