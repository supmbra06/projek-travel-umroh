"use client";

import { Clock, Search, User } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatDateID } from "@/lib/format";
import type { ArticleRecord } from "@/lib/types";

const ARTICLE_CATEGORIES = [
  "Semua",
  "Panduan Manasik",
  "Persiapan Ibadah",
  "Tips Perjalanan",
  "Berita Al-Mabrur",
];

export function ArticlesCatalogClient({
  articles,
}: {
  articles: ArticleRecord[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "Semua" && a.category !== category) return false;
      if (q) {
        const hay = `${a.title} ${a.excerpt} ${a.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [articles, search, category]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#dfd7c7] bg-white p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {ARTICLE_CATEGORIES.map((cat) => (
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
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari panduan ibadah..."
            className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2 pr-3 pl-10 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#d6cebd] bg-white p-10 text-center text-sm text-[#52605a]">
          Belum ada artikel yang sesuai dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              href={`/artikel/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6dfd1] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#f2ede3]">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
                  {article.category}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#0b3b2e] group-hover:text-[#13604b]">
                  {article.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#52605a]">
                  {article.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-[#f0eadc] pt-4 text-xs text-[#7c8a84]">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-[#c69738]" />
                    {article.author}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readMinutes} menit •{" "}
                    {formatDateID(article.publishedAt)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
