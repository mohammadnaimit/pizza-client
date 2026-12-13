import type { Metadata } from "next";
import { ProfileSettings } from "@/components/profile-settings";

export const metadata: Metadata = {
  title: "Profile settings — Pizza Hub",
  description: "Manage your Pizza Hub profile.",
};

export default function ProfilePage() {
  return <ProfileSettings />;
}
