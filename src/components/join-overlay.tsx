"use client";

import { ArrowRight, Pizza, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

export function JoinOverlay() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Signed in already (fresh account or returning user) — dismiss the dialog.
  useEffect(() => {
    if (session) {
      router.replace("/");
    }
  }, [session, router]);

  const handleJoin = async (e: React.SubmitEvent<HTMLElement>) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    const formData = new FormData(e.target);
    const fields = Object.fromEntries(formData.entries()) as {
      name: string;
      email: string;
      password: string;
      role?: string;
    };

    // The auth config expects the capitalized role values.
    const credentials = {
      name: fields.name,
      email: fields.email,
      password: fields.password,
      role: fields.role === "vendor" ? "Vendor" : "Customer",
      callbackURL: "/",
    };

    try {
      const { data, error } = await authClient.signUp.email(
        credentials as Parameters<typeof authClient.signUp.email>[0],
      );

      if (error) {
        setFormError(
          error.message ?? "Could not create that account — try another email.",
        );
        setSubmitting(false);
        return;
      }

      if (data) {
        // Account created (and signed in) — close the dialog and go home.
        router.push("/");
        router.refresh();
        return;
      }

      setFormError("Something went wrong — please try again.");
      setSubmitting(false);
    } catch {
      setFormError("Couldn't reach the server — please try again.");
      setSubmitting(false);
    }
  };

  const close = () => {
    router.push("/");
  };

  return (
    <div
      role="dialog"
      aria-label="Join free"
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/45"
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: clicking the backdrop closes the dialog */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard users close with the X button */}
      <div
        className="flex min-h-full items-center justify-center px-4 py-8"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            close();
          }
        }}
      >
        <div className="relative w-full max-w-[30rem] rounded-3xl bg-cream p-5 text-[#241a15] shadow-[0_40px_80px_-24px_rgba(20,12,6,0.75)] sm:p-8">
          {/* Logo + close */}
          <div className="flex items-start justify-between">
            <Link
              href="/"
              aria-label="Pizza Hub — home"
              className="grid size-11 place-items-center rounded-xl bg-tomato shadow-[0_10px_24px_-12px_rgba(228,87,46,0.9)] transition-transform duration-300 hover:-rotate-6"
            >
              <Pizza
                className="size-6 text-cream"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Close join"
              className="-m-2 rounded-full p-2 text-[#241a15] transition-colors hover:bg-[#241a15]/5"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <h1 className="mt-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.1] font-medium">
            Let’s make it official
          </h1>

          <form className="mt-6" onSubmit={handleJoin}>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="join-name"
                  className="text-sm font-semibold text-[#241a15]"
                >
                  Full name
                </label>
                <input
                  id="join-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="mt-2 h-11 w-full rounded-lg border border-[#e7ded0] bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15"
                />
              </div>

              <div>
                <label
                  htmlFor="join-email"
                  className="text-sm font-semibold text-[#241a15]"
                >
                  Email address
                </label>
                <input
                  id="join-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 h-11 w-full rounded-lg border border-[#e7ded0] bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15"
                />
              </div>

              <div>
                <label
                  htmlFor="join-password"
                  className="text-sm font-semibold text-[#241a15]"
                >
                  Password
                </label>
                <input
                  id="join-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  placeholder="Your password"
                  className="mt-2 h-11 w-full rounded-lg border border-[#e7ded0] bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15"
                />
              </div>

              <div>
                <label
                  htmlFor="join-role"
                  className="text-sm font-semibold text-[#241a15]"
                >
                  I’m here as
                </label>
                <select
                  id="join-role"
                  name="role"
                  defaultValue="customer"
                  className="mt-2 h-11 w-full cursor-pointer rounded-lg border border-[#e7ded0] bg-white px-4 text-base text-[#241a15] outline-none transition-shadow focus:border-tomato focus:ring-4 focus:ring-tomato/15"
                >
                  <option value="customer">A pizza lover (Customer)</option>
                  <option value="vendor">A pizzeria owner (Vendor)</option>
                </select>
              </div>
            </div>

            {formError ? (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-[#fbe9e2] px-3 py-2.5 text-sm font-semibold text-[#c2431f]"
              >
                {formError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-tomato text-base font-bold text-cream shadow-[0_16px_32px_-16px_rgba(228,87,46,0.9)] transition-colors hover:bg-[#d14a24] active:bg-[#c2431f] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Creating your account…" : "Create my account"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-[#6b635c]">
            Already one of us?{" "}
            <Link
              href="/signin"
              className="font-bold text-tomato transition-colors hover:underline"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-4 text-xs text-[#9c948b]">
            Admin access is reserved; it can&apos;t be created through public
            registration.
          </p>
        </div>
      </div>
    </div>
  );
}
