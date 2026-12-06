import {
  Award,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ConsultationSection } from "@/components/ConsultationSection";
import { DEMO_HOTLINE_DISPLAY } from "@/lib/format";

export const metadata: Metadata = {
  title: "Tentang Kami & Legalitas",
  description:
    "Mengenal PT Al-Mabrur Berkah Haramain (Al-Mabrur Wisata), legalitas resmi PPIU Kemenag RI, pembimbing ibadah, dan komitmen 5 Pasti Umroh.",
};

const ASATIDZ = [
  {
    name: "KH. Dr. Syarif Hidayatullah, Lc., M.A.",
    role: "Dewan Pembimbing Syariah & Manasik",
    bio: "Alumni Universitas Islam Madinah dengan pengalaman membimbing lebih dari 80 rombongan jamaah Haji dan Umroh.",
  },
  {
    name: "Ust. H. Ahmad Ridwan, Lc., M.A.",
    role: "Ketua Tim Muthawwif Haramain",
    bio: "Berpengalaman mendampingi jamaah keluarga dan lansia dengan pendekatan fiqih ibadah yang tenang dan mudah dipahami.",
  },
  {
    name: "Ust. H. Fahmi Al-Faruq, Lc.",
    role: "Pembimbing Umroh Plus Wisata Sejarah Islam",
    bio: "Spesialis tadabbur sirah nabawiyah & sejarah peradaban Islam untuk rute Turki, Yordania, dan Masjidil Aqsa.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#0b3b2e] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#e8c97a]">
                <ShieldCheck className="h-4 w-4" />
                PT Al-Mabrur Berkah Haramain
              </span>
              <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
                Melayani Tamu Allah dengan Amanah, Ilmu &amp; Sepenuh Hati
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Didirikan dengan niat membantu umat Muslim Indonesia menunaikan
                ibadah Umroh dan wisata halal secara tertib, nyaman, dan
                terbebas dari kekhawatiran teknis. Setiap rupiah biaya dan
                dokumen jamaah kami kelola secara transparan melalui sistem
                terintegrasi.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/paket"
                  className="rounded-xl bg-[#c69738] px-5 py-3 text-sm font-bold text-white hover:bg-[#b5872b]"
                >
                  Lihat Program Keberangkatan
                </Link>
                <Link
                  href="/cek-booking"
                  className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Cek Status Pendaftaran
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="/images/jamaah-keberangkatan.jpg"
                  alt="Keluarga jamaah Al-Mabrur Wisata di bandara"
                  className="h-80 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legality & Compliance */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6">
            <Award className="h-8 w-8 text-[#c69738]" />
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#0b3b2e]">
              Legalitas PPIU Resmi
            </h2>
            <p className="mt-2 text-sm text-[#52605a]">
              Izin Penyelenggara Perjalanan Ibadah Umroh Kementerian Agama RI{" "}
              <strong className="text-[#0b3b2e]">No. U.284 Tahun 2024</strong>{" "}
              dengan predikat Akreditasi A dan keanggotaan aktif AMPHURI.
            </p>
          </div>
          <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6">
            <Building2 className="h-8 w-8 text-[#c69738]" />
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#0b3b2e]">
              Kantor &amp; Manasik Tetap
            </h2>
            <p className="mt-2 text-sm text-[#52605a]">
              Memiliki kantor pusat milik sendiri di Kemang Raya, Jakarta
              Selatan serta ruang aula manasik yang nyaman untuk pembekalan
              sebelum keberangkatan.
            </p>
          </div>
          <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6">
            <Users className="h-8 w-8 text-[#c69738]" />
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#0b3b2e]">
              Komitmen 5 Pasti Umroh
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm text-[#52605a]">
              {[
                "Pasti Travelnya Berizin Kemenag",
                "Pasti Jadwal & Rute Penerbangannya",
                "Pasti Hotel Dekat Masjid",
                "Pasti Visanya Terbit Tepat Waktu",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Asatidz & Muthawwif */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-[#0b3b2e]">
          Dewan Pembimbing Ibadah &amp; Muthawwif
        </h2>
        <p className="mt-1.5 text-sm text-[#52605a]">
          Setiap keberangkatan dibimbing langsung oleh asatidz berpengalaman dan
          ramah terhadap seluruh rentang usia.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ASATIDZ.map((ust) => (
            <div
              key={ust.name}
              className="rounded-2xl border border-[#e6dfd1] bg-white p-6"
            >
              <span className="inline-block rounded-lg bg-[#0b3b2e]/10 px-3 py-1 text-xs font-bold text-[#0b3b2e]">
                {ust.role}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#0b3b2e]">
                {ust.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52605a]">
                {ust.bio}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dfd7c7] bg-white p-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0b3b2e]">
              <MapPin className="h-4 w-4 text-[#c69738]" />
              Graha Al-Mabrur Haramain • Jl. Kemang Raya No. 88, Jakarta Selatan
            </div>
            <div className="flex items-center gap-2 text-sm text-[#52605a]">
              <Phone className="h-4 w-4 text-[#c69738]" />
              Hotline {DEMO_HOTLINE_DISPLAY} • Senin – Sabtu 08.30 – 17.00 WIB
            </div>
          </div>
          <Link
            href="/daftar"
            className="rounded-xl bg-[#0b3b2e] px-5 py-3 text-sm font-bold text-white hover:bg-[#13604b]"
          >
            Daftar Keberangkatan
          </Link>
        </div>
      </section>

      <ConsultationSection />
    </div>
  );
}
