import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDateID } from "@/lib/format";
import { getArticleBySlug, listArticles } from "@/lib/repositories";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getArticleBySlug(slug),
    listArticles(true),
  ]);

  if (!article) notFound();

  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const paragraphs = article.content.split(/\n\n+/);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/artikel"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52605a] hover:text-[#0b3b2e]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Daftar Panduan
      </Link>

      <article className="mt-5 overflow-hidden rounded-3xl border border-[#e6dfd1] bg-white shadow-xs">
        <div className="aspect-21/9 w-full overflow-hidden bg-[#f2ede3]">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <span className="inline-block rounded-full bg-[#f5ebd1] px-3.5 py-1 text-xs font-bold text-[#8a6319]">
            {article.category}
          </span>
          <h1 className="mt-3 font-serif text-3xl leading-tight font-bold text-[#0b3b2e] sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#f0eadc] pb-6 text-xs font-medium text-[#52605a]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#c69738]" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#c69738]" />
              {formatDateID(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#c69738]" />
              Waktu baca ±{article.readMinutes} menit
            </span>
          </div>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#2f3d37]">
            {paragraphs.map((block, index) => (
              <p key={index} className="whitespace-pre-line">
                {block}
              </p>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
            Bacaan Terkait Lainnya
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/artikel/${item.slug}`}
                className="rounded-2xl border border-[#e6dfd1] bg-white p-4 transition hover:border-[#c69738]"
              >
                <span className="text-[11px] font-bold text-[#c69738]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-lg font-bold text-[#0b3b2e]">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
