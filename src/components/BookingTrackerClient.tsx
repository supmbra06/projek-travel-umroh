"use client";

import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  FileCheck2,
  Info,
  Printer,
  Search,
  Send,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useState, useSyncExternalStore } from "react";
import { formatDateID, formatIDR } from "@/lib/format";
import type {
  BookingRecord,
  DocumentChecklist,
  PaymentConfirmationRecord,
} from "@/lib/types";

const DEMO_CODES = ["HTU-2612-1042", "HTU-2612-2089", "HTU-2612-3155"];

function subscribeLastBooking(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

function getLastBookingSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  return (
    window.localStorage.getItem("almabrur_last_booking_code") ||
    window.localStorage.getItem("hana_last_booking_code")
  );
}

const CHECKLIST_LABELS: { key: keyof DocumentChecklist; label: string }[] = [
  { key: "ktp", label: "Fotokopi / Scan KTP" },
  { key: "kk", label: "Kartu Keluarga (KK)" },
  { key: "paspor", label: "Paspor Aktif (Min. 7 Bulan)" },
  { key: "vaksinMeningitis", label: "Sertifikat Vaksin Meningitis & Polio" },
  { key: "bukuNikah", label: "Buku Nikah / Akta Lahir (Jika Perlu)" },
  { key: "pasFoto", label: "Pas Foto Latar Putih 4x6" },
];

export function BookingTrackerClient({
  initialCode = "",
  initialBooking = null,
  initialConfirmations = [],
  initialError = null,
}: {
  initialCode?: string;
  initialBooking?: BookingRecord | null;
  initialConfirmations?: PaymentConfirmationRecord[];
  initialError?: string | null;
}) {
  const [codeInput, setCodeInput] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [booking, setBooking] = useState<BookingRecord | null>(initialBooking);
  const [confirmations, setConfirmations] = useState<
    PaymentConfirmationRecord[]
  >(initialConfirmations);
  const lastSavedCode = useSyncExternalStore(
    subscribeLastBooking,
    getLastBookingSnapshot,
    () => null,
  );

  // Payment confirmation form state
  const [senderName, setSenderName] = useState(
    initialBooking?.leaderName ?? "",
  );
  const [bankDestination, setBankDestination] = useState<
    "Bank Syariah Indonesia (BSI)" | "Bank Mandiri"
  >("Bank Syariah Indonesia (BSI)");
  const [amount, setAmount] = useState<string>(
    initialBooking ? String(initialBooking.dpRequired) : "5000000",
  );
  const [transferDate, setTransferDate] = useState(
    new Date().toISOString().slice(0, 10),
  );
  const [notes, setNotes] = useState("");
  const [submittingProof, setSubmittingProof] = useState(false);
  const [proofSuccess, setProofSuccess] = useState<string | null>(null);
  const [proofError, setProofError] = useState<string | null>(null);

  const performLookup = useCallback(async (targetCode: string) => {
    const cleaned = targetCode.trim();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setProofSuccess(null);
    setProofError(null);

    try {
      const res = await fetch(
        `/api/bookings?code=${encodeURIComponent(cleaned)}`,
      );
      const data = await res.json();
      if (!res.ok) {
        setBooking(null);
        setConfirmations([]);
        setError(data.error || "Kode booking tidak ditemukan.");
        return;
      }
      setBooking(data.booking);
      setConfirmations(data.confirmations ?? []);
      setSenderName(data.booking.leaderName);
      setAmount(
        String(
          data.booking.amountPaid === 0
            ? data.booking.dpRequired
            : Math.max(0, data.booking.totalPrice - data.booking.amountPaid),
        ),
      );
    } catch {
      setError("Gagal menghubungi server pelacakan.");
    } finally {
      setLoading(false);
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    performLookup(codeInput);
  }

  async function handleConfirmPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!booking) return;
    setSubmittingProof(true);
    setProofSuccess(null);
    setProofError(null);

    try {
      const res = await fetch("/api/payment-confirmations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingCode: booking.bookingCode,
          senderName,
          bankDestination,
          amount: Number(amount),
          transferDate,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setProofError(data.error || "Gagal mengirim konfirmasi.");
        return;
      }
      setConfirmations((prev) => [data.confirmation, ...prev]);
      setNotes("");
      setProofSuccess(
        "Konfirmasi transfer berhasil dikirim! Admin Keuangan akan segera memverifikasi mutasi rekening.",
      );
    } catch {
      setProofError("Terjadi gangguan koneksi saat mengirim konfirmasi.");
    } finally {
      setSubmittingProof(false);
    }
  }

  const paidPct = booking
    ? Math.min(
        100,
        Math.round(
          (booking.amountPaid / Math.max(1, booking.totalPrice)) * 100,
        ),
      )
    : 0;
  const remainingBalance = booking
    ? Math.max(0, booking.totalPrice - booking.amountPaid)
    : 0;

  return (
    <div className="space-y-8">
      {/* Search Box */}
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-xs sm:p-8 print:hidden">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              placeholder="Masukkan Kode Booking (mis. HTU-2612-1042)"
              className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-3 pr-4 pl-11 font-mono text-sm font-bold uppercase text-[#0b3b2e] focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-[#0b3b2e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#13604b] disabled:opacity-60"
          >
            {loading ? "Mencari..." : "Lacak Booking"}
          </button>
        </form>

        {/* Last Registered Booking Shortcut (if user registered in this browser) */}
        {lastSavedCode && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-950">
            <span>
              Pendaftaran terakhir Anda di browser ini:{" "}
              <strong className="font-mono">{lastSavedCode}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setCodeInput(lastSavedCode);
                performLookup(lastSavedCode);
              }}
              className="rounded-lg bg-[#0b3b2e] px-3 py-1 font-bold text-white hover:bg-[#13604b]"
            >
              Buka Data Saya
            </button>
          </div>
        )}

        {/* Demo Codes Helper */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#52605a]">
          <span className="font-semibold">Contoh kode siap uji:</span>
          {DEMO_CODES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCodeInput(c);
                performLookup(c);
              }}
              className="rounded-lg border border-[#dfd7c7] bg-[#faf8f5] px-2.5 py-1 font-mono font-bold text-[#0b3b2e] hover:bg-[#f2ede3]"
            >
              {c}
            </button>
          ))}
        </div>

        {/* First-time visitor guide */}
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#e6dfd1] bg-[#faf8f5] p-4 text-xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 text-[#394842]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c69738]" />
            <div>
              <strong className="text-[#0b3b2e]">
                Baru ingin umroh dan belum punya Kode Booking?
              </strong>
              <p className="mt-0.5 text-[#52605a]">
                Kode Booking diterbitkan otomatis setelah Anda mengisi formulir
                pendaftaran paket umroh.
              </p>
            </div>
          </div>
          <Link
            href="/daftar"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0b3b2e] px-3.5 py-2 font-bold text-white hover:bg-[#13604b]"
          >
            Daftar Sekarang
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}
      </div>

      {/* Booking Result */}
      {booking && (
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Print-only Official Letterhead */}
          <div className="hidden border-b-2 border-[#0b3b2e] pb-4 print:block">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                  AL-MABRUR WISATA — PT AL-MABRUR BERKAH HARAMAIN
                </h1>
                <p className="text-xs text-[#52605a]">
                  Resmi Berizin PPIU Kemenag RI No. U.284/2024 • Graha Al-Mabrur
                  Haramain, Jl. Kemang Raya No. 88, Jakarta Selatan
                </p>
              </div>
              <div className="text-right text-xs">
                <div className="font-bold">BUKTI RESERVASI &amp; STATUS</div>
                <div className="font-mono">{booking.bookingCode}</div>
              </div>
            </div>
          </div>

          {/* Header Status Card */}
          <div className="rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-sm sm:p-8 print:border-0 print:p-0 print:shadow-none">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f0eadc] pb-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c69738]">
                  Kode Booking: {booking.bookingCode}
                </span>
                <h2 className="mt-1 font-serif text-3xl font-bold text-[#0b3b2e]">
                  {booking.packageTitleSnapshot}
                </h2>
                <p className="mt-1 text-sm text-[#52605a]">
                  Ketua Rombongan:{" "}
                  <strong className="text-[#17221e]">
                    {booking.leaderName}
                  </strong>{" "}
                  ({booking.leaderCity}) • Kamar {booking.roomType} •{" "}
                  {booking.jamaahCount} Jamaah
                </p>
                {booking.departureDateSnapshot && (
                  <p className="mt-0.5 text-xs text-[#52605a]">
                    Jadwal Keberangkatan:{" "}
                    <strong>
                      {formatDateID(booking.departureDateSnapshot)}
                    </strong>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0b3b2e] px-3.5 py-1.5 text-xs font-bold text-[#e8c97a]">
                  {booking.paymentStatus}
                </span>
                <span className="rounded-full border border-[#c69738]/40 bg-[#f5ebd1] px-3.5 py-1.5 text-xs font-bold text-[#8a6319]">
                  {booking.documentStatus}
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#d6cebd] bg-[#faf8f5] px-3.5 py-1.5 text-xs font-bold text-[#0b3b2e] hover:bg-[#f2ede3] print:hidden"
                >
                  <Printer className="h-3.5 w-3.5 text-[#c69738]" />
                  Cetak Invoice
                </button>
              </div>
            </div>

            {/* Payment Progress & Document Checklist */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-[#faf8f5] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0b3b2e]">
                  <Wallet className="h-4 w-4 text-[#c69738]" />
                  Progres Pembayaran
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold text-[#0b3b2e]">
                    {formatIDR(booking.amountPaid)}
                  </span>
                  <span className="text-xs font-semibold text-[#52605a]">
                    dari {formatIDR(booking.totalPrice)}
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#e6dfd1]">
                  <div
                    className="h-full rounded-full bg-[#13604b] transition-all"
                    style={{ width: `${paidPct}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-[#52605a]">
                  <span>Terbayar {paidPct}%</span>
                  <span>
                    Sisa Pelunasan:{" "}
                    <strong>{formatIDR(remainingBalance)}</strong>
                  </span>
                </div>
              </div>

              {/* Document Checklist */}
              <div className="rounded-2xl bg-[#faf8f5] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0b3b2e]">
                  <FileCheck2 className="h-4 w-4 text-[#c69738]" />
                  Kelengkapan Berkas Visa
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CHECKLIST_LABELS.map((item) => {
                    const done = booking.checklist[item.key];
                    return (
                      <div
                        key={item.key}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                          done
                            ? "bg-emerald-50 text-emerald-900"
                            : "bg-white text-[#7c8a84]"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                        )}
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Manifest Passengers */}
            <div className="mt-6 border-t border-[#f0eadc] pt-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0b3b2e]">
                <Users className="h-4 w-4 text-[#c69738]" />
                Daftar Jamaah Terdaftar
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-[#ebe4d5] bg-[#faf8f5] px-4 py-2.5 text-xs">
                  <div className="font-bold text-[#0b3b2e]">
                    1. {booking.leaderName} (Ketua Rombongan)
                  </div>
                  <div className="text-[#52605a]">
                    {booking.leaderGender} • Paspor:{" "}
                    {booking.hasPassport
                      ? booking.passportNumber || "Sudah Ada"
                      : "Belum Ada"}
                  </div>
                </div>
                {booking.passengers.map((p, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#ebe4d5] bg-[#faf8f5] px-4 py-2.5 text-xs"
                  >
                    <div className="font-bold text-[#0b3b2e]">
                      {idx + 2}. {p.fullName} ({p.relation})
                    </div>
                    <div className="text-[#52605a]">
                      {p.gender} • Paspor: {p.passportStatus}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {booking.paymentStatus === "Dibatalkan" && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-700">
                <XCircle className="h-4 w-4" />
                Booking ini berstatus Dibatalkan. Hubungi admin jika ingin
                mengaktifkan kembali.
              </div>
            )}

            {booking.packageSlug && (
              <div className="mt-6 flex justify-end print:hidden">
                <Link
                  href={`/paket/${booking.packageSlug}`}
                  className="text-xs font-bold text-[#0b3b2e] underline hover:text-[#13604b]"
                >
                  Lihat Detail Paket &amp; Itinerary
                </Link>
              </div>
            )}
          </div>

          {/* Payment Confirmation History & Form */}
          {booking.paymentStatus !== "Dibatalkan" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 print:hidden">
              {/* Submit Payment Confirmation */}
              {remainingBalance > 0 && (
                <div className="rounded-3xl border border-[#dfd7c7] bg-white p-6 lg:col-span-6">
                  <div className="flex items-center gap-2 text-base font-bold text-[#0b3b2e]">
                    <Banknote className="h-5 w-5 text-[#c69738]" />
                    <span>Konfirmasi Transfer DP / Cicilan</span>
                  </div>
                  <p className="mt-1 text-xs text-[#52605a]">
                    Sudah transfer ke rekening resmi BSI (7188 0024 8890) atau
                    Mandiri (127 000 9821 445)? Catatkan bukti transfer Anda di
                    sini untuk verifikasi cepat oleh admin.
                  </p>

                  {proofSuccess && (
                    <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                      {proofSuccess}
                    </div>
                  )}
                  {proofError && (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                      {proofError}
                    </div>
                  )}

                  <form
                    onSubmit={handleConfirmPayment}
                    className="mt-4 space-y-3"
                  >
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#394842]">
                        Nama Pemilik Rekening Pengirim *
                      </label>
                      <input
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#394842]">
                          Bank Tujuan Transfer
                        </label>
                        <select
                          value={bankDestination}
                          onChange={(e) =>
                            setBankDestination(
                              e.target.value as typeof bankDestination,
                            )
                          }
                          className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm"
                        >
                          <option value="Bank Syariah Indonesia (BSI)">
                            BSI (7188 0024 8890)
                          </option>
                          <option value="Bank Mandiri">
                            Mandiri (127 000 9821 445)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[#394842]">
                          Tanggal Transfer
                        </label>
                        <input
                          type="date"
                          required
                          value={transferDate}
                          onChange={(e) => setTransferDate(e.target.value)}
                          className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs font-bold text-[#394842]">
                        <span>Nominal Transfer (Rp) *</span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setAmount(String(booking.dpRequired))}
                            className="rounded bg-[#f2ede3] px-2 py-0.5 text-[10px] text-[#0b3b2e] hover:bg-[#e5dfd2]"
                          >
                            DP ({formatIDR(booking.dpRequired)})
                          </button>
                          <button
                            type="button"
                            onClick={() => setAmount(String(remainingBalance))}
                            className="rounded bg-[#f2ede3] px-2 py-0.5 text-[10px] text-[#0b3b2e] hover:bg-[#e5dfd2]"
                          >
                            Pelunasan
                          </button>
                        </div>
                      </div>
                      <input
                        type="number"
                        required
                        min={100000}
                        step={50000}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm font-bold text-[#0b3b2e]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#394842]">
                        Catatan / Nomor Referensi (Opsional)
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Contoh: Transfer via m-Banking ref #8921"
                        className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submittingProof}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b3b2e] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#13604b] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submittingProof
                        ? "Mengirim..."
                        : "Kirim Konfirmasi Pembayaran"}
                    </button>
                  </form>
                </div>
              )}

              {/* Payment History */}
              <div
                className={`rounded-3xl border border-[#dfd7c7] bg-white p-6 ${
                  remainingBalance > 0 ? "lg:col-span-6" : "lg:col-span-12"
                }`}
              >
                <h3 className="font-serif text-xl font-bold text-[#0b3b2e]">
                  Riwayat Konfirmasi Transfer
                </h3>
                <p className="mt-1 text-xs text-[#52605a]">
                  Daftar laporan transfer yang dikirimkan untuk kode booking{" "}
                  <strong className="font-mono">{booking.bookingCode}</strong>.
                </p>

                {confirmations.length === 0 ? (
                  <div className="mt-5 rounded-2xl border border-dashed border-[#dcd4c4] bg-[#faf8f5] p-6 text-center text-xs text-[#52605a]">
                    Belum ada riwayat konfirmasi transfer yang dikirimkan.
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {confirmations.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-2xl border border-[#ebe4d5] bg-[#faf8f5] p-4 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[#0b3b2e]">
                            {formatIDR(c.amount)}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              c.status === "Diterima"
                                ? "bg-emerald-100 text-emerald-800"
                                : c.status === "Ditolak"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {c.status}
                          </span>
                        </div>
                        <div className="mt-1 text-[#394842]">
                          Pengirim: <strong>{c.senderName}</strong> →{" "}
                          {c.bankDestination}
                        </div>
                        <div className="mt-0.5 text-[#52605a]">
                          Tanggal: {formatDateID(c.transferDate)}
                          {c.notes ? ` • "${c.notes}"` : ""}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
