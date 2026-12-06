"use client";

import { Calendar, MapPin, Video, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const GALLERY_PHOTOS = [
  {
    src: "/images/hero-makkah.jpg",
    title: "Pelataran Masjidil Haram & Ka'bah Saat Fajar",
    caption: "Rombongan Umroh Reguler 9 Hari sebelum melaksanakan Thawaf Sunnah.",
    category: "Makkah",
  },
  {
    src: "/images/madinah-nabawi.jpg",
    title: "Pelataran Payung Masjid Nabawi Madinah",
    caption: "Suasana senja yang syahdu sebelum kajian sirah dan masuk Raudhah.",
    category: "Madinah",
  },
  {
    src: "/images/jamaah-keberangkatan.jpg",
    title: "Pelepasan Rombongan Keluarga di Terminal 3",
    caption:
      "Seragam batik & jaket resmi Al-Mabrur Wisata saat briefing keberangkatan.",
    category: "Keberangkatan",
  },
  {
    src: "/images/hotel-makkah.jpg",
    title: "Akomodasi Kamar Bintang 5 Menghadap Pelataran",
    caption: "Kenyamanan istirahat untuk jamaah keluarga & orang tua lansia.",
    category: "Akomodasi",
  },
  {
    src: "/images/istanbul-turki.jpg",
    title: "Ziarah Sejarah Utsmani — Blue Mosque & Hagia Sophia",
    caption: "Program Umroh Plus Turki 12 Hari bersama Tour Leader berpengalaman.",
    category: "Plus Wisata",
  },
  {
    src: "/images/aqsa-jerusalem.jpg",
    title: "Kompleks Suci Masjidil Aqsa & Qubbah As-Sakhrah",
    caption: "Perjalanan mulia tiga masjid suci dalam paket Umroh Plus Aqsa.",
    category: "Plus Wisata",
  },
];

const MANASIK_SCHEDULES = [
  {
    title: "Manasik Teori & Fiqih Umroh Batch Januari 2027",
    date: "Sabtu, 9 Januari 2027 • 09.00 – 12.00 WIB",
    mode: "Tatap Muka (Graha Al-Mabrur Kemang)",
    ustadz: "KH. Dr. Syarif Hidayatullah, Lc., M.A.",
    isOnline: false,
  },
  {
    title: "Simulasi Praktik Ihram, Thawaf & Sa'i + Pembagian Koper",
    date: "Ahad, 10 Januari 2027 • 08.30 – 12.30 WIB",
    mode: "Tatap Muka (Aula Manasik Kemang)",
    ustadz: "Ust. H. Ahmad Ridwan, Lc., M.A.",
    isOnline: false,
  },
  {
    title: "Pembekalan Persiapan Kesehatan, Tasreh & Imigrasi",
    date: "Rabu, 27 Januari 2027 • 19.30 – 21.00 WIB",
    mode: "Live Online via Zoom Meeting",
    ustadz: "Tim Operasional & dr. Siti Rahmah",
    isOnline: true,
  },
];

export function GalleryClient() {
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof GALLERY_PHOTOS)[number] | null
  >(null);

  return (
    <div className="space-y-14">
      {/* Manasik Schedule Section */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
              Pembekalan Jamaah Terdaftar
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#0b3b2e]">
              Jadwal Bimbingan Manasik Terdekat
            </h2>
          </div>
          <Link
            href="/#konsultasi"
            className="text-xs font-bold text-[#0b3b2e] underline hover:text-[#13604b]"
          >
            Tanya Jadwal Manasik Cabang →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {MANASIK_SCHEDULES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-[#dfd7c7] bg-white p-5 shadow-xs"
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                    item.isOnline
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-[#f5ebd1] text-[#8a6319]"
                  }`}
                >
                  {item.isOnline ? (
                    <Video className="h-3 w-3" />
                  ) : (
                    <MapPin className="h-3 w-3" />
                  )}
                  {item.mode}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#0b3b2e]">
                  {item.title}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#52605a]">
                  <Calendar className="h-3.5 w-3.5 text-[#c69738]" />
                  {item.date}
                </p>
              </div>
              <div className="mt-4 border-t border-[#f0eadc] pt-3 text-xs text-[#394842]">
                Pemateri: <strong>{item.ustadz}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Gallery with Lightbox */}
      <section>
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
            Dokumentasi Perjalanan
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#0b3b2e]">
            Galeri Keberangkatan &amp; Tanah Suci
          </h2>
          <p className="mt-1 text-sm text-[#52605a]">
            Klik foto untuk melihat detail dokumentasi fasilitas dan suasana
            ibadah jamaah Al-Mabrur Wisata.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.title}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group overflow-hidden rounded-2xl border border-[#e6dfd1] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f2ede3]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0b3b2e]">
                  {photo.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold text-[#0b3b2e]">
                  {photo.title}
                </h3>
                <p className="mt-1 text-xs text-[#52605a]">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Tutup pratinjau"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
                {selectedPhoto.category}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#0b3b2e]">
                {selectedPhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#52605a]">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
