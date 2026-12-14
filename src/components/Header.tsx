"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Logo from "./Logo";
import { allPages, expertiseMenu, navLinks } from "@/lib/site";

const expertisePaths = ["/financial-advisory", "/legal-corporate", "/corporate-liaisoning", "/strategic-advisory"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || searching ? "hidden" : "";
  }, [open, searching]);

  const isActive = (href: string, mega?: boolean) =>
    mega ? expertisePaths.some((p) => pathname.startsWith(p)) : href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background,box-shadow] duration-300 ${
        scrolled ? "bg-surface/90 shadow-[0_1px_0_var(--line)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href, item.mega);
            const link = (
              <Link
                href={item.href}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors hover:text-sky ${active ? "text-ink" : "text-ink/80"}`}
              >
                {item.label}
                {item.mega && <span aria-hidden className="ml-1.5 inline-block text-[10px] transition-transform group-hover:rotate-180">▼</span>}
                <span
                  className={`absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-sky transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
            if (!item.mega) return <div key={item.label}>{link}</div>;
            return (
              <div key={item.label} className="group relative">
                {link}
                <div className="invisible absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="grid grid-cols-3 gap-6 rounded-2xl border border-line bg-surface p-6 shadow-2xl shadow-sky/10">
                    {expertiseMenu.map((g) => (
                      <div key={g.label}>
                        <Link href={g.href} className="font-display text-sm font-bold text-ink hover:text-sky">
                          {g.label}
                        </Link>
                        <ul className="mt-3 space-y-1.5">
                          {g.items.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block text-sm text-ink-soft hover:text-sky">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearching(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-paper-2 hover:text-sky"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-b from-sky to-sky-deep px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,103,196,0.9)] transition hover:brightness-110 sm:inline-flex"
          >
            Let&apos;s Connect <span aria-hidden>→</span>
          </Link>
          <button
            type="button"
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-surface px-6 pb-10 pt-24 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks
            .filter((n) => !n.mega)
            .slice(0, 2)
            .map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-xl font-semibold">
                {item.label}
              </Link>
            ))}
          <div className="border-b border-line py-4">
            <p className="font-display text-xl font-semibold">Our Expertise</p>
            {expertiseMenu.map((g) => (
              <div key={g.label} className="mt-3">
                <Link href={g.href} onClick={() => setOpen(false)} className="text-sm font-bold text-sky">
                  {g.label}
                </Link>
                <div className="mt-1 flex flex-col">
                  {g.items.map((c) => (
                    <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="py-1 text-ink-soft">
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {navLinks.slice(3).map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-xl font-semibold">
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 rounded-xl bg-gradient-to-b from-sky to-sky-deep px-6 py-4 text-center font-semibold text-white"
          >
            Let&apos;s Connect →
          </Link>
        </nav>
      </div>

      {searching && <SearchOverlay onClose={() => setSearching(false)} />}
    </header>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const pages = useMemo(() => {
    const seen = new Set<string>();
    return allPages.filter((p) => (seen.has(p.href) ? false : (seen.add(p.href), true)));
  }, []);
  const results = pages.filter((p) => p.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] bg-black/70 px-4 pt-24 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search the site">
      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search services and pages…"
          className="w-full border-b border-line px-5 py-4 text-base outline-none"
        />
        <ul className="max-h-[55vh] overflow-y-auto p-2">
          {results.map((r) => (
            <li key={r.href}>
              <Link href={r.href} onClick={onClose} className="block rounded-xl px-4 py-3 text-sm hover:bg-paper hover:text-sky">
                {r.label}
              </Link>
            </li>
          ))}
          {results.length === 0 && <li className="px-4 py-3 text-sm text-ink-soft">No matching page.</li>}
        </ul>
      </div>
    </div>
  );
}
