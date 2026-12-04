import type { Metadata } from "next";
import { BookingFormClient } from "@/components/BookingFormClient";
import { findBookingByCode, listPackages } from "@/lib/repositories";
import type { RoomType } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pendaftaran Jamaah Umroh Online",
  description:
    "Formulir pendaftaran umroh resmi Hana Travel Umroh. Pilih paket, tentukan tipe kamar, isi data jamaah, dan dapatkan kode booking langsung.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{
    package?: string;
    room?: string;
    pax?: string;
    booked?: string;
  }>;
}) {
  const params = await searchParams;
  const [packages, initialBooked] = await Promise.all([
    listPackages(),
    params.booked ? findBookingByCode(params.booked) : Promise.resolve(null),
  ]);

  const validRoom: RoomType =
    params.room === "Triple" || params.room === "Double" ? params.room : "Quad";
  const paxNum = params.pax ? Number(params.pax) : 1;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-block rounded-full bg-[#f5ebd1] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8a6319]">
          Reservasi Kursi Resmi
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-5xl">
          Pendaftaran Jamaah Umroh Online
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52605a] sm:text-base">
          Lengkapi formulir 3 langkah di bawah untuk mengunci kuota
          keberangkatan Anda dan menerima kode booking tracking dokumen.
        </p>
      </div>

      <BookingFormClient
        packages={packages}
        initialSlug={params.package}
        initialRoom={validRoom}
        initialPax={Number.isFinite(paxNum) ? paxNum : 1}
        initialBooked={initialBooked}
      />
    </div>
  );
}
