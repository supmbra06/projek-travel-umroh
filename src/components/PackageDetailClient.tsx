  "use client";

import {
  BedDouble,
  Check,
  ChevronDown,
  MessageCircle,
  Minus,
  Plus,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  buildWhatsAppLink,
  formatIDR,
  hasConfiguredWhatsApp,
} from "@/lib/format";
import type { RoomType, UmrohPackage } from "@/lib/types";

export function PackageDetailClient({ pkg }: { pkg: UmrohPackage }) {
  const images =
    pkg.gallery.length > 0 ? pkg.gallery : [pkg.imageUrl];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [selectedRoom, setSelectedRoom] = useState<RoomType>("Quad");
  const [pax, setPax] = useState(2);
  const [openDay, setOpenDay] = useState<number | null>(1);

  const unitPriceMap: Record<RoomType, number> = {
    Quad: pkg.priceQuad,
    Triple: pkg.priceTriple,
    Double: pkg.priceDouble,
  };

  const unitPrice = unitPriceMap[selectedRoom];
  const totalAmount = unitPrice * pax;
  const totalDp = pkg.dpAmount * pax;

  const waMessage = buildWhatsAppLink(
    `Assalamu'alaikum Hana Travel Umroh, saya tertarik dengan paket "${pkg.title}" (${selectedRoom}, ${pax} jamaah). Mohon info ketersediaan seat & jadwal manasiknya.`,
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* LEFT MAIN DETAILS */}
      <div className="space-y-8 lg:col-span-8">
        {/* Gallery */}
        <div className="overflow-hidden rounded-3xl border border-[#e6dfd1] bg-white p-3 shadow-xs">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#f2ede3]">
            <img
              src={activeImage}
              alt={pkg.title}
              className="h-full w-full object-cover"
            />
            {pkg.badge && (
              <span className="absolute top-4 left-4 rounded-full bg-[#c69738] px-4 py-1.5 text-xs font-bold text-white shadow">
                {pkg.badge}
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activeImage === img
                      ? "border-[#0b3b2e]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${pkg.title} preview ${i + 1}`}
                    className="h-20 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Highlights */}
        <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6 shadow-xs sm:p-7">
          <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
            Keunggulan Program Ini
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pkg.highlights.map((hl) => (
              <li
                key={hl}
                className="flex items-start gap-2.5 rounded-xl bg-[#faf8f5] p-3.5 text-sm text-[#394842]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#13604b]" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hotel & Flight Details */}
        <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6 shadow-xs sm:p-7">
          <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
            Akomodasi Hotel &amp; Transportasi
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#ebe4d5] bg-[#faf8f5] p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
                Hotel Makkah • {"★".repeat(pkg.hotelMakkahStars)}
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#0b3b2e]">
                {pkg.hotelMakkah}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#52605a]">
                {pkg.hotelMakkahDistance}
              </p>
            </div>
            <div className="rounded-2xl border border-[#ebe4d5] bg-[#faf8f5] p-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
                Hotel Madinah • {"★".repeat(pkg.hotelMadinahStars)}
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#0b3b2e]">
                {pkg.hotelMadinah}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#52605a]">
                {pkg.hotelMadinahDistance}
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-[#ebe4d5] bg-[#f2ede3]/60 px-5 py-4 text-sm text-[#394842]">
            <strong className="text-[#0b3b2e]">Pembimbing Ibadah:</strong>{" "}
            {pkg.muthawwif} •{" "}
            <strong className="text-[#0b3b2e]">Maskapai:</strong> {pkg.airline}
          </div>
        </div>

        {/* Day-by-Day Itinerary */}
        <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6 shadow-xs sm:p-7">
          <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
            Rencana Perjalanan (Itinerary {pkg.durationDays} Hari)
          </h2>
          <p className="mt-1 text-xs text-[#52605a]">
            Jadwal dapat menyesuaikan situasi lapangan di Arab Saudi tanpa
            mengurangi kekhusyukan ibadah dan rukun umroh.
          </p>
          <div className="mt-5 space-y-2.5">
            {pkg.itinerary.map((item) => {
              const isOpen = openDay === item.day;
              return (
                <div
                  key={item.day}
                  className="overflow-hidden rounded-2xl border border-[#ebe4d5]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenDay(isOpen ? null : item.day)}
                    className="flex w-full items-center justify-between gap-4 bg-[#faf8f5] px-4 py-3.5 text-left transition hover:bg-[#f2ede3]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-[#0b3b2e] px-2.5 py-1 text-xs font-bold text-[#e8c97a]">
                        Hari {item.day}
                      </span>
                      <div>
                        <span className="block text-sm font-bold text-[#0b3b2e]">
                          {item.title}
                        </span>
                        <span className="block text-[11px] font-medium text-[#c69738]">
                          {item.city}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#52605a] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="bg-white px-5 py-4 text-sm leading-relaxed text-[#4b5a54]">
                      {item.description}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Included vs Excluded */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-emerald-200 bg-white p-6">
            <h3 className="font-serif text-xl font-bold text-[#0b3b2e]">
              Sudah Termasuk Paket
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#394842]">
              {pkg.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-white p-6">
            <h3 className="font-serif text-xl font-bold text-[#0b3b2e]">
              Belum Termasuk Paket
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#394842]">
              {pkg.excluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* RIGHT STICKY BOOKING CALCULATOR */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-md">
          <div className="flex items-center justify-between border-b border-[#f0eadc] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#52605a]">
                Sisa Kuota
              </span>
              <div className="mt-0.5 flex items-center gap-1.5 text-lg font-extrabold text-[#0b3b2e]">
                <Users className="h-4 w-4 text-[#c69738]" />
                {pkg.quotaRemaining} dari {pkg.quotaTotal} Seat
              </div>
            </div>
            <span className="rounded-full bg-[#0b3b2e]/10 px-3 py-1 text-xs font-bold text-[#0b3b2e]">
              {pkg.durationDays} Hari
            </span>
          </div>

          {/* Room Type Picker */}
          <div className="mt-5">
            <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#52605a]">
              <BedDouble className="h-4 w-4 text-[#c69738]" />
              Pilih Tipe Kamar
            </label>
            <div className="space-y-2">
              {(
                [
                  {
                    type: "Quad" as const,
                    desc: "1 Kamar 4 Jamaah (Paling Hemat)",
                    price: pkg.priceQuad,
                  },
                  {
                    type: "Triple" as const,
                    desc: "1 Kamar 3 Jamaah",
                    price: pkg.priceTriple,
                  },
                  {
                    type: "Double" as const,
                    desc: "1 Kamar 2 Jamaah (Suami-Istri / Privat)",
                    price: pkg.priceDouble,
                  },
                ] as const
              ).map((option) => {
                const active = selectedRoom === option.type;
                return (
                  <button
                    key={option.type}
                    type="button"
                    onClick={() => setSelectedRoom(option.type)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-[#0b3b2e] bg-[#0b3b2e]/5 ring-1 ring-[#0b3b2e]"
                        : "border-[#dcd4c4] hover:bg-[#faf8f5]"
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold text-[#0b3b2e]">
                        Sekamar Ber-{option.type === "Quad" ? "4" : option.type === "Triple" ? "3" : "2"} ({option.type})
                      </span>
                      <span className="block text-[11px] text-[#52605a]">
                        {option.desc}
                      </span>
                    </div>
                    <span className="text-sm font-extrabold text-[#0b3b2e]">
                      {formatIDR(option.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Jamaah Count */}
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#faf8f5] px-4 py-3">
            <div>
              <span className="block text-xs font-bold text-[#0b3b2e]">
                Jumlah Jamaah
              </span>
              <span className="text-[11px] text-[#52605a]">
                Maks. {Math.min(10, pkg.quotaRemaining)} orang per booking
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi jamaah"
                onClick={() => setPax((p) => Math.max(1, p - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dcd4c4] bg-white text-[#0b3b2e] hover:bg-[#f2ede3]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-extrabold text-[#0b3b2e]">
                {pax}
              </span>
              <button
                type="button"
                aria-label="Tambah jamaah"
                onClick={() =>
                  setPax((p) => Math.min(Math.max(1, pkg.quotaRemaining), 10, p + 1))
                }
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dcd4c4] bg-white text-[#0b3b2e] hover:bg-[#f2ede3]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Calculation Summary */}
          <div className="mt-5 space-y-2 border-t border-[#f0eadc] pt-4 text-sm">
            <div className="flex justify-between text-[#52605a]">
              <span>
                Harga {selectedRoom} x {pax}
              </span>
              <span className="font-semibold text-[#17221e]">
                {formatIDR(totalAmount)}
              </span>
            </div>
            <div className="flex justify-between text-[#52605a]">
              <span>Minimum DP Booking</span>
              <span className="font-bold text-[#c69738]">
                {formatIDR(totalDp)}
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {pkg.quotaRemaining > 0 ? (
              <Link
                href={`/daftar?package=${pkg.slug}&room=${selectedRoom}&pax=${pax}`}
                className="flex w-full items-center justify-center rounded-xl bg-[#0b3b2e] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#13604b]"
              >
                Booking Kursi Sekarang
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-gray-300 px-5 py-3.5 text-sm font-bold text-gray-600"
              >
                Kuota Penuh
              </button>
            )}

            {hasConfiguredWhatsApp() ? (
              <a
                href={waMessage}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d6cebd] bg-[#faf8f5] px-5 py-3 text-sm font-bold text-[#0b3b2e] transition hover:bg-[#f2ede3]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Tanya Konsultan via WhatsApp
              </a>
            ) : (
              <Link
                href="/#konsultasi"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d6cebd] bg-[#faf8f5] px-5 py-3 text-sm font-bold text-[#0b3b2e] transition hover:bg-[#f2ede3]"
              >
                <MessageCircle className="h-4 w-4 text-[#c69738]" />
                Tanya Konsultan Online
              </Link>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
