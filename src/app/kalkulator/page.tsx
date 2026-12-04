import type { Metadata } from "next";
import { SavingsCalculatorClient } from "@/components/SavingsCalculatorClient";
import { listPackages } from "@/lib/repositories";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kalkulator Tabungan & Cicilan Umroh Syariah",
  description:
    "Hitung rencana tabungan bulanan dan harian tanpa riba untuk keberangkatan umroh bersama keluarga di Hana Travel Umroh.",
};

export default async function CalculatorPage() {
  const packages = await listPackages();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-block rounded-full bg-[#f5ebd1] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8a6319]">
          Perencanaan Keuangan Syariah
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-5xl">
          Kalkulator Tabungan Umroh
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52605a] sm:text-base">
          Simulasikan rencana tabungan ibadah umroh Anda dan keluarga dengan
          skema cicilan langsung ke travel bebas bunga dan bebas denda.
        </p>
      </div>

      <SavingsCalculatorClient packages={packages} />
    </div>
  );
}
