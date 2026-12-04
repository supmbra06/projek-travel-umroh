"use client";

import { Calendar, Compass, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface HomeSearchBarProps {
  months: string[];
}

export function HomeSearchBar({ months }: HomeSearchBarProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [month, setMonth] = useState("Semua");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "Semua") params.set("category", category);
    if (month !== "Semua") params.set("month", month);
    const qs = params.toString();
    router.push(qs ? `/paket?${qs}` : "/paket");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto -mt-10 relative z-20 max-w-5xl rounded-2xl border border-[#dfd7c7] bg-white p-4 shadow-xl sm:p-5"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
        <div className="md:col-span-4">
          <label
            htmlFor="home-search"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]"
          >
            Cari Paket / Hotel / Maskapai
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
            <input
              id="home-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Contoh: Fairmont, Turki, Saudia..."
              className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-3 pl-10 text-sm text-[#17221e] placeholder:text-[#8c9892] focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="home-category"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]"
          >
            Kategori Program
          </label>
          <div className="relative">
            <Compass className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#c69738]" />
            <select
              id="home-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-8 pl-10 text-sm font-medium text-[#17221e] focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Reguler">Umroh Reguler</option>
              <option value="VIP">Umroh VIP</option>
              <option value="Plus Wisata">Umroh Plus Wisata</option>
              <option value="Ramadhan">Umroh Ramadhan</option>
              <option value="Hemat">Umroh Hemat</option>
            </select>
          </div>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="home-month"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]"
          >
            Bulan Keberangkatan
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#c69738]" />
            <select
              id="home-month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-8 pl-10 text-sm font-medium text-[#17221e] focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            >
              <option value="Semua">Semua Bulan</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-[#0b3b2e] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#13604b]"
          >
            Cari Paket
          </button>
        </div>
      </div>
    </form>
  );
}
