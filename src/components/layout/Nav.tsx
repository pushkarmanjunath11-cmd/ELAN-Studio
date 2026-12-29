"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "border-b border-line/70 bg-ivory/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="flex items-center justify-between px-gutter py-5 md:py-6">
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className={`font-serif text-2xl font-medium tracking-tight transition-colors duration-500 ${
              solid ? "text-espresso" : "text-ivory"
            }`}
          >
            ÉLAN<span className="text-champagne"> Studio</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`link-underline font-sans text-xs uppercase tracking-[0.22em] transition-colors duration-300 ${
                      solid ? "text-espresso" : "text-ivory"
                    } ${active ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-5">
            <Link
              href="/booking"
              className={`hidden border px-6 py-3 font-sans text-xs uppercase tracking-[0.22em] transition-colors duration-500 sm:inline-flex ${
                solid
                  ? "border-espresso bg-espresso text-ivory hover:bg-champagne hover:border-champagne hover:text-espresso"
                  : "border-ivory/60 text-ivory hover:bg-ivory hover:text-espresso"
              }`}
            >
              Book Now
            </Link>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span className="relative block h-3.5 w-7">
                <span
                  className={`absolute left-0 block h-px w-7 transition-all duration-300 ${
                    open ? "top-1.5 rotate-45 bg-espresso" : solid ? "top-0 bg-espresso" : "top-0 bg-ivory"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-px w-7 transition-all duration-300 ${
                    open ? "opacity-0" : solid ? "bg-espresso" : "bg-ivory"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-7 transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45 bg-espresso" : solid ? "top-3 bg-espresso" : "top-3 bg-ivory"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
