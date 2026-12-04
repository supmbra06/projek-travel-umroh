import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Galeri & Jadwal Manasik",
  description:
    "Lihat jadwal bimbingan manasik terdekat serta galeri dokumentasi keberangkatan dan akomodasi jamaah Hana Travel Umroh.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-3xl bg-[#0b3b2e] px-6 py-10 text-white sm:px-10">
        <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#e8c97a]">
          Dokumentasi &amp; Pembekalan Ibadah
        </span>
        <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
          Galeri Jamaah &amp; Jadwal Manasik
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm text-white/80 sm:text-base">
          Pantau agenda pembekalan manasik sebelum berangkat serta lihat
          dokumentasi nyata fasilitas hotel dan suasana ibadah di Tanah Suci.
        </p>
      </div>

      <GalleryClient />
    </div>
  );
}
