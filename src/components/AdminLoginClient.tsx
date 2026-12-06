"use client";

import { KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login gagal. Periksa email & kata sandi.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Terjadi gangguan koneksi.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemoCredentials() {
    setEmail("admin@almabrurwisata.id");
    setPassword("HanaAdmin2026!");
    setError(null);
  }

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-[#dfd7c7] bg-white p-7 shadow-lg sm:p-9">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b3b2e] text-[#e8c97a]">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-bold text-[#0b3b2e]">
          Portal Pengelola Al-Mabrur Wisata
        </h1>
        <p className="mt-1.5 text-sm text-[#52605a]">
          Masuk untuk mengelola paket umroh, verifikasi pembayaran DP,
          kelengkapan dokumen visa, dan pesan konsultasi jamaah.
        </p>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#52605a]"
          >
            Email Admin
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@almabrurwisata.id"
              className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-3 pl-10 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#52605a]"
          >
            Kata Sandi
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2.5 pr-3 pl-10 text-sm focus:border-[#0b3b2e] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#0b3b2e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#13604b] disabled:opacity-60"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
        </button>
      </form>

      {/* Demo Credentials Card for Interview Evaluation */}
      {/* <div className="mt-6 rounded-2xl border border-[#e6dfd1] bg-[#faf8f5] p-4 text-xs">
        <div className="flex items-center justify-between gap-2 font-bold text-[#0b3b2e]">
          <span className="inline-flex items-center gap-1.5">
            <KeyRound className="h-3.5 w-3.5 text-[#c69738]" />
            Kredensial Demo Pengelola
          </span>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="rounded-lg bg-[#0b3b2e] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#13604b]"
          >
            Isi Otomatis
          </button>
        </div>
        <div className="mt-2 space-y-0.5 font-mono text-[#4b5a54]">
          <div>Email: admin@almabrurwisata.id</div>
          <div>Sandi: HanaAdmin2026!</div>
        </div>
      </div> */}
    </div>
  );
}
