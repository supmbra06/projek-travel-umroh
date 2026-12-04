"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { UmrohPackage } from "@/lib/types";
import { PackageCard } from "./PackageCard";

const CATEGORIES = [
  "Semua",
  "Reguler",
  "VIP",
  "Plus Wisata",
  "Ramadhan",
  "Hemat",
] as const;

export function HomePackagesSection({
  packages,
}: {
  packages: UmrohPackage[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const filtered = useMemo(() => {
    if (activeCategory === "Semua") return packages;
    return packages.filter((p) => p.category === activeCategory);
  }, [packages, activeCategory]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c69738]/40 bg-[#f5ebd1]/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8a6319]">
            Jadwal Keberangkatan 2027
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-4xl">
            Pilihan Paket Umroh &amp; Halal Tour
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#52605a] sm:text-base">
            Harga transparan sudah termasuk tiket pesawat pulang-pergi, visa
            umroh resmi, hotel sesuai pilihan, makan 3x sehari, dan bimbingan
            Ustadz sesuai sunnah.
          </p>
        </div>

        <Link
          href="/paket"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#d6cebd] bg-white px-4 py-2.5 text-sm font-bold text-[#0b3b2e] transition hover:border-[#0b3b2e] hover:bg-[#f2ede3] md:self-auto"
        >
          Semua Paket ({packages.length})
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-7 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                isSelected
                  ? "bg-[#0b3b2e] text-white shadow-sm"
                  : "border border-[#dfd7c7] bg-white text-[#394842] hover:border-[#0b3b2e]/40 hover:bg-[#f2ede3]"
              }`}
            >
              {cat === "Semua" ? "Semua Program" : cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[#d6cebd] bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#52605a]">
            Belum ada paket pada kategori ini. Silakan lihat semua kategori
            lainnya.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </section>
  );
}
