import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/dashboard";

export const metadata: Metadata = {
  title: "Dashboard — Pizza Hub",
  description: "Your Pizza Hub pizzeria dashboard.",
};

export default function DashboardPage() {
  return <Dashboard />;
}
