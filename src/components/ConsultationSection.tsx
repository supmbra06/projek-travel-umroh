"use client";

import { CheckCircle2, ChevronDown, Send } from "lucide-react";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "Bagaimana cara memastikan legalitas dan keamanan dana di Al-Mabrur Wisata?",
    a: "PT Al-Mabrur Berkah Haramain terdaftar resmi di Kementerian Agama RI sebagai PPIU dengan SK No. U.284 Tahun 2024 (Akreditasi A) dan terintegrasi sistem SISKOPATUH. Seluruh pembayaran hanya ditransfer ke rekening resmi perusahaan atas nama PT Al-Mabrur Berkah Haramain.",
  },
  {
    q: "Apa saja syarat dokumen awal untuk mendaftar umroh?",
    a: "Untuk booking seat cukup mengisi data diri (KTP/NIK) dan menyetor DP sesuai paket. Dokumen lanjutan seperti Paspor asli (masa berlaku minimal 7 bulan), KK, Kartu Vaksin Meningitis, dan pas foto dapat menyusul dan dipantau langsung di menu Cek Booking.",
  },
  {
    q: "Apakah tersedia pendampingan khusus bagi jamaah lansia atau kursi roda?",
    a: "Tersedia. Kami menyediakan opsi paket dengan hotel jarak 0–100m di pelataran masjid tanpa tanjakan curam, akses Kereta Cepat Haramain, serta layanan pendamping/kursi roda khusus selama thawaf dan sa'i.",
  },
  {
    q: "Apakah biaya umroh bisa dicicil atau menggunakan program tabungan?",
    a: "Bisa. Jamaah dapat menyetor DP ringan mulai Rp 3,5 Juta untuk mengunci kuota keberangkatan lalu mencicil secara syariah (tanpa bunga/riba) hingga pelunasan H-30 sebelum keberangkatan. Gunakan Kalkulator Tabungan kami untuk simulasi.",
  },
];

export function ConsultationSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Konsultasi Paket");
  const [preferredMonth, setPreferredMonth] = useState("Februari 2027");
  const [estimatedPax, setEstimatedPax] = useState("2");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          topic,
          preferredMonth,
          estimatedPax: Number(estimatedPax) || 1,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim permintaan konsultasi.");
        return;
      }
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Terjadi gangguan jaringan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="konsultasi"
      className="border-t border-[#e6dfd1] bg-[#f2ede3]/65 py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* FAQ Accordion */}
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c69738]">
            Pertanyaan Umum Jamaah
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0b3b2e] sm:text-4xl">
            Yang Sering Ditanyakan Calon Jamaah
          </h2>
          <p className="mt-2 text-sm text-[#52605a]">
            Informasi transparan seputar prosedur keberangkatan, legalitas,
            pembayaran, dan layanan pendampingan ibadah.
          </p>

          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#dfd7c7] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-[#0b3b2e]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#c69738] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#f0eadc] px-5 py-4 text-sm leading-relaxed text-[#4b5a54]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Consultation Form */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#dfd7c7] bg-white p-6 shadow-sm sm:p-8">
            <h3 className="font-serif text-2xl font-bold text-[#0b3b2e] sm:text-3xl">
              Konsultasi Gratis &amp; Penawaran Grup
            </h3>
            <p className="mt-1.5 text-sm text-[#52605a]">
              Ingin tanya jadwal khusus keluarga, rombongan majelis taklim, atau
              simulasi tabungan? Tim konsultan kami siap menghubungi Anda.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
                <h4 className="mt-3 text-base font-bold text-emerald-950">
                  Permintaan Konsultasi Terkirim!
                </h4>
                <p className="mt-1 text-sm text-emerald-800">
                  Jazakumullahu khairan. Konsultan Al-Mabrur Wisata akan segera
                  menghubungi nomor WhatsApp Anda pada jam operasional.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-xl bg-[#0b3b2e] px-4 py-2 text-xs font-bold text-white"
                >
                  Kirim Pertanyaan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#394842]">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Bpk. Hendra"
                      className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#394842]">
                      No. WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#394842]">
                      Topik
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                    >
                      <option value="Konsultasi Paket">Konsultasi Paket</option>
                      <option value="Umroh Keluarga / Private">
                        Umroh Keluarga
                      </option>
                      <option value="Tabungan Umroh">Tabungan Umroh</option>
                      <option value="Grup Majelis / Kantor">
                        Grup Majelis / Kantor
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#394842]">
                      Rencana Bulan
                    </label>
                    <input
                      type="text"
                      value={preferredMonth}
                      onChange={(e) => setPreferredMonth(e.target.value)}
                      placeholder="Februari 2027"
                      className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#394842]">
                      Perkiraan Jamaah
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={estimatedPax}
                      onChange={(e) => setEstimatedPax(e.target.value)}
                      className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Email (Opsional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#394842]">
                    Pesan / Kebutuhan Khusus *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan rencana keberangkatan, kebutuhan hotel lansia, atau pertanyaan Anda..."
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2.5 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b3b2e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#13604b] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? "Mengirim Permintaan..."
                    : "Kirim Permintaan Konsultasi"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
