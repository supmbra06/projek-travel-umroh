import {
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { DEMO_HOTLINE_DISPLAY } from "@/lib/format";
import { BrandMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-[#184c3d] bg-[#0b3b2e] text-white print:hidden">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark light />
            <p className="text-sm leading-relaxed text-white/75">
              Penyelenggara Perjalanan Ibadah Umroh (PPIU) resmi di bawah naungan{" "}
              <strong className="text-white">
                PT Al-Mabrur Berkah Haramain
              </strong>
              . Berkomitmen menghadirkan bimbingan manasik sesuai sunnah serta
              pelayanan amanah, transparan, dan nyaman bagi seluruh jamaah.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#e8c97a]/30 bg-white/10 px-3 py-2 text-xs text-[#e8c97a]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>SK PPIU Kemenag RI No. U.284/2024 • Akreditasi A</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#e8c97a]">
              Layanan &amp; Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/paket" className="transition hover:text-[#e8c97a]">
                  Katalog Paket Umroh 2027
                </Link>
              </li>
              <li>
                <Link href="/daftar" className="transition hover:text-[#e8c97a]">
                  Pendaftaran Jamaah Online
                </Link>
              </li>
              <li>
                <Link
                  href="/cek-booking"
                  className="transition hover:text-[#e8c97a]"
                >
                  Cek Status Booking &amp; Visa
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator"
                  className="transition hover:text-[#e8c97a]"
                >
                  Kalkulator Tabungan Umroh
                </Link>
              </li>
              <li>
                <Link href="/artikel" className="transition hover:text-[#e8c97a]">
                  Panduan Manasik &amp; Artikel
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="transition hover:text-[#e8c97a]">
                  Galeri &amp; Jadwal Manasik
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="transition hover:text-[#e8c97a]">
                  Profil &amp; Legalitas Travel
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#e8c97a]">
              Kantor Pusat Jakarta
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e8c97a]" />
                <span>
                  Graha Al-Mabrur Haramain, Jl. Kemang Raya No. 88, Jakarta
                  Selatan 12730
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e8c97a]" />
                <span>{DEMO_HOTLINE_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#e8c97a]" />
                <span>salam@almabrurwisata.id</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#e8c97a]" />
                <span>Senin – Sabtu: 08.30 – 17.00 WIB</span>
              </li>
            </ul>
          </div>

          {/* Banking & Legality Trust */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#e8c97a]">
              Rekening Resmi Perusahaan
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-white/75">
              Seluruh pembayaran jamaah hanya ditransfer ke rekening resmi atas
              nama <strong>PT Al-Mabrur Berkah Haramain</strong>:
            </p>
            <div className="mt-3 space-y-2">
              <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between font-bold text-[#e8c97a]">
                  <span>Bank Syariah Indonesia (BSI)</span>
                  <Building2 className="h-3.5 w-3.5" />
                </div>
                <p className="mt-0.5 font-mono text-sm text-white">
                  7188 0024 8890
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between font-bold text-[#e8c97a]">
                  <span>Bank Mandiri</span>
                  <Building2 className="h-3.5 w-3.5" />
                </div>
                <p className="mt-0.5 font-mono text-sm text-white">
                  127 000 9821 445
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} PT Al-Mabrur Berkah Haramain
            (Al-Mabrur Wisata). Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <span>SISKOPATUH Terintegrasi</span>
            <span>•</span>
            <Link href="/admin" className="text-white/80 hover:text-[#e8c97a]">
              Login Pengelola
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
