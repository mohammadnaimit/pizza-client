"use client";

import { cn } from "cn";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Pizza,
  Plus,
  Settings,
  ShoppingBag,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useProfileDialog } from "@/components/profile-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";

const guestNavLinks = [
  { href: "/", label: "Home" },
  { href: "/browse-menu", label: "Browse menu" },
];

const memberNavLinks = [
  { href: "/add-pizza", label: "Add Pizza" },
  { href: "/dashboard", label: "Dashboard" },
];

const cartCount = 0;

function NavLink({
  href,
  label,
  isActive,
  className,
  onClick,
}: {
  href: string;
  label: string;
  isActive: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onClick}
      className={cn(
        "block rounded-full text-sm font-semibold transition-colors",
        isActive
          ? "bg-cheddar/15 text-cheddar shadow-[inset_0_0_0_1px_rgba(247,179,43,0.3)]"
          : "text-cream/75 hover:bg-cream/5 hover:text-cream",
        className,
      )}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const { openProfileDialog } = useProfileDialog();

  const user = session?.user;
  const role = (user as { role?: string } | undefined)?.role?.toLowerCase();
  const navLinks = user ? [...guestNavLinks, ...memberNavLinks] : guestNavLinks;

  const initial = (user?.name || user?.email || "U").charAt(0).toUpperCase();
  const displayName = user?.name || user?.email || "";

  const handleSignOut = async () => {
    setMenuOpen(false);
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
    <header className="sticky top-0 z-50 border-b border-ember-700/50 bg-ember-950/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-1 px-3 sm:h-[76px] sm:gap-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Pizza Hub — home"
          className="group flex items-center gap-2 sm:gap-2.5"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-tomato via-[#f0863c] to-cheddar shadow-[0_8px_20px_-8px_rgba(228,87,46,0.9)] transition-transform duration-300 group-hover:-rotate-6">
            <Pizza
              className="size-[26px] text-ember-950"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          </span>
          <span className="flex flex-col gap-1">
            <span className="flex items-baseline gap-1 text-base leading-none font-black tracking-tight sm:text-lg">
              <span className="text-cream">pizza</span>
              <span className="text-cheddar">hub</span>
            </span>
            <span className="hidden text-[9px] leading-none font-semibold tracking-[0.28em] text-sand/75 uppercase sm:block">
              Local pizza. Big love.
            </span>
          </span>
        </Link>

        {/* Desktop nav — optically centered */}
        <nav
          aria-label="Primary"
          className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
        >
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  label={link.label}
                  isActive={pathname === link.href}
                  className="px-4 py-2"
                />
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-0.5 sm:gap-2">
          <button
            type="button"
            aria-label={
              user ? `Cart, ${cartCount} items` : "Sign in to view your cart"
            }
            onClick={() => {
              if (!user) {
                router.push("/signin");
              }
            }}
            className="relative grid size-8 place-items-center rounded-full text-cream/85 transition-colors hover:bg-cream/5 hover:text-cream sm:size-10"
          >
            <ShoppingBag className="size-4 sm:size-5" aria-hidden="true" />
            <span className="absolute -top-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full bg-tomato text-[10px] leading-none font-bold text-ember-950 ring-2 ring-ember-950">
              {cartCount}
            </span>
          </button>

          {user ? (
            /* Signed in — account dropdown */
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Account menu"
                className="flex items-center gap-1.5 rounded-full py-1 pr-1.5 pl-1 transition-colors hover:bg-cream/5 outline-none"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cheddar/20 text-sm font-black text-cheddar ring-1 ring-cheddar/40">
                  {initial}
                </span>

                <ChevronDown
                  className="size-4 text-cream/60"
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                sideOffset={14}
                className="w-64 rounded-2xl bg-white p-2 text-[#241a15] shadow-[0_24px_48px_-16px_rgba(20,12,6,0.45)] ring-0"
              >
                <div className="px-3 py-3">
                  <p className="truncate text-base font-black tracking-tight">
                    {displayName}
                  </p>
                  <p className="mt-1 truncate text-sm text-[#6b635c]">
                    {user.email}
                  </p>
                  {role ? (
                    <p className="mt-0.5 text-sm text-[#6b635c]">{role}</p>
                  ) : null}
                </div>

                <DropdownMenuSeparator className="bg-[#e7ded0]" />

                <DropdownMenuItem
                  onClick={() => router.push("/dashboard")}
                  className="cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#241a15] focus:bg-cheddar/15 focus:text-[#241a15]"
                >
                  <LayoutDashboard className="size-4 text-[#6b635c]" />
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => router.push("/add-pizza")}
                  className="cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#241a15] focus:bg-cheddar/15 focus:text-[#241a15]"
                >
                  <Plus className="size-4 text-[#6b635c]" />
                  Add Pizza
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={openProfileDialog}
                  className="cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#241a15] focus:bg-cheddar/15 focus:text-[#241a15]"
                >
                  <Settings className="size-4 text-[#6b635c]" />
                  Profile settings
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-[#e7ded0]" />

                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-tomato focus:bg-tomato/10 focus:text-tomato"
                >
                  <LogOut className="size-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/signin"
                className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-cream/80 transition-colors hover:bg-cream/5 hover:text-cream sm:block"
              >
                Sign in
              </Link>

              <Link
                href="/join"
                className="whitespace-nowrap rounded-full bg-gradient-to-b from-cheddar-light to-cheddar px-3 py-2 text-xs font-black text-ember-950 shadow-[0_10px_24px_-10px_rgba(247,179,43,0.85)] transition-all hover:-translate-y-px hover:shadow-[0_14px_28px_-10px_rgba(247,179,43,0.95)] active:translate-y-0 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                Join free
              </Link>
            </>
          )}

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-8 place-items-center rounded-full text-cream transition-colors hover:bg-cream/5 md:hidden sm:size-10"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-ember-700/50 bg-ember-950/95 px-4 py-4 animate-in fade-in-0 duration-150 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  label={link.label}
                  isActive={pathname === link.href}
                  className="px-3 py-2.5"
                  onClick={() => setMenuOpen(false)}
                />
              </li>
            ))}
          </ul>

          {user ? (
            <div className="mt-3 flex flex-col gap-2 border-t border-ember-800 pt-3">
              <div className="flex items-center gap-3 px-3 py-1.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cheddar/20 text-sm font-black text-cheddar ring-1 ring-cheddar/40">
                  {initial}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-cream">
                    {displayName}
                  </span>
                  <span className="block truncate text-xs text-sand/75">
                    {user.email}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openProfileDialog();
                }}
                className="rounded-full border border-ember-700 px-4 py-2.5 text-center text-sm font-semibold text-cream transition-colors hover:bg-cream/5"
              >
                Profile settings
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-full border border-ember-700 px-4 py-2.5 text-center text-sm font-semibold text-tomato transition-colors hover:bg-tomato/10"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="mt-3 flex flex-col gap-2 border-t border-ember-800 pt-3">
              <Link
                href="/signin"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-ember-700 px-4 py-2.5 text-center text-sm font-semibold text-cream transition-colors hover:bg-cream/5"
              >
                Sign in
              </Link>
              <Link
                href="/join"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-cheddar px-4 py-2.5 text-center text-sm font-black text-ember-950 transition-colors hover:bg-cheddar-light"
              >
                Join free
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
