"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { authClient } from "@/lib/auth-client";
import { CustomerDashboard } from "./customer-dashboard";
import { VendorDashboard } from "./vendor-dashboard";

export function Dashboard() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <DashboardSkeleton />;

  const role = (session?.user as { role?: string } | undefined)?.role;

  return role?.toLowerCase() === "vendor" ? (
    <VendorDashboard />
  ) : (
    <CustomerDashboard />
  );
}

function DashboardSkeleton() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading your dashboard"
      className="flex-1 bg-[#fdf7f0] text-[#241a15]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col lg:flex-row">
        <aside className="hidden shrink-0 border-r border-[#eee3d5] bg-[#fbf5ec] lg:block lg:w-[300px]">
          <div className="flex items-center gap-3 px-5 py-5">
            <Skeleton className="size-11 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <div className="mx-5 border-t border-[#eee3d5]" />
          <div className="space-y-2 px-5 pt-5">
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        </aside>

        <div className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="mt-4 h-10 w-72 max-w-full" />
          <Skeleton className="mt-3 h-4 w-56 max-w-full" />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {["total", "pending", "accepted", "rejected"].map((key) => (
              <Skeleton
                key={key}
                className="h-36 w-full rounded-2xl bg-[#f1ece3]"
              />
            ))}
          </div>
          <Skeleton className="mt-6 h-72 w-full rounded-2xl bg-[#f1ece3]" />
        </div>
      </div>
    </main>
  );
}
