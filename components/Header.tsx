"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { nav, contact } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-line/80 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_-18px_rgba(17,22,29,0.4)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-px flex h-[68px] items-center justify-between sm:h-[76px]">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="relative z-10 -m-1 rounded-md p-1"
          aria-label="Platfourm — home"
        >
          <Logo variant={solid ? "dark" : "light"} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                solid
                  ? "text-ink-700 hover:bg-cloud hover:text-brand"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={contact.phoneHref}
            className={`text-sm font-semibold transition-colors ${
              solid ? "text-ink hover:text-brand" : "text-white hover:text-sky"
            }`}
          >
            {contact.phoneDisplay}
          </a>
          <Link href="/#contact" className="btn btn-primary !py-2.5 !text-sm">
            Get a quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden ${
            solid ? "text-ink hover:bg-cloud" : "text-white hover:bg-white/10"
          }`}
        >
          <span className="sr-only">Menu</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6 6 18" />
              </>
            ) : (
              <>
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel — fills the viewport below the bar so nothing shows through */}
      <div
        id="mobile-menu"
        className={`overflow-y-auto border-t border-line bg-white transition-[height,opacity] duration-300 lg:hidden ${
          open
            ? "h-[calc(100dvh-68px)] opacity-100 sm:h-[calc(100dvh-76px)]"
            : "pointer-events-none invisible h-0 opacity-0"
        }`}
      >
        <nav className="container-px flex flex-col gap-1 py-6" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-lg font-medium text-ink-700 hover:bg-cloud hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
            <a href={contact.phoneHref} className="text-base font-semibold text-ink">
              {contact.phoneDisplay}
            </a>
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Get a quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
