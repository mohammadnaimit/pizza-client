"use client";

import { ArrowRight, Pizza, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

export function SignInOverlay() {
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries()) as {
      email: string;
      password: string;
    };

    try {
      const { error } = await authClient.signIn.email({
        ...user,
        callbackURL: "/",
      });

      if (error) {
        toast.add({
          type: "error",
          title: "Sign-in failed",
          description: error.message ?? "Check your details and try again.",
        });
        return;
      }

      toast.add({
        type: "success",
        title: "Signed in",
        description: "Welcome back to PizzaHub.",
      });
      router.push("/");
      router.refresh();
    } catch {
      toast.add({
        type: "error",
        title: "Sign-in failed",
        description: "Couldn't reach the server. Please try again.",
      });
    }
  };
  const handleGoogleSignIn = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      toast.add({
        type: "error",
        title: "Google sign-in failed",
        description: "Please try again.",
      });
    }
  };
  const close = () => {
    router.push("/");
  };

  return (
    <div
      role="dialog"
      aria-label="Sign in"
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/30"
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
              aria-label="Close sign in"
              className="-m-2 rounded-full p-2 text-[#241a15] transition-colors hover:bg-[#241a15]/5"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <h1 className="mt-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.1] font-medium">
            Welcome back
          </h1>

          <form className="mt-6" onSubmit={handleSignIn}>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="signin-email"
                  className="text-sm font-semibold text-[#241a15]"
                >
                  Email address
                </label>
                <input
                  id="signin-email"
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
                  htmlFor="signin-password"
                  className="text-sm font-semibold text-[#241a15]"
                >
                  Password
                </label>
                <input
                  id="signin-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="Your password"
                  className="mt-2 h-11 w-full rounded-lg border border-[#e7ded0] bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-tomato text-base font-bold text-cream shadow-[0_16px_32px_-16px_rgba(228,87,46,0.9)] transition-colors hover:bg-[#d14a24] active:bg-[#c2431f]"
            >
              Sign in
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>

          {/* Or continue with Google */}
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#e7ded0]" />
            <span className="text-xs font-medium text-[#9c948b]">or</span>
            <span className="h-px flex-1 bg-[#e7ded0]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-[#e7ded0] bg-white text-sm font-semibold text-[#241a15] transition-colors hover:bg-[#f6f1e8]"
          >
            <GoogleIcon className="size-5" />
            Continue with Google
          </button>

          <p className="mt-4 text-center text-sm text-[#6b635c]">
            New to PizzaHub?{" "}
            <Link
              href="/join"
              className="font-bold text-tomato transition-colors hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}
