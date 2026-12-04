import { ArrowLeft, Calendar, MapPin, Plane } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PackageDetailClient } from "@/components/PackageDetailClient";
import { formatDateID } from "@/lib/format";
import { getPackageBySlug } from "@/lib/repositories";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Paket Tidak Ditemukan" };
  return {
    title: pkg.title,
    description: pkg.subtitle,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/paket"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52605a] hover:text-[#0b3b2e]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Katalog Paket
      </Link>

      <div className="mt-4 mb-8">
        <span className="inline-block rounded-full border border-[#c69738]/40 bg-[#f5ebd1]/60 px-3 py-1 text-xs font-bold text-[#8a6319]">
          {pkg.category} • {pkg.durationDays} Hari
        </span>
        <h1 className="mt-2.5 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-5xl">
          {pkg.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#52605a] sm:text-base">
          {pkg.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#394842]">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 shadow-xs">
            <Calendar className="h-3.5 w-3.5 text-[#c69738]" />
            Berangkat: {formatDateID(pkg.departureDate)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 shadow-xs">
            <MapPin className="h-3.5 w-3.5 text-[#c69738]" />
            {pkg.departureCity}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 shadow-xs">
            <Plane className="h-3.5 w-3.5 text-[#c69738]" />
            {pkg.airline}
          </span>
        </div>
      </div>

      <PackageDetailClient pkg={pkg} />
    </div>
  );
}
