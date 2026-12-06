"use client";

import { Calculator, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatIDR } from "@/lib/format";
import type { RoomType, UmrohPackage } from "@/lib/types";

export function SavingsCalculatorClient({
  packages,
}: {
  packages: UmrohPackage[];
}) {
  const [packageId, setPackageId] = useState<number>(packages[0]?.id ?? 0);
  const [roomType, setRoomType] = useState<RoomType>("Quad");
  const [pax, setPax] = useState<number>(2);
  const [initialDp, setInitialDp] = useState<number>(5000000);
  const [months, setMonths] = useState<number>(12);

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [savingLead, setSavingLead] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);

  const selectedPkg = useMemo(
    () => packages.find((p) => p.id === packageId) ?? packages[0],
    [packages, packageId],
  );

  const unitPrice = useMemo(() => {
    if (!selectedPkg) return 0;
    const map: Record<RoomType, number> = {
      Quad: selectedPkg.priceQuad,
      Triple: selectedPkg.priceTriple,
      Double: selectedPkg.priceDouble,
    };
    return map[roomType];
  }, [selectedPkg, roomType]);

  const totalCost = unitPrice * pax;
  const remainingTarget = Math.max(0, totalCost - initialDp);
  const monthlySaving = Math.ceil(remainingTarget / Math.max(1, months));
  const dailyEquivalent = Math.ceil(monthlySaving / 30);

  const milestones = useMemo(() => {
    const steps = [3, 6, Math.round(months / 2), months].filter(
      (v, i, arr) => v > 0 && v <= months && arr.indexOf(v) === i,
    );
    return steps.map((m) => {
      const accumulated = Math.min(totalCost, initialDp + monthlySaving * m);
      const pct = Math.min(
        100,
        Math.round((accumulated / Math.max(1, totalCost)) * 100),
      );
      return { month: m, accumulated, pct };
    });
  }, [months, initialDp, monthlySaving, totalCost]);

  async function handleSavePlan(e: React.FormEvent) {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim() || !selectedPkg) return;
    setSavingLead(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          phone: leadPhone,
          topic: "Tabungan Umroh",
          preferredMonth: `Rencana ${months} Bulan`,
          estimatedPax: pax,
          message: `Simulasi Tabungan Paket "${selectedPkg.title}" (${roomType}, ${pax} jamaah). DP awal ${formatIDR(initialDp)}, rencana setoran ${formatIDR(monthlySaving)}/bulan selama ${months} bulan.`,
        }),
      });
      if (res.ok) {
        setLeadSuccess(true);
        setLeadName("");
        setLeadPhone("");
      }
    } finally {
      setSavingLead(false);
    }
  }

  if (!selectedPkg) return null;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-6 rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
        <div className="flex items-center gap-2.5 text-lg font-bold text-[#0b3b2e]">
          <Calculator className="h-5 w-5 text-[#c69738]" />
          <span>Atur Target Paket &amp; Tenor Tabungan</span>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]">
            Pilih Paket Tujuan
          </label>
          <select
            value={selectedPkg.id}
            onChange={(e) => setPackageId(Number(e.target.value))}
            className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-4 py-3 text-sm font-semibold text-[#0b3b2e]"
          >
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.title} — Mulai {formatIDR(pkg.priceQuad)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]">
              Tipe Kamar
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Quad", "Triple", "Double"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoomType(r)}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    roomType === r
                      ? "border-[#0b3b2e] bg-[#0b3b2e] text-white"
                      : "border-[#dcd4c4] bg-[#faf8f5] text-[#394842]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#52605a]">
              Jumlah Jamaah ({pax} Orang)
            </label>
            <input
              type="range"
              min={1}
              max={6}
              value={pax}
              onChange={(e) => setPax(Number(e.target.value))}
              className="mt-2 w-full accent-[#0b3b2e]"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex justify-between text-xs font-bold text-[#52605a]">
            <span>Setoran Awal / DP Tersedia</span>
            <span className="text-[#0b3b2e]">{formatIDR(initialDp)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(10000000, Math.round(totalCost * 0.6))}
            step={500000}
            value={initialDp}
            onChange={(e) => setInitialDp(Number(e.target.value))}
            className="w-full accent-[#c69738]"
          />
        </div>

        <div>
          <div className="mb-1.5 flex justify-between text-xs font-bold text-[#52605a]">
            <span>Jangka Waktu Menabung</span>
            <span className="text-[#0b3b2e]">{months} Bulan</span>
          </div>
          <input
            type="range"
            min={3}
            max={36}
            step={1}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="w-full accent-[#0b3b2e]"
          />
          <div className="mt-1 flex justify-between text-[11px] text-[#7c8a84]">
            <span>3 Bulan</span>
            <span>12 Bulan</span>
            <span>24 Bulan</span>
            <span>36 Bulan</span>
          </div>
        </div>

        {/* Milestones */}
        <div className="rounded-2xl bg-[#faf8f5] p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#52605a]">
            Proyeksi Pertumbuhan Tabungan (0% Bunga / Non-Riba)
          </h3>
          <div className="mt-3 space-y-3">
            {milestones.map((ms) => (
              <div key={ms.month}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-semibold text-[#394842]">
                    Bulan ke-{ms.month}
                  </span>
                  <span className="font-bold text-[#0b3b2e]">
                    {formatIDR(ms.accumulated)} ({ms.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6dfd1]">
                  <div
                    className="h-full rounded-full bg-[#13604b]"
                    style={{ width: `${ms.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results & Save Plan */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-3xl bg-[#0b3b2e] p-6 text-white shadow-lg sm:p-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#e8c97a]">
            <Sparkles className="h-3.5 w-3.5" />
            Estimasi Setoran Syariah
          </div>

          <div className="mt-4">
            <span className="text-xs text-white/75">
              Rekomendasi Tabungan per Bulan
            </span>
            <div className="mt-1 font-serif text-4xl font-bold text-[#e8c97a]">
              {formatIDR(monthlySaving)}
              <span className="font-sans text-sm font-normal text-white/80">
                {" "}
                / bulan
              </span>
            </div>
            <p className="mt-1 text-xs text-white/80">
              Atau setara menyisihkan{" "}
              <strong className="text-white">
                {formatIDR(dailyEquivalent)}
              </strong>{" "}
              per hari selama {months} bulan.
            </p>
          </div>

          <div className="mt-6 space-y-2 border-t border-white/15 pt-4 text-sm">
            <div className="flex justify-between text-white/80">
              <span>Total Biaya ({pax} Jamaah)</span>
              <span className="font-bold text-white">
                {formatIDR(totalCost)}
              </span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Setoran Awal (DP)</span>
              <span className="font-bold text-white">
                {formatIDR(initialDp)}
              </span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Sisa Target Pelunasan</span>
              <span className="font-bold text-[#e8c97a]">
                {formatIDR(remainingTarget)}
              </span>
            </div>
          </div>

          <Link
            href={`/daftar?package=${selectedPkg.slug}&room=${roomType}&pax=${pax}`}
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#c69738] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#b5872b]"
          >
            Booking Paket Ini Sekarang
          </Link>
        </div>

        {/* Save Consultation Lead */}
        <div className="rounded-3xl border border-[#dfd7c7] bg-white p-6">
          <h3 className="font-serif text-xl font-bold text-[#0b3b2e]">
            Ajukan Pembukaan Tabungan Umroh
          </h3>
          <p className="mt-1 text-xs text-[#52605a]">
            Simpan hasil simulasi ini agar tim kami dapat mengirimkan kartu
            rencana tabungan resmi ke WhatsApp Anda.
          </p>

          {leadSuccess ? (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              Rencana tabungan Anda telah dicatat! Tim Al-Mabrur Wisata akan
              segera menghubungi Anda.
            </div>
          ) : (
            <form onSubmit={handleSavePlan} className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="Nama Lengkap *"
                className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                placeholder="No. WhatsApp Aktif *"
                className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={savingLead}
                className="w-full rounded-xl bg-[#0b3b2e] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#13604b] disabled:opacity-60"
              >
                {savingLead ? "Menyimpan..." : "Kirim Rencana Tabungan"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
