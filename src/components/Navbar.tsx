"use client";

import {
  Camera,
  Menu,
  Phone,
  SearchCheck,
  ShieldCheck,
  UserCog,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DEMO_HOTLINE_DISPLAY } from "@/lib/format";
import { ThemeToggle } from "@/components/ThemeToggle";  

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/paket", label: "Paket Umroh" },
  { href: "/kalkulator", label: "Tabungan Umroh" },
  { href: "/cek-booking", label: "Cek Booking" },
  { href: "/artikel", label: "Panduan" },
  { href: "/tentang", label: "Tentang Kami" },
];

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
          light
            ? "border-[#e8c97a]/40 bg-white/10 text-[#e8c97a]"
            : "border-[#c69738]/35 bg-[#0b3b2e] text-[#e8c97a]"
        } shadow-sm`}
      >
        <svg
          viewBox="0 0 32 32"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 4L25 11V27H7V11L16 4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 27V18.5C12 16.2909 13.7909 14.5 16 14.5C18.2091 14.5 20 16.2909 20 18.5V27"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="9.5" r="1.4" fill="currentColor" />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block text-base font-extrabold tracking-tight ${
            light ? "text-white" : "text-[#0b3b2e]"
          }`}
        >
          AL-MABRUR
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
            light ? "text-[#e8c97a]" : "text-[#c69738]"
          }`}
        >
          Wisata Umroh &amp; Halal
        </span>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e5dfd2] bg-[#faf8f5]/95 backdrop-blur-md print:hidden">
      {/* Top Legality & Contact Strip */}
      <div className="hidden bg-[#0b3b2e] text-xs text-white/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#e8c97a]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Resmi Berizin PPIU Kemenag RI No. U.284/2024 (Akreditasi A)
            </span>
            <span className="text-white/40">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#e8c97a]" />
              Layanan Jamaah: {DEMO_HOTLINE_DISPLAY}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/cek-booking"
              className="inline-flex items-center gap-1 text-white/85 transition hover:text-[#e8c97a]"
            >
              <SearchCheck className="h-3.5 w-3.5" />
              Lacak Dokumen &amp; Visa
            </Link>
            <span className="text-white/30">|</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-medium text-white/90 transition hover:text-[#e8c97a]"
            >
              <UserCog className="h-3.5 w-3.5" />
              Portal Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition xl:px-3.5 ${
                  active
                    ? "bg-[#0b3b2e]/10 text-[#0b3b2e]"
                    : "text-[#394842] hover:bg-[#0b3b2e]/5 hover:text-[#0b3b2e]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {!isAdminRoute && (
            <Link
              href="/galeri"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#d6cebd] bg-white px-3 py-2 text-xs font-semibold text-[#0b3b2e] transition hover:border-[#0b3b2e]/40 hover:bg-[#f2ede3] xl:inline-flex"
            >
              <Camera className="h-3.5 w-3.5 text-[#c69738]" />
              Galeri &amp; Manasik
            </Link>
          )}
           <ThemeToggle />
          <Link
            href="/daftar"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-[#0b3b2e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#13604b]"
          >
            Daftar Umroh
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
       <div className="flex items-center gap-2 lg:hidden">
  <ThemeToggle />
  <button
    type="button"
    onClick={() => setMobileOpen((prev) => !prev)}
    aria-label="Toggle Menu"
    className="inline-flex items-center justify-center rounded-xl border border-[#dfd8c8] bg-white p-2 text-[#0b3b2e]"
  >
    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
  </button>
</div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e5dfd2] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[#0b3b2e]/10 text-[#0b3b2e]"
                      : "text-[#394842] hover:bg-[#faf8f5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/galeri"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#394842] hover:bg-[#faf8f5]"
            >
              Galeri &amp; Manasik
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#394842] hover:bg-[#faf8f5]"
            >
              Portal Admin
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[#efe9dc] pt-4">
            <Link
              href="/daftar"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-xl bg-[#0b3b2e] px-4 py-3 text-sm font-semibold text-white"
            >
              Daftar Umroh Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
