import type { Metadata } from "next";
import { PackageCatalogClient } from "@/components/PackageCatalogClient";
import { listPackages } from "@/lib/repositories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog Paket Umroh 2027",
  description:
    "Jelajahi daftar lengkap paket Umroh Reguler, VIP Haram View, Umroh Ramadhan, dan Umroh Plus Wisata Muslim dari Hana Travel Umroh.",
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; month?: string }>;
}) {
  const params = await searchParams;
  const packages = await listPackages();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl bg-[#0b3b2e] px-6 py-10 text-white sm:px-10">
        <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#e8c97a]">
          Jadwal Keberangkatan Resmi
        </span>
        <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
          Katalog Paket Umroh &amp; Halal Tour
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          Bandingkan fasilitas hotel, jarak menuju Masjidil Haram &amp; Nabawi,
          maskapai direct flight, serta pilihan kamar Quad, Triple, dan Double.
        </p>
      </div>

      <PackageCatalogClient
        packages={packages}
        initialSearch={params.search ?? ""}
        initialCategory={params.category ?? "Semua"}
        initialMonth={params.month ?? "Semua"}
      />
    </div>
  );
}
