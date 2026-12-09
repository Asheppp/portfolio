"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, profile } from "@/data/profile";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

  return (
    <header ref={headerRef} className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className={`pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full border bg-white/85 py-2 pl-3 pr-2 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "border-line shadow-[0_8px_30px_rgba(17,17,17,0.06)]" : "border-line/70"
        }`}
      >
        <Link href="/" className="flex min-h-11 items-center gap-2.5 rounded-full pr-2" onClick={() => setOpen(false)}>
          <Logo size={34} />
          <span className="text-[15px] font-medium tracking-tight">{profile.fullName}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-muted transition-colors hover:bg-soft hover:text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openPalette}
            aria-haspopup="dialog"
            className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm text-muted transition-colors hover:bg-soft hover:text-ink lg:inline-flex"
          >
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search</span>
            <kbd className="rounded-md border border-line px-1.5 py-0.5 font-sans text-[11px]">Ctrl K</kbd>
          </button>
          <Link
            href="/#contact"
            className="hidden min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-black/80 sm:inline-flex"
          >
            Let&apos;s Work Together
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="pointer-events-auto mx-auto mt-2 max-w-[1200px] rounded-[20px] border border-line bg-white p-3 shadow-[0_8px_30px_rgba(17,17,17,0.08)] lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-base hover:bg-soft"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openPalette();
                }}
                className="flex min-h-12 w-full items-center gap-2 rounded-xl px-4 text-base text-muted hover:bg-soft hover:text-ink"
              >
                <Search size={16} aria-hidden="true" /> Search
              </button>
            </li>
          </ul>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-ink text-sm font-medium text-white"
          >
            Let&apos;s Work Together <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}

