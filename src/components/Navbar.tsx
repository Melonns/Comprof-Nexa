"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#proses", label: "Proses" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#standar", label: "Standar" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#E5E1D8] bg-white/95 text-[#0B1F3F] backdrop-blur"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-sm border text-xs font-bold tracking-widest transition-colors ${
              scrolled || mobileOpen
                ? "border-[#0B1F3F] bg-[#0B1F3F] text-white"
                : "border-white/40 bg-white/10 text-white"
            }`}
          >
            NC
          </span>
          <div>
            <span className="block font-serif text-xl font-extrabold tracking-tight leading-none sm:text-2xl">
              NEXA CLEAN
            </span>
            <span
              className={`block text-[11px] font-semibold uppercase tracking-[0.16em] ${
                scrolled || mobileOpen ? "text-[#0099D6]" : "text-[#00A8E8]"
              }`}
            >
              Commercial Laundry
            </span>
          </div>
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-8 text-[15px] font-medium lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-[#0B1F3F]"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#kontak"
            className={`hidden rounded-sm px-5 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              scrolled
                ? "bg-[#0B1F3F] text-white hover:bg-[#132E5C]"
                : "bg-white text-[#0B1F3F] hover:bg-[#F8F7F4]"
            }`}
          >
            Konsultasi B2B
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-current/20 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E1D8] bg-white px-5 py-6 text-[#0B1F3F] lg:hidden">
          <nav className="flex flex-col space-y-4 text-base font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#E5E1D8]/70 pb-3 transition hover:text-[#0099D6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-sm bg-[#0B1F3F] px-5 py-3 text-sm font-semibold text-white"
            >
              Konsultasi B2B
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
