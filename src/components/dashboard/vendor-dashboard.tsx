"use client";

import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Pizza,
  Plus,
  Settings,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OrderList } from "@/components/dashboard/order-list";
import { useProfileDialog } from "@/components/profile-dialog";
import { toast } from "@/components/ui/toast";
import { type OrderDecision, useOrders } from "@/hooks/use-orders";
import { useVendorMenu } from "@/hooks/use-vendor-menu";
import { API_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type SectionId = "overview" | "menu" | "orders";

const workspaceItems: { id: SectionId; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "menu", label: "My Menu", icon: Pizza },
  { id: "orders", label: "Customer Orders", icon: ShoppingBag },
];

export function VendorDashboard() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { openProfileDialog } = useProfileDialog();
  const [active, setActive] = useState<SectionId>("overview");
  const { orders, loading, error, reload } = useOrders();
  const { pizzas, loading: menuLoading, error: menuError } = useVendorMenu();
  const [updatingOrderId, setUpdatingOrderId] = useState("");

  const updateOrderStatus = async (
    orderId: string,
    decision: OrderDecision,
  ) => {
    setUpdatingOrderId(orderId);
    try {
      const response = await fetch(
        `${API_URL}/orders/${orderId}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: decision }),
        },
      );

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          result?.error ?? `Request failed (${response.status}).`,
        );
      }

      toast.add({
        type: "success",
        title: `Order ${decision.toLowerCase()}`,
        description: "The customer can now see the updated status.",
      });
      reload();
    } catch (updateError) {
      toast.add({
        type: "error",
        title: "Couldn't update the order",
        description:
          updateError instanceof Error ? updateError.message : "Try again.",
      });
    } finally {
      setUpdatingOrderId("");
    }
  };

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
              orders={orders}
              loading={loading}
              error={error}
              menuCount={pizzas.length}
              menuLoading={menuLoading}
              menuError={menuError}
              onViewMenu={() => setActive("menu")}
              onDecision={updateOrderStatus}
              updatingOrderId={updatingOrderId}
            />
          ) : active === "menu" ? (
            <VendorMenuSection
              pizzas={pizzas}
              loading={menuLoading}
              error={menuError}
            />
          ) : (
            <VendorOrdersSection
              orders={orders}
              loading={loading}
              error={error}
              onDecision={updateOrderStatus}
              updatingOrderId={updatingOrderId}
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
  orders,
  loading,
  error,
  menuCount,
  menuLoading,
  menuError,
  onViewMenu,
  onDecision,
  updatingOrderId,
}: {
  firstName: string;
  onViewAll: () => void;
  orders: ReturnType<typeof useOrders>["orders"];
  loading: boolean;
  error: string;
  menuCount: number;
  menuLoading: boolean;
  menuError: string;
  onViewMenu: () => void;
  onDecision: (orderId: string, decision: OrderDecision) => void;
  updatingOrderId: string;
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
            {loading ? "Loading orders…" : `${orders.length} orders`}
          </span>
        </div>
        <div className="mt-5 rounded-xl border border-dashed border-[#e7ded0] bg-[#fdfaf6] p-5">
          <p className="text-sm text-[#6b635c]">
            Online payments are not processed. Orders are saved with a pending
            status.
          </p>
        </div>
      </section>

      {/* Orders and menu */}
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

          <div className="mt-6">
            <OrderList
              orders={orders.slice(0, 3)}
              loading={loading}
              error={error}
              emptyMessage="New customer orders will appear here."
              onDecision={onDecision}
              updatingOrderId={updatingOrderId}
            />
          </div>
        </section>

        <aside className="flex flex-col rounded-2xl bg-gradient-to-br from-[#b14a2c] to-[#8e3420] p-7 text-[#fdf5e9] shadow-[0_18px_40px_-24px_rgba(142,52,32,0.8)]">
          <span className="grid size-11 place-items-center rounded-xl bg-white/15">
            <Pizza className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-6 text-xs font-black tracking-[0.18em] text-[#fdf5e9]/85 uppercase">
            Your menu
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight font-medium">
            {menuLoading ? "Loading…" : `${menuCount} menu items`}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#fdf5e9]/85">
            {menuError ||
              "Add a new pizza or update the items you already offer."}
          </p>
          <button
            type="button"
            onClick={onViewMenu}
            className="mt-6 flex w-fit items-center gap-2 rounded-full bg-[#fdf5e9] px-5 py-2.5 text-sm font-bold text-[#8e3420] transition-transform hover:-translate-y-px"
          >
            Manage menu
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </aside>
      </div>
    </>
  );
}

function VendorMenuSection({
  pizzas,
  loading,
  error,
}: {
  pizzas: ReturnType<typeof useVendorMenu>["pizzas"];
  loading: boolean;
  error: string;
}) {
  return (
    <section className="rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">My Menu</h1>
          <p className="mt-2 text-sm text-[#6b635c]">
            Manage the pizza items owned by your account.
          </p>
        </div>
        <Link
          href="/add-pizza"
          className="inline-flex items-center gap-2 rounded-xl bg-[#c2431f] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a34127]"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add pizza
        </Link>
      </header>

      <div className="mt-6">
        {loading ? (
          <p className="py-8 text-center text-sm text-[#6b635c]">
            Loading your menu…
          </p>
        ) : error ? (
          <p
            role="alert"
            className="py-8 text-center text-sm font-semibold text-[#c2431f]"
          >
            {error}
          </p>
        ) : pizzas.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#e7ded0] bg-[#fdfaf6] px-5 py-10 text-center">
            <p className="font-display text-xl font-semibold">
              Your menu is empty.
            </p>
            <p className="mt-2 text-sm text-[#6b635c]">
              Add your first pizza to show it to customers.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#efe5d8]">
            {pizzas.map((pizza) => (
              <li
                key={pizza.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="font-bold text-[#241a15]">{pizza.name}</p>
                  <p className="mt-1 text-sm text-[#6b635c]">
                    {pizza.pizzeria} · {pizza.category} · $
                    {pizza.price.toFixed(2)}
                  </p>
                </div>
                <Link
                  href={`/browse-menu/${pizza.id}`}
                  className="rounded-full border border-[#ddd2c3] px-4 py-2 text-sm font-bold text-[#241a15] transition-colors hover:border-[#c2431f] hover:text-[#c2431f]"
                >
                  Manage item
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function VendorOrdersSection({
  orders,
  loading,
  error,
  onDecision,
  updatingOrderId,
}: {
  orders: ReturnType<typeof useOrders>["orders"];
  loading: boolean;
  error: string;
  onDecision: (orderId: string, decision: OrderDecision) => void;
  updatingOrderId: string;
}) {
  return (
    <section className="rounded-2xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] sm:p-8">
      <header>
        <h1 className="font-display text-3xl font-semibold">Customer orders</h1>
        <p className="mt-2 text-sm text-[#6b635c]">
          Orders for your menu items appear here.
        </p>
      </header>
      <div className="mt-6">
        <OrderList
          orders={orders}
          loading={loading}
          error={error}
          emptyMessage="You don't have any customer orders yet."
          onDecision={onDecision}
          updatingOrderId={updatingOrderId}
        />
      </div>
    </section>
  );
}
