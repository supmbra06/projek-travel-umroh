"use client";

import {
  ArrowUpDown,
  Filter,
  GitCompareArrows,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatDateID, formatIDR } from "@/lib/format";
import type { UmrohPackage } from "@/lib/types";
import { PackageCard } from "./PackageCard";

interface PackageCatalogClientProps {
  packages: UmrohPackage[];
  initialSearch?: string;
  initialCategory?: string;
  initialMonth?: string;
}

const CATEGORIES = [
  "Semua",
  "Reguler",
  "VIP",
  "Plus Wisata",
  "Ramadhan",
  "Hemat",
];

export function PackageCatalogClient({
  packages,
  initialSearch = "",
  initialCategory = "Semua",
  initialMonth = "Semua",
}: PackageCatalogClientProps) {
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [month, setMonth] = useState(initialMonth);
  const [city, setCity] = useState("Semua");
  const [maxPrice, setMaxPrice] = useState<number>(60000000);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "date-asc" | "duration-desc"
  >("featured");

  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const months = useMemo(
    () => ["Semua", ...Array.from(new Set(packages.map((p) => p.departureMonth)))],
    [packages],
  );
  const cities = useMemo(
    () => ["Semua", ...Array.from(new Set(packages.map((p) => p.departureCity)))],
    [packages],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = packages.filter((pkg) => {
      if (category !== "Semua" && pkg.category !== category) return false;
      if (month !== "Semua" && pkg.departureMonth !== month) return false;
      if (city !== "Semua" && pkg.departureCity !== city) return false;
      if (pkg.priceQuad > maxPrice) return false;
      if (q) {
        const hay = [
          pkg.title,
          pkg.subtitle,
          pkg.airline,
          pkg.hotelMakkah,
          pkg.hotelMadinah,
          pkg.departureCity,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceQuad - b.priceQuad;
      if (sortBy === "price-desc") return b.priceQuad - a.priceQuad;
      if (sortBy === "date-asc")
        return a.departureDate.localeCompare(b.departureDate);
      if (sortBy === "duration-desc") return b.durationDays - a.durationDays;
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [packages, search, category, month, city, maxPrice, sortBy]);

  const comparedPackages = useMemo(
    () => packages.filter((p) => compareIds.includes(p.id)),
    [packages, compareIds],
  );

  function toggleCompare(pkg: UmrohPackage) {
    setCompareIds((prev) => {
      if (prev.includes(pkg.id)) {
        return prev.filter((id) => id !== pkg.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), pkg.id];
      }
      return [...prev, pkg.id];
    });
  }

  function resetFilters() {
    setSearch("");
    setCategory("Semua");
    setMonth("Semua");
    setCity("Semua");
    setMaxPrice(60000000);
    setSortBy("featured");
  }

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#dfd7c7] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0eadc] pb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0b3b2e]">
            <SlidersHorizontal className="h-4 w-4 text-[#c69738]" />
            <span>Filter &amp; Urutkan Paket Umroh</span>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52605a] hover:text-[#0b3b2e]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filter
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-bold text-[#52605a]">
              Kata Kunci
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nama paket, hotel, maskapai..."
                className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-3 pl-10 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Month */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#52605a]">
              Bulan Berangkat
            </label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2.5 text-sm font-medium focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {m === "Semua" ? "Semua Bulan" : m}
                </option>
              ))}
            </select>
          </div>

          {/* Departure City */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#52605a]">
              Bandara Asal
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2.5 text-sm font-medium focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c === "Semua" ? "Semua Kota" : c}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#52605a]">
              Urutkan
            </label>
            <div className="relative">
              <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#c69738]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-3 pl-9 text-sm font-medium focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
              >
                <option value="featured">Unggulan Utama</option>
                <option value="price-asc">Harga Termurah</option>
                <option value="price-desc">Harga Tertinggi</option>
                <option value="date-asc">Keberangkatan Terdekat</option>
                <option value="duration-desc">Durasi Terlama</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills + Budget Range */}
        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#f0eadc] pt-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  category === cat
                    ? "bg-[#0b3b2e] text-white"
                    : "border border-[#dcd4c4] bg-[#faf8f5] text-[#394842] hover:bg-[#f2ede3]"
                }`}
              >
                {cat === "Semua" ? "Semua Kategori" : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold whitespace-nowrap text-[#52605a]">
              Maks. Anggaran Quad:{" "}
              <strong className="text-[#0b3b2e]">{formatIDR(maxPrice)}</strong>
            </span>
            <input
              type="range"
              min={25000000}
              max={60000000}
              step={1000000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-36 accent-[#0b3b2e] sm:w-44"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#52605a]">
        <span>
          Menampilkan <strong className="text-[#0b3b2e]">{filtered.length}</strong>{" "}
          dari {packages.length} paket tersedia
        </span>
        <span className="text-xs text-[#7c8a84]">
          Tips: Klik <strong>Bandingkan Paket</strong> (maks. 3 paket) untuk
          membandingkan hotel, harga &amp; fasilitas.
        </span>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#d6cebd] bg-white p-12 text-center">
          <Filter className="mx-auto h-10 w-10 text-[#c69738]" />
          <h3 className="mt-3 font-serif text-2xl font-bold text-[#0b3b2e]">
            Tidak Ada Paket yang Cocok dengan Filter
          </h3>
          <p className="mt-1.5 text-sm text-[#52605a]">
            Coba longgarkan batas anggaran atau ubah pilihan bulan keberangkatan.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-[#0b3b2e] px-5 py-2.5 text-sm font-bold text-white"
          >
            Tampilkan Semua Paket
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              isCompared={compareIds.includes(pkg.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>
      )}

      {/* Floating Comparison Bar */}
      {comparedPackages.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 flex w-[92%] max-w-3xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c69738]/50 bg-[#0b3b2e] px-5 py-3.5 text-white shadow-2xl">
          <div className="flex items-center gap-2.5">
            <GitCompareArrows className="h-5 w-5 text-[#e8c97a]" />
            <div>
              <div className="text-xs font-bold text-[#e8c97a]">
                Perbandingan Paket ({comparedPackages.length}/3 dipilih)
              </div>
              <div className="max-w-md truncate text-xs text-white/80">
                {comparedPackages.map((p) => p.title).join(" vs ")}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="rounded-xl border border-white/25 px-3 py-1.5 text-xs font-semibold text-white/85 hover:bg-white/10"
            >
              Bersihkan
            </button>
            <button
              type="button"
              disabled={comparedPackages.length < 2}
              onClick={() => setCompareModalOpen(true)}
              className="rounded-xl bg-[#c69738] px-4 py-2 text-xs font-bold text-white shadow hover:bg-[#b5872b] disabled:opacity-50"
            >
              {comparedPackages.length < 2
                ? "Pilih 1 Paket Lagi"
                : `Bandingkan (${comparedPackages.length})`}
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareModalOpen && comparedPackages.length >= 2 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#f0eadc] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
                  Matriks Perbandingan Fasilitas
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                  Bandingkan Paket Umroh Pilihan Anda
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                className="rounded-xl p-1.5 text-[#52605a] hover:bg-[#f2ede3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#efe9dc]">
                    <th className="w-44 py-3 pr-4 text-xs font-bold uppercase text-[#52605a]">
                      Aspek Paket
                    </th>
                    {comparedPackages.map((p) => (
                      <th key={p.id} className="px-4 py-3 align-top">
                        <span className="inline-block rounded bg-[#f5ebd1] px-2 py-0.5 text-[10px] font-bold text-[#8a6319]">
                          {p.category} • {p.durationDays} Hari
                        </span>
                        <div className="mt-1 font-serif text-lg font-bold text-[#0b3b2e]">
                          {p.title}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0eadc] text-xs sm:text-sm">
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Harga Quad (Ber-4)
                    </td>
                    {comparedPackages.map((p) => (
                      <td
                        key={p.id}
                        className="px-4 py-3 font-extrabold text-[#0b3b2e]"
                      >
                        {formatIDR(p.priceQuad)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Harga Triple (Ber-3)
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3 font-semibold">
                        {formatIDR(p.priceTriple)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Harga Double (Ber-2)
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3 font-semibold">
                        {formatIDR(p.priceDouble)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Minimum DP
                    </td>
                    {comparedPackages.map((p) => (
                      <td
                        key={p.id}
                        className="px-4 py-3 font-bold text-[#c69738]"
                      >
                        {formatIDR(p.dpAmount)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Jadwal &amp; Bandara
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3">
                        <div className="font-semibold">
                          {formatDateID(p.departureDate)}
                        </div>
                        <div className="text-xs text-[#52605a]">
                          {p.departureCity}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Maskapai
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3 font-medium">
                        {p.airline}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Hotel Makkah
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3">
                        <div className="font-semibold text-[#0b3b2e]">
                          {p.hotelMakkah} ({"★".repeat(p.hotelMakkahStars)})
                        </div>
                        <div className="text-xs text-[#52605a]">
                          {p.hotelMakkahDistance}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Hotel Madinah
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3">
                        <div className="font-semibold text-[#0b3b2e]">
                          {p.hotelMadinah} ({"★".repeat(p.hotelMadinahStars)})
                        </div>
                        <div className="text-xs text-[#52605a]">
                          {p.hotelMadinahDistance}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Pembimbing
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3 text-xs">
                        {p.muthawwif}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#52605a]">
                      Sisa Kursi &amp; Aksi
                    </td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="px-4 py-3">
                        <div className="mb-2 text-xs font-bold text-[#0b3b2e]">
                          Sisa {p.quotaRemaining}/{p.quotaTotal} Seat
                        </div>
                        <Link
                          href={`/daftar?package=${p.slug}`}
                          className="inline-block rounded-xl bg-[#0b3b2e] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#13604b]"
                        >
                          Daftar Paket Ini
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
