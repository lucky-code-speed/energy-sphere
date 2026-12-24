"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "./navLinks";
import { cn } from "@/lib/utils";

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8">
      <circle cx="16" cy="16" r="14" fill="none" stroke="#14b8a6" strokeWidth="2.5" />
      <path d="M16 6c4 5 6 8.5 6 11.5a6 6 0 0 1-12 0C10 14.5 12 11 16 6z" fill="#f97316" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 text-white transition-colors duration-300",
        scrolled ? "bg-navy-950/90 shadow-lg shadow-black/20 backdrop-blur" : "bg-navy-950"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
          <LogoMark />
          <span className="text-xl font-bold tracking-tight">
            Energy<span className="text-flame-400">Sphere</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
                    isActive(link.href) ? "text-white" : "text-slate-300 hover:text-white"
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-flame-500" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/assets"
          className="hidden rounded-full bg-flame-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-flame-400 xl:inline-block"
        >
          Launch Asset Explorer
        </Link>

        <button
          type="button"
          className="rounded-md px-3 py-2 text-sm font-medium ring-1 ring-white/30 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-white/10 lg:hidden">
          <ul className="space-y-1 px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-2 text-base",
                    isActive(link.href) ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
