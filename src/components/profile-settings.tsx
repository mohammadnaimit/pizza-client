"use client";

import { ArrowLeft, LoaderCircle, Mail, Pencil, UserRound } from "lucide-react";
import Link from "next/link";
import { useProfileDialog } from "@/components/profile-dialog";
import { authClient } from "@/lib/auth-client";

export function ProfileSettings() {
  const { data: session, isPending } = authClient.useSession();
  const { openProfileDialog } = useProfileDialog();

  if (isPending) {
    return (
      <main
        aria-busy="true"
        aria-label="Loading profile settings"
        className="flex flex-1 items-center justify-center bg-[#fdf7f0] px-4 py-20 text-[#241a15]"
      >
        <LoaderCircle
          className="size-7 animate-spin text-[#c2431f]"
          aria-hidden="true"
        />
      </main>
    );
  }

  if (!session?.user) {
    return (
      <main className="flex flex-1 items-center justify-center bg-[#fdf7f0] px-4 py-20 text-[#241a15]">
        <section className="w-full max-w-lg rounded-3xl border border-[#efe5d8] bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgba(36,21,15,0.35)]">
          <h1 className="font-display text-3xl font-semibold">
            Sign in to view your profile
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#6b635c]">
            Your account details and settings will be here after you sign in.
          </p>
          <Link
            href="/signin"
            className="mt-6 inline-flex rounded-full bg-[#c2431f] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a34127]"
          >
            Sign in
          </Link>
        </section>
      </main>
    );
  }

  const { user } = session;
  const role = (user as { role?: string }).role ?? "Customer";
  const name = user.name || "PizzaHub member";
  const initial = name.charAt(0).toUpperCase();

  return (
    <main className="flex-1 bg-[#fdf7f0] px-4 py-10 text-[#241a15] sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6b635c] transition-colors hover:text-[#c2431f]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>

        <header className="mt-7">
          <p className="text-xs font-black tracking-[0.18em] text-[#c2431f] uppercase">
            Your account
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] leading-tight font-medium">
            Profile settings
          </h1>
          <p className="mt-2 text-sm text-[#6b635c]">
            View your account details and update your display name.
          </p>
        </header>

        <section className="mt-8 rounded-3xl border border-[#efe5d8] bg-white p-6 shadow-[0_1px_2px_rgba(20,12,6,0.04)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex min-w-0 items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#fbe9e2] text-xl font-black text-[#c2431f]">
                {initial}
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-display text-2xl font-semibold">
                  {name}
                </h2>
                <p className="mt-1 text-sm text-[#6b635c]">{role} account</p>
              </div>
            </div>
            <button
              type="button"
              onClick={openProfileDialog}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c2431f] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a34127]"
            >
              <Pencil className="size-4" aria-hidden="true" />
              Edit profile
            </button>
          </div>

          <div className="mt-7 grid gap-4 border-t border-[#efe5d8] pt-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#fdf7f0] p-4">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#6b635c] uppercase">
                <UserRound
                  className="size-4 text-[#c2431f]"
                  aria-hidden="true"
                />
                Full name
              </p>
              <p className="mt-2 break-words text-sm font-semibold">{name}</p>
            </div>
            <div className="rounded-2xl bg-[#fdf7f0] p-4">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#6b635c] uppercase">
                <Mail className="size-4 text-[#c2431f]" aria-hidden="true" />
                Email address
              </p>
              <p className="mt-2 break-all text-sm font-semibold">
                {user.email}
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
