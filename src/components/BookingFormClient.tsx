"use client";

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Copy,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  buildWhatsAppLink,
  formatDateID,
  formatIDR,
  hasConfiguredWhatsApp,
} from "@/lib/format";
import type {
  BookingRecord,
  PassengerDetail,
  RoomType,
  UmrohPackage,
} from "@/lib/types";

interface BookingFormClientProps {
  packages: UmrohPackage[];
  initialSlug?: string;
  initialRoom?: RoomType;
  initialPax?: number;
  initialBooked?: BookingRecord | null;
}

export function BookingFormClient({
  packages,
  initialSlug,
  initialRoom = "Quad",
  initialPax = 1,
  initialBooked = null,
}: BookingFormClientProps) {
  const availablePackages = useMemo(
    () => packages.filter((p) => p.quotaRemaining > 0),
    [packages],
  );
  const initialPkg =
    availablePackages.find((p) => p.slug === initialSlug) ??
    availablePackages[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [packageId, setPackageId] = useState<number>(initialPkg?.id ?? 0);
  const [roomType, setRoomType] = useState<RoomType>(initialRoom);
  const [jamaahCount, setJamaahCount] = useState<number>(
    Math.max(1, Math.min(10, initialPax)),
  );

  const [leaderName, setLeaderName] = useState("");
  const [leaderNik, setLeaderNik] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderGender, setLeaderGender] = useState<"Laki-laki" | "Perempuan">(
    "Laki-laki",
  );
  const [leaderBirthDate, setLeaderBirthDate] = useState("1985-05-15");
  const [leaderCity, setLeaderCity] = useState("");
  const [hasPassport, setHasPassport] = useState(true);
  const [passportNumber, setPassportNumber] = useState("");
  const [passportExpiry, setPassportExpiry] = useState("");
  const [notes, setNotes] = useState("");

  const [passengers, setPassengers] = useState<PassengerDetail[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdBooking, setCreatedBooking] = useState<BookingRecord | null>(
    initialBooked,
  );
  const [copied, setCopied] = useState(false);

  const selectedPackage = useMemo(
    () => packages.find((p) => p.id === packageId) ?? initialPkg,
    [packages, packageId, initialPkg],
  );

  const unitPrice = useMemo(() => {
    if (!selectedPackage) return 0;
    const map: Record<RoomType, number> = {
      Quad: selectedPackage.priceQuad,
      Triple: selectedPackage.priceTriple,
      Double: selectedPackage.priceDouble,
    };
    return map[roomType];
  }, [selectedPackage, roomType]);

  const totalPrice = unitPrice * jamaahCount;
  const totalDp = (selectedPackage?.dpAmount ?? 0) * jamaahCount;

  function syncPassengersCount(nextCount: number) {
    setJamaahCount(nextCount);
    const additionalNeeded = Math.max(0, nextCount - 1);
    setPassengers((prev) => {
      const next = [...prev];
      while (next.length < additionalNeeded) {
        next.push({
          fullName: "",
          nik: "",
          gender: "Perempuan",
          relation: "Keluarga",
          passportStatus: "Sudah Ada",
        });
      }
      return next.slice(0, additionalNeeded);
    });
  }

  function updatePassenger(
    index: number,
    field: keyof PassengerDetail,
    value: string,
  ) {
    setPassengers((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  }

  function handleNextToStep2() {
    setError(null);
    if (!selectedPackage) {
      setError("Silakan pilih paket umroh terlebih dahulu.");
      return;
    }
    if (jamaahCount > selectedPackage.quotaRemaining) {
      setError(
        `Sisa kuota paket hanya ${selectedPackage.quotaRemaining} kursi.`,
      );
      return;
    }
    syncPassengersCount(jamaahCount);
    setStep(2);
  }

  function handleNextToStep3() {
    setError(null);
    if (
      !leaderName.trim() ||
      !leaderNik.trim() ||
      !leaderPhone.trim() ||
      !leaderEmail.trim() ||
      !leaderCity.trim()
    ) {
      setError("Mohon lengkapi seluruh data ketua rombongan yang bertanda *.");
      return;
    }
    if (!/^\d{16}$/.test(leaderNik.trim())) {
      setError("NIK harus berisi tepat 16 digit angka sesuai KTP.");
      return;
    }
    for (let i = 0; i < passengers.length; i++) {
      if (!passengers[i].fullName.trim()) {
        setError(`Nama lengkap Jamaah Tambahan #${i + 2} wajib diisi.`);
        return;
      }
    }
    setStep(3);
  }

  async function handleConfirmSubmit() {
    if (!selectedPackage) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: selectedPackage.id,
          roomType,
          jamaahCount,
          leaderName,
          leaderNik,
          leaderPhone,
          leaderEmail,
          leaderGender,
          leaderBirthDate,
          leaderCity,
          hasPassport,
          passportNumber,
          passportExpiry,
          passengers,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan pendaftaran.");
        return;
      }
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          "almabrur_last_booking_code",
          data.booking.bookingCode,
        );
        window.history.replaceState(
          null,
          "",
          `/daftar?booked=${encodeURIComponent(data.booking.bookingCode)}`,
        );
      }
      setCreatedBooking(data.booking);
    } catch {
      setError("Gagal terhubung ke server. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!selectedPackage) {
    return (
      <div className="rounded-3xl border border-[#dfd7c7] bg-white p-10 text-center">
        <p className="text-sm text-[#52605a]">
          Seluruh paket keberangkatan saat ini sedang penuh. Silakan hubungi
          admin untuk jadwal waiting list.
        </p>
      </div>
    );
  }

  // SUCCESS INVOICE VIEW
  if (createdBooking) {
    const waConfirmUrl = buildWhatsAppLink(
      `Assalamu'alaikum Al-Mabrur Wisata, saya baru saja mendaftar dengan Kode Booking ${createdBooking.bookingCode} atas nama ${createdBooking.leaderName} (${createdBooking.jamaahCount} jamaah, ${createdBooking.packageTitleSnapshot}). Mohon panduan verifikasi DP.`,
    );

    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-200 bg-white p-6 shadow-md sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="mt-4 inline-block rounded-full bg-[#f5ebd1] px-3.5 py-1 text-xs font-bold text-[#8a6319]">
            Pendaftaran Berhasil Dicatat
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e]">
            Jazakumullahu Khairan, {createdBooking.leaderName}
          </h2>
          <p className="mt-1.5 text-sm text-[#52605a]">
            Simpan Kode Booking di bawah ini untuk memantau pembayaran DP,
            kelengkapan dokumen, dan penerbitan visa Anda.
          </p>
        </div>

        {/* Booking Code Box */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#c69738]/40 bg-[#faf8f5] p-5 sm:flex-row">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#52605a]">
              Kode Booking Resmi Anda
            </span>
            <div className="mt-1 font-mono text-2xl font-extrabold tracking-wider text-[#0b3b2e]">
              {createdBooking.bookingCode}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(createdBooking.bookingCode);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd4c4] bg-white px-4 py-2 text-xs font-bold text-[#0b3b2e] hover:bg-[#f2ede3]"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "Tersalin!" : "Salin Kode"}
          </button>
        </div>

        {/* Summary Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#ebe4d5] p-5 text-sm sm:grid-cols-2">
          <div>
            <span className="text-xs text-[#52605a]">Paket Dipilih</span>
            <p className="font-bold text-[#0b3b2e]">
              {createdBooking.packageTitleSnapshot}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#52605a]">Kamar &amp; Jumlah</span>
            <p className="font-bold text-[#0b3b2e]">
              Kamar {createdBooking.roomType} • {createdBooking.jamaahCount}{" "}
              Jamaah
            </p>
          </div>
          <div>
            <span className="text-xs text-[#52605a]">Total Biaya Paket</span>
            <p className="font-bold text-[#0b3b2e]">
              {formatIDR(createdBooking.totalPrice)}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#52605a]">
              Minimum DP Pengunci Kuota
            </span>
            <p className="text-base font-extrabold text-[#c69738]">
              {formatIDR(createdBooking.dpRequired)}
            </p>
          </div>
        </div>

        {/* Payment Instruction */}
        <div className="mt-6 rounded-2xl bg-[#0b3b2e] p-5 text-white">
          <div className="flex items-center gap-2 text-sm font-bold text-[#e8c97a]">
            <Building2 className="h-4 w-4" />
            Instruksi Transfer DP Resmi (a.n. PT Al-Mabrur Berkah Haramain)
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
            <div className="rounded-xl bg-white/10 p-3">
              <div className="text-white/75">Bank Syariah Indonesia (BSI)</div>
              <div className="mt-0.5 font-mono text-base font-bold text-white">
                7188 0024 8890
              </div>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <div className="text-white/75">Bank Mandiri</div>
              <div className="mt-0.5 font-mono text-base font-bold text-white">
                127 000 9821 445
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/cek-booking?code=${createdBooking.bookingCode}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0b3b2e] px-5 py-3 text-sm font-bold text-white hover:bg-[#13604b]"
          >
            <FileCheck2 className="h-4 w-4" />
            Lacak &amp; Konfirmasi Pembayaran
          </Link>
          {hasConfiguredWhatsApp() ? (
            <a
              href={waConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#d6cebd] bg-white px-5 py-3 text-sm font-bold text-[#0b3b2e] hover:bg-[#f2ede3]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              Konfirmasi Pembayaran via WA
            </a>
          ) : (
            <Link
              href="/#konsultasi"
              className="inline-flex items-center gap-2 rounded-xl border border-[#d6cebd] bg-white px-5 py-3 text-sm font-bold text-[#0b3b2e] hover:bg-[#f2ede3]"
            >
              <MessageCircle className="h-4 w-4 text-[#c69738]" />
              Butuh Bantuan Konsultan?
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Main Form */}
      <div className="lg:col-span-8">
        {/* Stepper */}
        <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#dfd7c7] bg-white p-2">
          {[
            { num: 1, label: "1. Pilih Paket & Kamar" },
            { num: 2, label: "2. Data Jamaah" },
            { num: 3, label: "3. Konfirmasi" },
          ].map((item) => (
            <div
              key={item.num}
              className={`rounded-xl px-3 py-2.5 text-center text-xs font-bold transition sm:text-sm ${
                step === item.num
                  ? "bg-[#0b3b2e] text-white"
                  : step > item.num
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-[#7c8a84]"
              }`}
            >
              {item.label}
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-xs sm:p-8">
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                  Pilih Program &amp; Tipe Kamar
                </h2>
                <p className="mt-1 text-sm text-[#52605a]">
                  Kuota kursi akan dikunci otomatis setelah Anda menyelesaikan
                  pendaftaran.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]">
                  Paket Keberangkatan
                </label>
                <select
                  value={selectedPackage.id}
                  onChange={(e) => setPackageId(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-4 py-3 text-sm font-semibold text-[#0b3b2e] focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                >
                  {availablePackages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({formatDateID(p.departureDate)}) — Sisa{" "}
                      {p.quotaRemaining} Seat
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#52605a]">
                  Pilihan Tipe Kamar
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      {
                        type: "Quad" as const,
                        label: "Quad (Ber-4)",
                        price: selectedPackage.priceQuad,
                      },
                      {
                        type: "Triple" as const,
                        label: "Triple (Ber-3)",
                        price: selectedPackage.priceTriple,
                      },
                      {
                        type: "Double" as const,
                        label: "Double (Ber-2)",
                        price: selectedPackage.priceDouble,
                      },
                    ] as const
                  ).map((room) => (
                    <button
                      key={room.type}
                      type="button"
                      onClick={() => setRoomType(room.type)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        roomType === room.type
                          ? "border-[#0b3b2e] bg-[#0b3b2e]/5 ring-1 ring-[#0b3b2e]"
                          : "border-[#dcd4c4] hover:bg-[#faf8f5]"
                      }`}
                    >
                      <span className="block text-sm font-bold text-[#0b3b2e]">
                        {room.label}
                      </span>
                      <span className="mt-1 block text-base font-extrabold text-[#c69738]">
                        {formatIDR(room.price)}
                      </span>
                      <span className="block text-[11px] text-[#52605a]">
                        per jamaah
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]">
                  Jumlah Jamaah yang Didaftarkan
                </label>
                <select
                  value={jamaahCount}
                  onChange={(e) =>
                    syncPassengersCount(Number(e.target.value))
                  }
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-4 py-3 text-sm font-semibold text-[#0b3b2e] sm:max-w-xs"
                >
                  {Array.from(
                    { length: Math.min(10, selectedPackage.quotaRemaining) },
                    (_, i) => i + 1,
                  ).map((num) => (
                    <option key={num} value={num}>
                      {num} Jamaah
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNextToStep2}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b3b2e] px-6 py-3 text-sm font-bold text-white hover:bg-[#13604b]"
                >
                  Lanjut Isi Data Jamaah
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                  Data Ketua Rombongan / Pendaftar Utama
                </h2>
                <p className="mt-1 text-sm text-[#52605a]">
                  Isikan data sesuai KTP untuk penerbitan manifes dan surat
                  rekomendasi paspor/vaksin.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Nama Lengkap (Sesuai KTP) *
                  </label>
                  <input
                    type="text"
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzan"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    NIK (16 Digit) *
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    value={leaderNik}
                    onChange={(e) =>
                      setLeaderNik(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="3174xxxxxxxxxxxx"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 font-mono text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Nomor WhatsApp Aktif *
                  </label>
                  <input
                    type="tel"
                    value={leaderPhone}
                    onChange={(e) => setLeaderPhone(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Alamat Email *
                  </label>
                  <input
                    type="email"
                    value={leaderEmail}
                    onChange={(e) => setLeaderEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Jenis Kelamin *
                  </label>
                  <select
                    value={leaderGender}
                    onChange={(e) =>
                      setLeaderGender(
                        e.target.value as "Laki-laki" | "Perempuan",
                      )
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Tanggal Lahir *
                  </label>
                  <input
                    type="date"
                    value={leaderBirthDate}
                    onChange={(e) => setLeaderBirthDate(e.target.value)}
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Kota Domisili *
                  </label>
                  <input
                    type="text"
                    value={leaderCity}
                    onChange={(e) => setLeaderCity(e.target.value)}
                    placeholder="Contoh: Jakarta Selatan"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Passport Info */}
              <div className="rounded-2xl border border-[#ebe4d5] bg-[#faf8f5] p-4">
                <label className="flex items-center gap-2.5 text-sm font-bold text-[#0b3b2e]">
                  <input
                    type="checkbox"
                    checked={hasPassport}
                    onChange={(e) => setHasPassport(e.target.checked)}
                    className="h-4 w-4 accent-[#0b3b2e]"
                  />
                  Saya sudah memiliki paspor aktif
                </label>
                {hasPassport && (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#52605a]">
                        Nomor Paspor (Opsional sekarang)
                      </label>
                      <input
                        type="text"
                        value={passportNumber}
                        onChange={(e) =>
                          setPassportNumber(e.target.value.toUpperCase())
                        }
                        placeholder="C4829104"
                        className="w-full rounded-xl border border-[#dcd4c4] bg-white px-3 py-2 text-sm uppercase"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#52605a]">
                        Masa Berlaku Paspor
                      </label>
                      <input
                        type="date"
                        value={passportExpiry}
                        onChange={(e) => setPassportExpiry(e.target.value)}
                        className="w-full rounded-xl border border-[#dcd4c4] bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Additional Passengers */}
              {passengers.length > 0 && (
                <div className="space-y-4 border-t border-[#f0eadc] pt-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0b3b2e]">
                    <UserPlus className="h-4 w-4 text-[#c69738]" />
                    <span>
                      Data Jamaah Tambahan ({passengers.length} Orang)
                    </span>
                  </div>
                  {passengers.map((p, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#ebe4d5] bg-[#faf8f5] p-4"
                    >
                      <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#c69738]">
                        Jamaah #{idx + 2}
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={p.fullName}
                          onChange={(e) =>
                            updatePassenger(idx, "fullName", e.target.value)
                          }
                          placeholder="Nama Lengkap sesuai KTP *"
                          className="rounded-xl border border-[#dcd4c4] bg-white px-3 py-2 text-sm"
                        />
                        <input
                          type="text"
                          maxLength={16}
                          value={p.nik}
                          onChange={(e) =>
                            updatePassenger(
                              idx,
                              "nik",
                              e.target.value.replace(/\D/g, ""),
                            )
                          }
                          placeholder="NIK 16 digit (opsional saat daftar)"
                          className="rounded-xl border border-[#dcd4c4] bg-white px-3 py-2 font-mono text-sm"
                        />
                        <select
                          value={p.gender}
                          onChange={(e) =>
                            updatePassenger(idx, "gender", e.target.value)
                          }
                          className="rounded-xl border border-[#dcd4c4] bg-white px-3 py-2 text-sm"
                        >
                          <option value="Laki-laki">Laki-laki</option>
                          <option value="Perempuan">Perempuan</option>
                        </select>
                        <input
                          type="text"
                          value={p.relation}
                          onChange={(e) =>
                            updatePassenger(idx, "relation", e.target.value)
                          }
                          placeholder="Hubungan (Istri / Suami / Ibu / Anak)"
                          className="rounded-xl border border-[#dcd4c4] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-bold text-[#394842]">
                  Catatan Khusus (Misal: Kursi Roda Lansia / Request Kamar)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Opsional..."
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#d6cebd] bg-white px-5 py-2.5 text-sm font-bold text-[#0b3b2e]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={handleNextToStep3}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b3b2e] px-6 py-3 text-sm font-bold text-white hover:bg-[#13604b]"
                >
                  Tinjau Pendaftaran
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                  Konfirmasi Akhir Pendaftaran
                </h2>
                <p className="mt-1 text-sm text-[#52605a]">
                  Pastikan seluruh data sudah sesuai sebelum menerbitkan kode
                  booking resmi.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#ebe4d5] bg-[#faf8f5] p-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#52605a]">Program Umroh</span>
                  <span className="font-bold text-[#0b3b2e]">
                    {selectedPackage.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52605a]">Tanggal Berangkat</span>
                  <span className="font-semibold">
                    {formatDateID(selectedPackage.departureDate)} (
                    {selectedPackage.departureCity})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52605a]">Kamar &amp; Jamaah</span>
                  <span className="font-semibold">
                    {roomType} • {jamaahCount} Orang
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52605a]">Ketua Rombongan</span>
                  <span className="font-semibold">
                    {leaderName} ({leaderPhone})
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#e0d8c8] pt-3">
                  <span className="font-bold text-[#0b3b2e]">
                    Total Biaya Paket
                  </span>
                  <span className="text-lg font-extrabold text-[#0b3b2e]">
                    {formatIDR(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#8a6319]">
                  <span>Minimum DP Pengunci Seat</span>
                  <span className="font-bold">{formatIDR(totalDp)}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs text-emerald-900">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>
                  Dengan menekan tombol konfirmasi, data Anda tercatat di sistem
                  Al-Mabrur Wisata dan kuota seat dikunci sementara menunggu
                  verifikasi DP resmi perusahaan.
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#d6cebd] bg-white px-5 py-2.5 text-sm font-bold text-[#0b3b2e]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Ubah Data
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleConfirmSubmit}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#c69738] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#b5872b] disabled:opacity-60"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting
                    ? "Memproses Booking..."
                    : "Konfirmasi & Terbitkan Kode Booking"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Summary Sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-xs">
          <img
            src={selectedPackage.imageUrl}
            alt={selectedPackage.title}
            className="aspect-16/10 w-full rounded-2xl object-cover"
          />
          <h3 className="mt-4 font-serif text-2xl font-bold text-[#0b3b2e]">
            {selectedPackage.title}
          </h3>
          <p className="mt-1 text-xs text-[#52605a]">
            {formatDateID(selectedPackage.departureDate)} •{" "}
            {selectedPackage.airline}
          </p>

          <div className="mt-5 space-y-2.5 border-t border-[#f0eadc] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[#52605a]">Tipe Kamar</span>
              <span className="font-bold text-[#0b3b2e]">{roomType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52605a]">Harga Satuan</span>
              <span className="font-semibold">{formatIDR(unitPrice)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#52605a]">Jumlah Jamaah</span>
              <span className="font-semibold">{jamaahCount} Orang</span>
            </div>
            <div className="flex justify-between border-t border-[#f0eadc] pt-3">
              <span className="font-bold text-[#0b3b2e]">Total Estimasi</span>
              <span className="text-lg font-extrabold text-[#0b3b2e]">
                {formatIDR(totalPrice)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-[#c69738]">
              <span>DP Minimum</span>
              <span className="font-bold">{formatIDR(totalDp)}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
