import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  FileCheck2,
  HeartHandshake,
  PlaneTakeoff,
  Quote,
  SearchCheck,
  ShieldCheck,
  Star,
} from "lucide-react";
import Link from "next/link";
import { ConsultationSection } from "@/components/ConsultationSection";
import { HomePackagesSection } from "@/components/HomePackagesSection";
import { HomeSearchBar } from "@/components/HomeSearchBar";
import { formatDateID } from "@/lib/format";
import {
  listArticles,
  listPackages,
  listTestimonials,
} from "@/lib/repositories";

export const dynamic = "force-dynamic";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Resmi PPIU Kemenag",
    desc: "Izin No. U.284/2024 Akreditasi A & terhubung langsung ke sistem SISKOPATUH.",
  },
  {
    icon: PlaneTakeoff,
    title: "Direct Flight & Kereta Cepat",
    desc: "Penerbangan nyaman Saudia/Garuda & Kereta Cepat Haramain Madinah–Makkah.",
  },
  {
    icon: Building2,
    title: "Hotel Pelataran Masjid",
    desc: "Jarak hotel 0–100m dari Masjidil Haram & Nabawi, ramah bagi lansia & keluarga.",
  },
  {
    icon: BookOpen,
    title: "Bimbingan Sesuai Sunnah",
    desc: "Manasik intensif & didampingi Ustadz/Muthawwif alumni Timur Tengah.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Pilih Paket & Booking Online",
    desc: "Pilih jadwal, tipe kamar Quad/Triple/Double, dan kunci kursi dengan DP ringan.",
  },
  {
    step: "02",
    title: "Pantau Dokumen & Visa Live",
    desc: "Lacak kelengkapan KTP, paspor, vaksin meningitis, hingga terbitnya Visa via Kode Booking.",
  },
  {
    step: "03",
    title: "Manasik & Perlengkapan",
    desc: "Ikuti manasik teori & praktik serta terima koper eksklusif dan buku doa sebelum berangkat.",
  },
  {
    step: "04",
    title: "Ibadah Khusyuk di Tanah Suci",
    desc: "Pendampingan penuh sejak di bandara Indonesia, Tasreh Raudhah, hingga kembali ke Tanah Air.",
  },
];

export default async function HomePage() {
  const [packages, articles, testimonials] = await Promise.all([
    listPackages(),
    listArticles(true),
    listTestimonials(),
  ]);

  const uniqueMonths = Array.from(
    new Set(packages.map((p) => p.departureMonth)),
  );

  return (
    <div className="pb-6">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0b3b2e] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-makkah.jpg"
            alt="Masjidil Haram Makkah pada waktu matahari terbit"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#07291f]/95 via-[#0b3b2e]/80 to-[#0b3b2e]/35" />
          <div className="absolute inset-0 bg-linear-to-t from-[#07291f] via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8c97a]/40 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#e8c97a] backdrop-blur-sm">
              <Award className="h-4 w-4" />
              <span>5 Pasti Umroh Kemenag RI • Akreditasi A</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Wujudkan Niat Suci ke{" "}
              <span className="text-[#e8c97a]">Baitullah</span> dengan Tenang &amp;
              Terencana
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Bersama <strong>Al-Mabrur Wisata</strong>, nikmati perjalanan
              ibadah yang amanah, transparan, hotel tepat di pelataran masjid,
              dan bimbingan manasik sesuai tuntunan sunnah Rasulullah SAW.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/paket"
                className="inline-flex items-center gap-2 rounded-xl bg-[#c69738] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#b5872b]"
              >
                Jelajahi Paket Umroh
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cek-booking"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <SearchCheck className="h-4 w-4 text-[#e8c97a]" />
                Cek Status Booking
              </Link>
            </div>

            {/* Trust Numbers */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-[#e8c97a]">
                  12.400+
                </div>
                <div className="text-xs text-white/75">Jamaah Terberangkat</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#e8c97a]">
                  100%
                </div>
                <div className="text-xs text-white/75">Kepastian Visa &amp; Tiket</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#e8c97a]">
                  4.9/5
                </div>
                <div className="text-xs text-white/75">Kepuasan Layanan</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING SEARCH BAR */}
      <div className="px-4 sm:px-6 lg:px-8">
        <HomeSearchBar months={uniqueMonths} />
      </div>

      {/* 5 PASTI UMROH PILLARS */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#e6dfd1] bg-white p-5 shadow-xs transition hover:border-[#c69738]/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b3b2e]/10 text-[#0b3b2e]">
                  <Icon className="h-5 w-5 text-[#c69738]" />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#0b3b2e]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#52605a]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PACKAGES CATALOG PREVIEW */}
      <HomePackagesSection packages={packages} />

      {/* EXPERIENCE & 4-STEP JOURNEY */}
      <section className="islamic-pattern-bg border-y border-[#e6dfd1] bg-[#f2ede3]/70 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#dfd7c7] shadow-md">
                <img
                  src="/images/madinah-nabawi.jpg"
                  alt="Masjid Nabawi Madinah saat senja"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#dfd7c7] shadow-md">
                <img
                  src="/images/hotel-makkah.jpg"
                  alt="Kamar hotel bintang 5 menghadap Masjidil Haram"
                  className="h-64 w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#dfd7c7] bg-white px-5 py-4 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b3b2e] text-[#e8c97a]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0b3b2e]">
                    Pendampingan Tasreh Raudhah &amp; Lansia
                  </p>
                  <p className="text-xs text-[#52605a]">
                    Rasio pembimbing 1 Ustadz : 18–22 jamaah
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
              Alur Pelayanan Transparan
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-4xl">
              Dari Pendaftaran Hingga Pulang, Semua Terpantau Rapi
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52605a] sm:text-base">
              Kami menggabungkan pelayanan kekeluargaan khas travel amanah
              dengan sistem tracking digital sehingga jamaah &amp; keluarga di
              rumah selalu tenang memantau setiap tahapan.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {JOURNEY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#dfd7c7] bg-white p-5"
                >
                  <span className="inline-block rounded-lg bg-[#0b3b2e] px-2.5 py-1 font-mono text-xs font-bold text-[#e8c97a]">
                    LANGKAH {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0b3b2e]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#52605a]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SAVINGS CALCULATOR BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0b3b2e] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#e8c97a]">
                <Calculator className="h-3.5 w-3.5" />
                Perencana Tabungan &amp; Cicilan Syariah
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Rencanakan Tabungan Umroh Anda Mulai Hari Ini
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                Hitung berapa setoran bulanan ideal untuk mencapai paket impian
                Anda dan keluarga. Tersedia program tabungan fleksibel tanpa
                bunga &amp; tanpa denda.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-xs text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#e8c97a]" />
                  Bebas Riba &amp; Denda
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#e8c97a]" />
                  Kunci Seat dengan DP Ringan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#e8c97a]" />
                  Simulasi Real-Time Sesuai Harga Paket
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/kalkulator"
                className="inline-flex items-center gap-2 rounded-xl bg-[#c69738] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#b5872b]"
              >
                <Calculator className="h-4 w-4" />
                Buka Kalkulator Umroh
              </Link>
              <Link
                href="/cek-booking"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <FileCheck2 className="h-4 w-4 text-[#e8c97a]" />
                Lacak Kode Booking
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
            Suara Hati Jamaah
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-4xl">
            Kisah &amp; Testimoni Alumni Jamaah Al-Mabrur Wisata
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#52605a]">
            Kepercayaan ribuan keluarga Indonesia menjadi amanah terbesar kami
            dalam setiap keberangkatan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e6dfd1] bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#c69738]">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#c69738] text-[#c69738]"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#e6dfd1]" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#394842] italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3.5 border-t border-[#f0eadc] pt-4">
                <img
                  src={item.imageUrl}
                  alt={item.jamaahName}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-[#c69738]/30"
                />
                <div>
                  <div className="text-sm font-bold text-[#0b3b2e]">
                    {item.jamaahName}
                  </div>
                  <div className="text-xs text-[#52605a]">
                    {item.originCity} • {item.packageTaken} ({item.departureLabel})
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ARTICLES / PANDUAN MANASIK */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
              Edukasi &amp; Bekal Ibadah
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-4xl">
              Panduan Manasik &amp; Persiapan Umroh
            </h2>
          </div>
          <Link
            href="/artikel"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b3b2e] hover:text-[#13604b]"
          >
            Baca Semua Artikel
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {articles.slice(0, 4).map((article) => (
            <Link
              key={article.id}
              href={`/artikel/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6dfd1] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-16/10 overflow-hidden bg-[#f2ede3]">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#c69738]">
                  <span>{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#52605a]">
                    <Clock className="h-3 w-3" />
                    {article.readMinutes} mnt
                  </span>
                </div>
                <h3 className="mt-2 line-clamp-2 font-serif text-xl font-bold text-[#0b3b2e] group-hover:text-[#13604b]">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52605a]">
                  {article.excerpt}
                </p>
                <span className="mt-auto pt-3 text-[11px] font-medium text-[#7c8a84]">
                  {formatDateID(article.publishedAt)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ + CONSULTATION */}
      <ConsultationSection />
    </div>
  );
}
