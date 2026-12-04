import {
  Building,
  Calendar,
  Check,
  GitCompareArrows,
  MapPin,
  Plane,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";
import { formatDateID, formatShortIDR } from "@/lib/format";
import type { UmrohPackage } from "@/lib/types";

interface PackageCardProps {
  pkg: UmrohPackage;
  isCompared?: boolean;
  onToggleCompare?: (pkg: UmrohPackage) => void;
}

export function PackageCard({
  pkg,
  isCompared = false,
  onToggleCompare,
}: PackageCardProps) {
  const seatPct = Math.max(
    6,
    Math.min(100, Math.round((pkg.quotaRemaining / pkg.quotaTotal) * 100)),
  );
  const lowSeat = pkg.quotaRemaining <= 10;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e6dfd1] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c69738]/60 hover:shadow-lg">
      {/* Image Header */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-[#f2ede3]">
        <img
          src={pkg.imageUrl}
          alt={pkg.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0b3b2e]/85 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0b3b2e] shadow-sm">
            {pkg.category} • {pkg.durationDays} Hari
          </span>
          {pkg.badge && (
            <span className="rounded-full bg-[#c69738] px-3 py-1 text-xs font-bold text-white shadow-sm">
              {pkg.badge}
            </span>
          )}
        </div>

        {/* Bottom Overlay Info */}
        <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between text-white">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-black/40 px-2.5 py-1 text-xs backdrop-blur-sm">
            <Calendar className="h-3.5 w-3.5 text-[#e8c97a]" />
            <span>{formatDateID(pkg.departureDate)}</span>
          </div>
          <div
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold backdrop-blur-sm ${
              lowSeat
                ? "bg-amber-500/95 text-white"
                : "bg-emerald-950/75 text-[#e8c97a]"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Sisa {pkg.quotaRemaining} Seat</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl leading-snug font-bold text-[#0b3b2e] transition group-hover:text-[#13604b]">
          <Link href={`/paket/${pkg.slug}`}>{pkg.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[#52605a]">
          {pkg.subtitle}
        </p>

        {/* Key Specs */}
        <div className="mt-4 space-y-2 rounded-xl bg-[#faf8f5] p-3.5 text-xs text-[#394842]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#52605a]">
              <Plane className="h-3.5 w-3.5 text-[#c69738]" />
              Maskapai
            </span>
            <span className="font-semibold text-[#17221e]">{pkg.airline}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#52605a]">
              <MapPin className="h-3.5 w-3.5 text-[#c69738]" />
              Keberangkatan
            </span>
            <span className="font-semibold text-[#17221e]">
              {pkg.departureCity}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#52605a]">
              <Building className="h-3.5 w-3.5 text-[#c69738]" />
              Makkah
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#17221e]">
              <span className="max-w-35 truncate">{pkg.hotelMakkah}</span>
              <span className="inline-flex items-center text-[#c69738]">
                <Star className="h-3 w-3 fill-[#c69738]" />
                {pkg.hotelMakkahStars}
              </span>
            </span>
          </div>
        </div>

        {/* Seat Quota Bar */}
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-[#52605a]">
            <span>Ketersediaan Kuota Rombongan</span>
            <span>
              {pkg.quotaRemaining}/{pkg.quotaTotal} kursi
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ebe4d5]">
            <div
              className={`h-full rounded-full ${
                lowSeat ? "bg-amber-500" : "bg-[#13604b]"
              }`}
              style={{ width: `${seatPct}%` }}
            />
          </div>
        </div>

        {/* Price & Actions */}
        <div className="mt-auto border-t border-[#efe9dc] pt-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#52605a]">
                Mulai dari (Quad)
              </span>
              <span className="text-xl font-extrabold text-[#0b3b2e]">
                {formatShortIDR(pkg.priceQuad)}
              </span>
              <span className="block text-[11px] text-[#52605a]">
                DP ringan {formatShortIDR(pkg.dpAmount)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/paket/${pkg.slug}`}
                className="rounded-xl border border-[#d6cebd] bg-white px-3 py-2 text-xs font-bold text-[#0b3b2e] transition hover:bg-[#f2ede3]"
              >
                Detail
              </Link>
              <Link
                href={`/daftar?package=${pkg.slug}`}
                className="rounded-xl bg-[#0b3b2e] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#13604b]"
              >
                Daftar
              </Link>
            </div>
          </div>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(pkg)}
              className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
                isCompared
                  ? "border-[#0b3b2e] bg-[#0b3b2e]/10 text-[#0b3b2e]"
                  : "border-[#e6dfd1] bg-[#faf8f5] text-[#52605a] hover:border-[#c69738] hover:text-[#0b3b2e]"
              }`}
            >
              {isCompared ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Dipilih untuk Perbandingan
                </>
              ) : (
                <>
                  <GitCompareArrows className="h-3.5 w-3.5 text-[#c69738]" />
                  Bandingkan Paket
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
