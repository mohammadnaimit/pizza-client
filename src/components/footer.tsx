import { Pizza } from "lucide-react";
import Link from "next/link";

const linkColumns = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/browse-menu", label: "Browse the menu" },
    ],
  },
  {
    title: "For pizzerias",
    links: [
      { href: "/#partner", label: "Partner with us" },
      { href: "/#vendor", label: "Vendor sign in" },
    ],
  },
];

const socials = [
  {
    label: "ig",
    href: "https://www.instagram.com",
    name: "Instagram",
  },
  { label: "f", href: "https://www.facebook.com", name: "Facebook" },
  { label: "tk", href: "https://www.tiktok.com", name: "TikTok" },
  { label: "X", href: "https://x.com", name: "X" },
];

export function Footer() {
  return (
    <footer className="bg-ember-900 text-sand">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Pizza Hub — home"
              className="group flex items-center gap-2.5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-tomato via-[#f0863c] to-cheddar transition-transform duration-300 group-hover:-rotate-6">
                <Pizza
                  className="size-7 text-ember-950"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </span>
              <span className="flex flex-col gap-1">
                <span className="flex items-baseline gap-1 text-lg leading-none font-black tracking-tight">
                  <span className="text-cream">pizza</span>
                  <span className="text-cheddar">hub</span>
                </span>
                <span className="text-[9px] leading-none font-semibold tracking-[0.28em] text-sand/75 uppercase">
                  Local pizza. Big love.
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-[22rem] text-[15px] leading-relaxed text-sand/85">
              Good pizza from good neighbors.
              <br />
              That&apos;s the whole idea.
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[15px] font-bold text-cream">
                {column.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-sand/85 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-[15px] font-bold text-cream">Say hello</h3>
            <ul className="mt-5 flex flex-col gap-3.5 text-[15px] text-sand/85">
              <li>
                <a
                  href="mailto:mdnaimshamim@gmail.com"
                  className="transition-colors hover:text-cream"
                >
                  mdnaimshamim@gmail.com
                </a>
              </li>
              <li>Brooklyn, New York</li>
            </ul>

            <ul className="mt-5 flex items-center gap-3">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="grid size-9 place-items-center rounded-full border border-cream/20 text-[11px] font-bold text-sand/85 transition-colors hover:border-cream/50 hover:text-cream"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-sand/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PizzaHub. Made with a little extra cheese.</p>
          <p>Local pizza. Big love.</p>
        </div>
      </div>
    </footer>
  );
}
