import type { Metadata } from "next";
import { BookingTrackerClient } from "@/components/BookingTrackerClient";
import {
  findBookingByCode,
  listPaymentConfirmationsForBooking,
} from "@/lib/repositories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cek Status Booking & Visa Jamaah",
  description:
    "Lacak status pembayaran DP, pelunasan, kelengkapan berkas paspor dan vaksin, serta penerbitan visa umroh menggunakan Kode Booking.",
};

export default async function CheckBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const params = await searchParams;
  const code = params.code?.trim() ?? "";
  const [initialBooking, initialConfirmations] = code
    ? await Promise.all([
        findBookingByCode(code),
        listPaymentConfirmationsForBooking(code),
      ])
    : [null, []];
  const initialError =
    code && !initialBooking
      ? "Kode booking tidak ditemukan. Periksa kembali kode Anda."
      : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 text-center print:hidden">
        <span className="inline-block rounded-full bg-[#f5ebd1] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8a6319]">
          Transparansi Layanan Jamaah
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-5xl">
          Cek Status Pendaftaran &amp; Dokumen
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#52605a] sm:text-base">
          Masukkan Kode Booking Anda untuk melihat progres verifikasi DP,
          kelengkapan berkas paspor/vaksin, dan status penerbitan visa secara
          real-time.
        </p>
      </div>

      <BookingTrackerClient
        initialCode={code}
        initialBooking={initialBooking}
        initialConfirmations={initialConfirmations}
        initialError={initialError}
      />
    </div>
  );
}
