import type { Metadata } from "next";
import { ArticlesCatalogClient } from "@/components/ArticlesCatalogClient";
import { listArticles } from "@/lib/repositories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panduan Manasik & Artikel Umroh",
  description:
    "Kumpulan panduan ibadah umroh sesuai sunnah, checklist dokumen paspor dan vaksin, serta tips perjalanan ke Tanah Suci.",
};

export default async function ArticlesPage() {
  const articles = await listArticles(true);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl bg-[#0b3b2e] px-6 py-10 text-white sm:px-10">
        <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#e8c97a]">
          Pustaka Ilmu &amp; Edukasi Jamaah
        </span>
        <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
          Panduan Manasik &amp; Persiapan Ibadah
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm text-white/80 sm:text-base">
          Bekal fiqih umroh praktis, panduan dokumen imigrasi &amp; kesehatan,
          serta tips perjalanan nyaman bagi seluruh keluarga.
        </p>
      </div>

      <ArticlesCatalogClient articles={articles} />
    </div>
  );
}
