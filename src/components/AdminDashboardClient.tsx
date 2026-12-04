"use client";

import {
  Banknote,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { AdminDashboardSummary } from "@/lib/repositories";
import {
  buildCustomerWhatsAppLink,
  formatDateID,
  formatIDR,
} from "@/lib/format";
import type {
  AdminUser,
  ArticleRecord,
  BookingRecord,
  DocumentChecklist,
  DocumentStatus,
  InquiryRecord,
  PackageCategory,
  PaymentConfirmationRecord,
  PaymentStatus,
  UmrohPackage,
} from "@/lib/types";

interface AdminDashboardClientProps {
  user: AdminUser;
  initialSummary: AdminDashboardSummary;
  initialPackages: UmrohPackage[];
  initialBookings: BookingRecord[];
  initialArticles: ArticleRecord[];
  initialInquiries: InquiryRecord[];
  initialConfirmations: PaymentConfirmationRecord[];
}

type AdminTab =
  | "overview"
  | "bookings"
  | "transfers"
  | "packages"
  | "articles"
  | "inquiries";

const IMAGE_CHOICES = [
  { label: "Masjidil Haram Makkah", value: "/images/hero-makkah.jpg" },
  { label: "Masjid Nabawi Madinah", value: "/images/madinah-nabawi.jpg" },
  { label: "Hotel Bintang 5 Makkah", value: "/images/hotel-makkah.jpg" },
  { label: "Istanbul Turki", value: "/images/istanbul-turki.jpg" },
  { label: "Masjidil Aqsa Jerusalem", value: "/images/aqsa-jerusalem.jpg" },
  { label: "Keberangkatan Jamaah", value: "/images/jamaah-keberangkatan.jpg" },
];

const CHECKLIST_FIELDS: { key: keyof DocumentChecklist; label: string }[] = [
  { key: "ktp", label: "KTP" },
  { key: "kk", label: "Kartu Keluarga" },
  { key: "paspor", label: "Paspor Aktif" },
  { key: "vaksinMeningitis", label: "Vaksin Meningitis" },
  { key: "bukuNikah", label: "Buku Nikah / Akta" },
  { key: "pasFoto", label: "Pas Foto 4x6" },
];

export function AdminDashboardClient({
  user,
  initialSummary,
  initialPackages,
  initialBookings,
  initialArticles,
  initialInquiries,
  initialConfirmations,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [packages, setPackages] = useState<UmrohPackage[]>(initialPackages);
  const [bookings, setBookings] = useState<BookingRecord[]>(initialBookings);
  const [articles, setArticles] = useState<ArticleRecord[]>(initialArticles);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialInquiries);
  const [confirmations, setConfirmations] =
    useState<PaymentConfirmationRecord[]>(initialConfirmations);
  const [toast, setToast] = useState<string | null>(null);

  // Booking Filters & Modal
  const [bookingSearch, setBookingSearch] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState("Semua");
  const [editingBooking, setEditingBooking] = useState<BookingRecord | null>(
    null,
  );
  const [savingBooking, setSavingBooking] = useState(false);

  // Package Modal State
  const [pkgModalOpen, setPkgModalOpen] = useState(false);
  const [editingPkgId, setEditingPkgId] = useState<number | null>(null);
  const [savingPkg, setSavingPkg] = useState(false);
  const [pkgForm, setPkgForm] = useState({
    title: "",
    subtitle: "",
    category: "Reguler" as PackageCategory,
    badge: "",
    durationDays: 9,
    departureDate: "2027-05-15",
    departureMonth: "Mei 2027",
    departureCity: "Jakarta (CGK)",
    airline: "Saudia Airlines (Direct)",
    hotelMakkah: "Safwah Royale Orchid",
    hotelMakkahStars: 5,
    hotelMakkahDistance: "50m dari Pelataran Masjidil Haram",
    hotelMadinah: "Anwar Al Madinah Mövenpick",
    hotelMadinahStars: 5,
    hotelMadinahDistance: "80m dari Pintu Masjid Nabawi",
    priceQuad: 29500000,
    priceTriple: 32000000,
    priceDouble: 35000000,
    dpAmount: 5000000,
    quotaTotal: 40,
    quotaRemaining: 40,
    imageUrl: "/images/hero-makkah.jpg",
    muthawwif: "Ust. H. Ahmad Ridwan, Lc., M.A.",
    isFeatured: false,
    isActive: true,
  });

  // Article Modal State
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [savingArticle, setSavingArticle] = useState(false);
  const [articleForm, setArticleForm] = useState({
    title: "",
    category: "Panduan Manasik" as ArticleRecord["category"],
    excerpt: "",
    content: "",
    imageUrl: "/images/madinah-nabawi.jpg",
    author: user.name,
    readMinutes: 5,
  });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  // Recompute summary live as bookings/packages/inquiries mutate
  const liveSummary = useMemo(() => {
    const activeBookings = bookings.filter(
      (b) => b.paymentStatus !== "Dibatalkan",
    );
    const totalQuota = packages.reduce((acc, p) => acc + p.quotaTotal, 0);
    const remainingQuota = packages.reduce(
      (acc, p) => acc + p.quotaRemaining,
      0,
    );
    const occupied = Math.max(0, totalQuota - remainingQuota);
    return {
      ...initialSummary,
      totalPackages: packages.length,
      activePackages: packages.filter((p) => p.isActive).length,
      totalBookings: activeBookings.length,
      totalJamaahBooked: activeBookings.reduce(
        (acc, b) => acc + b.jamaahCount,
        0,
      ),
      totalRevenueCollected: activeBookings.reduce(
        (acc, b) => acc + b.amountPaid,
        0,
      ),
      totalExpectedRevenue: activeBookings.reduce(
        (acc, b) => acc + b.totalPrice,
        0,
      ),
      pendingDpCount: activeBookings.filter(
        (b) => b.paymentStatus === "Menunggu DP",
      ).length,
      visaIssuedCount: activeBookings.filter(
        (b) => b.documentStatus === "Visa Terbit",
      ).length,
      newInquiriesCount: inquiries.filter((i) => i.status === "Baru").length,
      pendingConfirmationsCount: confirmations.filter(
        (c) => c.status === "Menunggu Verifikasi",
      ).length,
      occupancyRate:
        totalQuota > 0 ? Math.round((occupied / totalQuota) * 100) : 0,
    };
  }, [packages, bookings, inquiries, confirmations, initialSummary]);

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      if (
        bookingStatusFilter !== "Semua" &&
        b.paymentStatus !== bookingStatusFilter
      ) {
        return false;
      }
      if (q) {
        const hay =
          `${b.bookingCode} ${b.leaderName} ${b.packageTitleSnapshot} ${b.leaderCity}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, bookingSearch, bookingStatusFilter]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function openNewPackageModal() {
    setEditingPkgId(null);
    setPkgForm({
      title: "",
      subtitle: "",
      category: "Reguler",
      badge: "Jadwal Baru",
      durationDays: 9,
      departureDate: "2027-05-15",
      departureMonth: "Mei 2027",
      departureCity: "Jakarta (CGK)",
      airline: "Saudia Airlines (Direct)",
      hotelMakkah: "Safwah Royale Orchid",
      hotelMakkahStars: 5,
      hotelMakkahDistance: "50m dari Pelataran Masjidil Haram",
      hotelMadinah: "Anwar Al Madinah Mövenpick",
      hotelMadinahStars: 5,
      hotelMadinahDistance: "80m dari Pintu Masjid Nabawi",
      priceQuad: 29500000,
      priceTriple: 32000000,
      priceDouble: 35000000,
      dpAmount: 5000000,
      quotaTotal: 40,
      quotaRemaining: 40,
      imageUrl: "/images/hero-makkah.jpg",
      muthawwif: "Ust. H. Ahmad Ridwan, Lc., M.A.",
      isFeatured: false,
      isActive: true,
    });
    setPkgModalOpen(true);
  }

  function openEditPackageModal(pkg: UmrohPackage) {
    setEditingPkgId(pkg.id);
    setPkgForm({
      title: pkg.title,
      subtitle: pkg.subtitle,
      category: pkg.category,
      badge: pkg.badge ?? "",
      durationDays: pkg.durationDays,
      departureDate: pkg.departureDate,
      departureMonth: pkg.departureMonth,
      departureCity: pkg.departureCity,
      airline: pkg.airline,
      hotelMakkah: pkg.hotelMakkah,
      hotelMakkahStars: pkg.hotelMakkahStars,
      hotelMakkahDistance: pkg.hotelMakkahDistance,
      hotelMadinah: pkg.hotelMadinah,
      hotelMadinahStars: pkg.hotelMadinahStars,
      hotelMadinahDistance: pkg.hotelMadinahDistance,
      priceQuad: pkg.priceQuad,
      priceTriple: pkg.priceTriple,
      priceDouble: pkg.priceDouble,
      dpAmount: pkg.dpAmount,
      quotaTotal: pkg.quotaTotal,
      quotaRemaining: pkg.quotaRemaining,
      imageUrl: pkg.imageUrl,
      muthawwif: pkg.muthawwif,
      isFeatured: pkg.isFeatured,
      isActive: pkg.isActive,
    });
    setPkgModalOpen(true);
  }

  async function handleSavePackage(e: React.FormEvent) {
    e.preventDefault();
    setSavingPkg(true);
    try {
      const payload = {
        ...pkgForm,
        badge: pkgForm.badge.trim() ? pkgForm.badge.trim() : null,
      };
      const res = await fetch(
        editingPkgId ? `/api/packages/${editingPkgId}` : "/api/packages",
        {
          method: editingPkgId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Gagal menyimpan paket.");
        return;
      }
      if (editingPkgId) {
        setPackages((prev) =>
          prev.map((p) => (p.id === editingPkgId ? data.package : p)),
        );
        showToast("Paket umroh berhasil diperbarui.");
      } else {
        setPackages((prev) => [data.package, ...prev]);
        showToast("Paket umroh baru berhasil ditambahkan.");
      }
      setPkgModalOpen(false);
    } finally {
      setSavingPkg(false);
    }
  }

  async function handleDeletePackage(id: number, title: string) {
    if (!confirm(`Hapus paket "${title}"?`)) return;
    const res = await fetch(`/api/packages/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPackages((prev) => prev.filter((p) => p.id !== id));
      showToast("Paket berhasil dihapus.");
    }
  }

  async function handleSaveBookingUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editingBooking) return;
    setSavingBooking(true);
    try {
      const res = await fetch(`/api/bookings/${editingBooking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentStatus: editingBooking.paymentStatus,
          documentStatus: editingBooking.documentStatus,
          amountPaid: editingBooking.amountPaid,
          checklist: editingBooking.checklist,
          notes: editingBooking.notes,
        }),
      });
      const data = await res.json();
      if (res.ok && data.booking) {
        setBookings((prev) =>
          prev.map((b) => (b.id === data.booking.id ? data.booking : b)),
        );
        setEditingBooking(null);
        showToast(`Status booking ${data.booking.bookingCode} diperbarui.`);
      }
    } finally {
      setSavingBooking(false);
    }
  }

  async function handlePublishArticle(e: React.FormEvent) {
    e.preventDefault();
    setSavingArticle(true);
    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(articleForm),
      });
      const data = await res.json();
      if (res.ok && data.article) {
        setArticles((prev) => [data.article, ...prev]);
        setArticleModalOpen(false);
        setArticleForm({
          title: "",
          category: "Panduan Manasik",
          excerpt: "",
          content: "",
          imageUrl: "/images/madinah-nabawi.jpg",
          author: user.name,
          readMinutes: 5,
        });
        showToast("Artikel panduan berhasil diterbitkan.");
      }
    } finally {
      setSavingArticle(false);
    }
  }

  async function handleDeleteArticle(id: number) {
    if (!confirm("Hapus artikel ini?")) return;
    const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
    if (res.ok) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
      showToast("Artikel berhasil dihapus.");
    }
  }

  async function handleUpdateInquiryStatus(
    id: number,
    status: InquiryRecord["status"],
  ) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (res.ok && data.inquiry) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? data.inquiry : inq)),
      );
      showToast("Status pesan konsultasi diperbarui.");
    }
  }

  async function handleDeleteBooking(b: BookingRecord) {
    const msg =
      b.paymentStatus !== "Dibatalkan"
        ? `Hapus permanen booking ${b.bookingCode} (${b.leaderName})? Sisa kuota ${b.jamaahCount} kursi akan otomatis dikembalikan ke paket.`
        : `Hapus permanen riwayat booking ${b.bookingCode} (${b.leaderName})?`;
    if (!confirm(msg)) return;

    const res = await fetch(`/api/bookings/${b.id}`, { method: "DELETE" });
    if (res.ok) {
      setBookings((prev) => prev.filter((item) => item.id !== b.id));
      setConfirmations((prev) =>
        prev.filter((c) => c.bookingId !== b.id),
      );
      if (b.paymentStatus !== "Dibatalkan") {
        setPackages((prev) =>
          prev.map((p) =>
            p.id === b.packageId
              ? {
                  ...p,
                  quotaRemaining: Math.min(
                    p.quotaTotal,
                    p.quotaRemaining + b.jamaahCount,
                  ),
                }
              : p,
          ),
        );
      }
      if (editingBooking?.id === b.id) {
        setEditingBooking(null);
      }
      showToast(`Booking ${b.bookingCode} dihapus permanen.`);
    }
  }

  async function handleReviewConfirmation(
    conf: PaymentConfirmationRecord,
    decision: "Diterima" | "Ditolak",
  ) {
    const res = await fetch(`/api/payment-confirmations/${conf.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: decision }),
    });
    const data = await res.json();
    if (res.ok && data.confirmation) {
      setConfirmations((prev) =>
        prev.map((c) => (c.id === conf.id ? data.confirmation : c)),
      );
      if (data.booking) {
        setBookings((prev) =>
          prev.map((b) => (b.id === data.booking.id ? data.booking : b)),
        );
      }
      showToast(
        decision === "Diterima"
          ? `Transfer ${formatIDR(conf.amount)} untuk ${conf.bookingCode} diterima & saldo ditambahkan.`
          : `Konfirmasi transfer ${conf.bookingCode} ditolak.`,
      );
    }
  }

  function handleExportCsv() {
    const headers = [
      "Kode Booking",
      "Ketua Rombongan",
      "NIK",
      "No Telepon",
      "Email",
      "Kota",
      "Paket",
      "Tipe Kamar",
      "Jumlah Jamaah",
      "Total Biaya",
      "Sudah Dibayar",
      "Status Bayar",
      "Status Dokumen",
      "Jamaah Tambahan",
    ];

    const escapeCsv = (val: string | number) => {
      const s = String(val ?? "").replace(/"/g, '""');
      return `"${s}"`;
    };

    const rows = filteredBookings.map((b) => [
      b.bookingCode,
      b.leaderName,
      b.leaderNik,
      b.leaderPhone,
      b.leaderEmail,
      b.leaderCity,
      b.packageTitleSnapshot,
      b.roomType,
      b.jamaahCount,
      b.totalPrice,
      b.amountPaid,
      b.paymentStatus,
      b.documentStatus,
      b.passengers.map((p) => `${p.fullName} (${p.relation})`).join("; "),
    ]);

    const csv =
      "\uFEFF" +
      [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `manifest-jamaah-hana-travel-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("File CSV Manifest Jamaah berhasil diunduh.");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {toast && (
        <div className="fixed top-20 right-5 z-50 flex items-center gap-2 rounded-xl bg-[#0b3b2e] px-4 py-3 text-sm font-semibold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-[#e8c97a]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Admin Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#0b3b2e] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#e8c97a]">
            Panel Operasional Hana Travel Umroh
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold">
            Dashboard Pengelola
          </h1>
          <p className="mt-0.5 text-xs text-white/75">
            Masuk sebagai <strong>{user.name}</strong> ({user.email})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Lihat Situs Publik
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-xs font-bold text-[#e8c97a] hover:bg-white/25"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "overview", label: "Ringkasan KPI", icon: LayoutDashboard },
            {
              id: "bookings",
              label: `Pendaftaran Jamaah (${bookings.length})`,
              icon: Users,
            },
            {
              id: "transfers",
              label: `Konfirmasi Transfer (${liveSummary.pendingConfirmationsCount})`,
              icon: Banknote,
            },
            {
              id: "packages",
              label: `Kelola Paket (${packages.length})`,
              icon: Package,
            },
            {
              id: "articles",
              label: `Artikel Panduan (${articles.length})`,
              icon: BookOpen,
            },
            {
              id: "inquiries",
              label: `Pesan Konsultasi (${liveSummary.newInquiriesCount} Baru)`,
              icon: MessageSquare,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? "bg-[#0b3b2e] text-white shadow-sm"
                  : "border border-[#dfd7c7] bg-white text-[#394842] hover:bg-[#f2ede3]"
              }`}
            >
              <Icon className="h-4 w-4 text-[#c69738]" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#e6dfd1] bg-white p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#52605a]">
                <span>Dana Masuk Terverifikasi</span>
                <Wallet className="h-4 w-4 text-[#c69738]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[#0b3b2e]">
                {formatIDR(liveSummary.totalRevenueCollected)}
              </div>
              <div className="mt-1 text-xs text-[#52605a]">
                Dari total kontrak {formatIDR(liveSummary.totalExpectedRevenue)}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6dfd1] bg-white p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#52605a]">
                <span>Total Jamaah Terdaftar</span>
                <Users className="h-4 w-4 text-[#c69738]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[#0b3b2e]">
                {liveSummary.totalJamaahBooked} Jamaah
              </div>
              <div className="mt-1 text-xs text-[#52605a]">
                Dalam {liveSummary.totalBookings} kode booking aktif
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6dfd1] bg-white p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#52605a]">
                <span>Okupansi Kursi Paket</span>
                <Package className="h-4 w-4 text-[#c69738]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-[#0b3b2e]">
                {liveSummary.occupancyRate}%
              </div>
              <div className="mt-1 text-xs text-[#52605a]">
                {liveSummary.activePackages} paket aktif dipasarkan
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6dfd1] bg-white p-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#52605a]">
                <span>Antrean Tindakan</span>
                <FileText className="h-4 w-4 text-[#c69738]" />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-amber-600">
                {liveSummary.pendingDpCount} Menunggu DP
              </div>
              <div className="mt-1 text-xs text-[#52605a]">
                {liveSummary.visaIssuedCount} visa terbit •{" "}
                {liveSummary.newInquiriesCount} konsultasi baru
              </div>
            </div>
          </div>

          {/* Seat Occupancy Per Package */}
          <div className="rounded-3xl border border-[#e6dfd1] bg-white p-6">
            <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
              Keterisian Kursi per Program Keberangkatan
            </h2>
            <div className="mt-4 space-y-4">
              {packages.map((pkg) => {
                const filled = Math.max(0, pkg.quotaTotal - pkg.quotaRemaining);
                const pct = Math.min(
                  100,
                  Math.round((filled / Math.max(1, pkg.quotaTotal)) * 100),
                );
                return (
                  <div key={pkg.id}>
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-bold text-[#0b3b2e]">
                        {pkg.title}{" "}
                        <span className="text-xs font-normal text-[#52605a]">
                          ({formatDateID(pkg.departureDate)})
                        </span>
                      </span>
                      <span className="text-xs font-semibold text-[#52605a]">
                        Terisi {filled}/{pkg.quotaTotal} seat (Sisa{" "}
                        {pkg.quotaRemaining})
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#efe9dc]">
                      <div
                        className="h-full rounded-full bg-[#0b3b2e]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BOOKINGS */}
      {activeTab === "bookings" && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-[#dfd7c7] bg-white p-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7c8a84]" />
              <input
                type="text"
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
                placeholder="Cari kode booking, nama jamaah, atau kota..."
                className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] py-2 pr-3 pl-10 text-sm"
              />
            </div>
            <select
              value={bookingStatusFilter}
              onChange={(e) => setBookingStatusFilter(e.target.value)}
              className="rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm font-medium"
            >
              <option value="Semua">Semua Status Pembayaran</option>
              <option value="Menunggu DP">Menunggu DP</option>
              <option value="DP Terverifikasi">DP Terverifikasi</option>
              <option value="Cicilan Berjalan">Cicilan Berjalan</option>
              <option value="Lunas">Lunas</option>
              <option value="Dibatalkan">Dibatalkan</option>
            </select>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#0b3b2e] bg-[#0b3b2e]/5 px-4 py-2 text-xs font-bold text-[#0b3b2e] hover:bg-[#0b3b2e] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV Manifest
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#dfd7c7] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#efe9dc] bg-[#faf8f5] text-xs font-bold uppercase text-[#52605a]">
                <tr>
                  <th className="px-4 py-3.5">Kode &amp; Jamaah</th>
                  <th className="px-4 py-3.5">Paket &amp; Kamar</th>
                  <th className="px-4 py-3.5">Pembayaran</th>
                  <th className="px-4 py-3.5">Status Bayar &amp; Berkas</th>
                  <th className="px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eadc]">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#faf8f5]/60">
                    <td className="px-4 py-3.5">
                      <div className="font-mono text-xs font-bold text-[#c69738]">
                        {b.bookingCode}
                      </div>
                      <div className="font-bold text-[#0b3b2e]">
                        {b.leaderName}
                      </div>
                      <div className="text-xs text-[#52605a]">
                        {b.leaderPhone} • {b.leaderCity}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#17221e]">
                        {b.packageTitleSnapshot}
                      </div>
                      <div className="text-xs text-[#52605a]">
                        {b.roomType} • {b.jamaahCount} Jamaah
                      </div>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <div className="font-bold text-[#0b3b2e]">
                        {formatIDR(b.amountPaid)}
                      </div>
                      <div className="text-xs text-[#52605a]">
                        Total: {formatIDR(b.totalPrice)}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className="inline-block rounded-full bg-[#0b3b2e]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0b3b2e]">
                          {b.paymentStatus}
                        </span>
                        <span className="inline-block rounded-full bg-[#f5ebd1] px-2.5 py-0.5 text-[11px] font-bold text-[#8a6319]">
                          {b.documentStatus}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingBooking(b)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0b3b2e] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#13604b]"
                        >
                          <Pencil className="h-3 w-3" />
                          Verifikasi
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBooking(b)}
                          aria-label={`Hapus booking ${b.bookingCode}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2B: TRANSFER CONFIRMATIONS */}
      {activeTab === "transfers" && (
        <div className="mt-6 space-y-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
              Verifikasi Konfirmasi Transfer Jamaah
            </h2>
            <p className="text-xs text-[#52605a]">
              Konfirmasi transfer yang dikirimkan jamaah dari halaman Cek
              Booking. Klik &ldquo;Terima&rdquo; untuk langsung menambahkan
              saldo terbayar pada data booking terkait.
            </p>
          </div>

          {confirmations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#dcd4c4] bg-white p-10 text-center text-sm text-[#52605a]">
              Belum ada laporan konfirmasi transfer dari jamaah.
            </div>
          ) : (
            <div className="space-y-3">
              {confirmations.map((conf) => (
                <div
                  key={conf.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#dfd7c7] bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#c69738]">
                        {conf.bookingCode}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          conf.status === "Diterima"
                            ? "bg-emerald-100 text-emerald-800"
                            : conf.status === "Ditolak"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {conf.status}
                      </span>
                    </div>
                    <div className="mt-1 text-lg font-extrabold text-[#0b3b2e]">
                      {formatIDR(conf.amount)}
                    </div>
                    <div className="text-xs text-[#394842]">
                      Pengirim: <strong>{conf.senderName}</strong> →{" "}
                      {conf.bankDestination} • Tanggal:{" "}
                      {formatDateID(conf.transferDate)}
                    </div>
                    {conf.notes && (
                      <div className="mt-1 text-xs text-[#52605a] italic">
                        &ldquo;{conf.notes}&rdquo;
                      </div>
                    )}
                  </div>

                  {conf.status === "Menunggu Verifikasi" && (
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleReviewConfirmation(conf, "Diterima")
                        }
                        className="inline-flex items-center gap-1 rounded-xl bg-[#0b3b2e] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#13604b]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Terima &amp; Tambah Saldo
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleReviewConfirmation(conf, "Ditolak")
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                      >
                        <X className="h-3.5 w-3.5" />
                        Tolak
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PACKAGES */}
      {activeTab === "packages" && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
              Daftar Paket Keberangkatan
            </h2>
            <button
              type="button"
              onClick={openNewPackageModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b3b2e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#13604b]"
            >
              <Plus className="h-4 w-4" />
              Tambah Paket Baru
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex gap-4 rounded-2xl border border-[#dfd7c7] bg-white p-4"
              >
                <img
                  src={pkg.imageUrl}
                  alt={pkg.title}
                  className="h-28 w-28 shrink-0 rounded-xl object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#f5ebd1] px-2 py-0.5 text-[11px] font-bold text-[#8a6319]">
                        {pkg.category} • {pkg.durationDays}H
                      </span>
                      <span
                        className={`text-[11px] font-bold ${
                          pkg.isActive ? "text-emerald-700" : "text-gray-500"
                        }`}
                      >
                        {pkg.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>
                    <h3 className="mt-1 font-bold text-[#0b3b2e]">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-[#52605a]">
                      Quad: <strong>{formatIDR(pkg.priceQuad)}</strong> • Sisa{" "}
                      {pkg.quotaRemaining}/{pkg.quotaTotal} seat
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => openEditPackageModal(pkg)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#dcd4c4] px-3 py-1.5 text-xs font-bold text-[#0b3b2e] hover:bg-[#faf8f5]"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePackage(pkg.id, pkg.title)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ARTICLES */}
      {activeTab === "articles" && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
              Artikel Manasik &amp; Edukasi Jamaah
            </h2>
            <button
              type="button"
              onClick={() => setArticleModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b3b2e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#13604b]"
            >
              <Plus className="h-4 w-4" />
              Tulis Artikel Baru
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {articles.map((art) => (
              <div
                key={art.id}
                className="flex flex-col justify-between rounded-2xl border border-[#dfd7c7] bg-white p-5"
              >
                <div>
                  <span className="text-xs font-bold text-[#c69738]">
                    {art.category} • {formatDateID(art.publishedAt)}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#0b3b2e]">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#52605a]">
                    {art.excerpt}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f0eadc] pt-3">
                  <Link
                    href={`/artikel/${art.slug}`}
                    className="text-xs font-bold text-[#0b3b2e] underline"
                  >
                    Buka Artikel
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDeleteArticle(art.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: INQUIRIES */}
      {activeTab === "inquiries" && (
        <div className="mt-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#0b3b2e]">
            Pesan Konsultasi &amp; Rombongan Masuk
          </h2>
          <div className="space-y-3">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-[#dfd7c7] bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-md bg-[#f5ebd1] px-2.5 py-0.5 text-[11px] font-bold text-[#8a6319]">
                      {inq.topic} • Est. {inq.estimatedPax} Pax
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[#0b3b2e]">
                      {inq.name} — {inq.phone}
                    </h3>
                    {inq.preferredMonth && (
                      <p className="text-xs text-[#52605a]">
                        Rencana: {inq.preferredMonth}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        handleUpdateInquiryStatus(
                          inq.id,
                          e.target.value as InquiryRecord["status"],
                        )
                      }
                      className="rounded-lg border border-[#dcd4c4] bg-[#faf8f5] px-3 py-1.5 text-xs font-bold text-[#0b3b2e]"
                    >
                      <option value="Baru">Baru</option>
                      <option value="Dihubungi">Dihubungi</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                    {(() => {
                      const waUrl = buildCustomerWhatsAppLink(
                        inq.phone,
                        `Assalamu'alaikum Bapak/Ibu ${inq.name}, kami dari Hana Travel Umroh menindaklanjuti pesan konsultasi Anda mengenai ${inq.topic}.`,
                      );
                      if (!waUrl) {
                        return (
                          <span className="rounded-lg border border-[#dcd4c4] bg-[#faf8f5] px-3 py-1.5 text-xs font-semibold text-[#7c8a84]">
                            Nomor Demo
                          </span>
                        );
                      }
                      return (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white"
                        >
                          Follow Up WA
                        </a>
                      );
                    })()}
                  </div>
                </div>
                <p className="mt-3 rounded-xl bg-[#faf8f5] p-3 text-sm text-[#394842]">
                  {inq.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: VERIFY BOOKING */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#f0eadc] pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-[#c69738]">
                  {editingBooking.bookingCode}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                  Verifikasi Pembayaran &amp; Dokumen
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingBooking(null)}
                className="rounded-lg p-1 text-[#52605a] hover:bg-[#f2ede3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBookingUpdate} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Status Pembayaran
                  </label>
                  <select
                    value={editingBooking.paymentStatus}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        paymentStatus: e.target.value as PaymentStatus,
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm font-semibold"
                  >
                    <option value="Menunggu DP">Menunggu DP</option>
                    <option value="DP Terverifikasi">DP Terverifikasi</option>
                    <option value="Cicilan Berjalan">Cicilan Berjalan</option>
                    <option value="Lunas">Lunas</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Status Dokumen &amp; Visa
                  </label>
                  <select
                    value={editingBooking.documentStatus}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        documentStatus: e.target.value as DocumentStatus,
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm font-semibold"
                  >
                    <option value="Belum Lengkap">Belum Lengkap</option>
                    <option value="Verifikasi Admin">Verifikasi Admin</option>
                    <option value="Dokumen Lengkap">Dokumen Lengkap</option>
                    <option value="Visa Terbit">Visa Terbit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#52605a]">
                  Nominal Sudah Dibayar (Total Kontrak:{" "}
                  {formatIDR(editingBooking.totalPrice)})
                </label>
                <input
                  type="number"
                  min={0}
                  step={100000}
                  value={editingBooking.amountPaid}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      amountPaid: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm font-bold text-[#0b3b2e]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#52605a]">
                  Checklist Verifikasi Berkas Fisik/Digital
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CHECKLIST_FIELDS.map((field) => (
                    <label
                      key={field.key}
                      className="flex items-center gap-2 rounded-xl border border-[#ebe4d5] bg-[#faf8f5] px-3 py-2 text-xs font-semibold text-[#0b3b2e]"
                    >
                      <input
                        type="checkbox"
                        checked={editingBooking.checklist[field.key]}
                        onChange={(e) =>
                          setEditingBooking({
                            ...editingBooking,
                            checklist: {
                              ...editingBooking.checklist,
                              [field.key]: e.target.checked,
                            },
                          })
                        }
                        className="accent-[#0b3b2e]"
                      />
                      {field.label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#52605a]">
                  Catatan Operasional
                </label>
                <textarea
                  rows={2}
                  value={editingBooking.notes}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      notes: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleDeleteBooking(editingBooking)}
                  className="inline-flex items-center gap-1 rounded-xl border border-red-200 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus Permanen
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingBooking(null)}
                    className="rounded-xl border border-[#dcd4c4] px-4 py-2 text-xs font-bold text-[#52605a]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={savingBooking}
                    className="rounded-xl bg-[#0b3b2e] px-5 py-2 text-xs font-bold text-white hover:bg-[#13604b]"
                  >
                    {savingBooking ? "Menyimpan..." : "Simpan Perubahan"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT PACKAGE */}
      {pkgModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#f0eadc] pb-3">
              <h3 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                {editingPkgId ? "Edit Paket Umroh" : "Tambah Paket Umroh Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setPkgModalOpen(false)}
                className="rounded-lg p-1 text-[#52605a] hover:bg-[#f2ede3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSavePackage} className="mt-4 space-y-4 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Nama Paket *
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgForm.title}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, title: e.target.value })
                    }
                    placeholder="Contoh: Umroh Syawal Berkah 9 Hari"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Subjudul Singkat *
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgForm.subtitle}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, subtitle: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Kategori
                  </label>
                  <select
                    value={pkgForm.category}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        category: e.target.value as PackageCategory,
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  >
                    <option value="Reguler">Reguler</option>
                    <option value="VIP">VIP</option>
                    <option value="Plus Wisata">Plus Wisata</option>
                    <option value="Ramadhan">Ramadhan</option>
                    <option value="Hemat">Hemat</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Badge Promo (Opsional)
                  </label>
                  <input
                    type="text"
                    value={pkgForm.badge}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, badge: e.target.value })
                    }
                    placeholder="Best Seller / Seat Terbatas"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Tanggal Berangkat
                  </label>
                  <input
                    type="date"
                    value={pkgForm.departureDate}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, departureDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Label Bulan
                  </label>
                  <input
                    type="text"
                    value={pkgForm.departureMonth}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, departureMonth: e.target.value })
                    }
                    placeholder="Mei 2027"
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Durasi (Hari)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={30}
                    value={pkgForm.durationDays}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        durationDays: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Gambar Paket
                  </label>
                  <select
                    value={pkgForm.imageUrl}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, imageUrl: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  >
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Harga Quad (IDR)
                  </label>
                  <input
                    type="number"
                    step={100000}
                    value={pkgForm.priceQuad}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        priceQuad: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Harga Triple (IDR)
                  </label>
                  <input
                    type="number"
                    step={100000}
                    value={pkgForm.priceTriple}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        priceTriple: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Harga Double (IDR)
                  </label>
                  <input
                    type="number"
                    step={100000}
                    value={pkgForm.priceDouble}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        priceDouble: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Sisa Kuota / Total Kuota
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      value={pkgForm.quotaRemaining}
                      onChange={(e) =>
                        setPkgForm({
                          ...pkgForm,
                          quotaRemaining: Number(e.target.value),
                        })
                      }
                      className="rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                    />
                    <input
                      type="number"
                      min={1}
                      value={pkgForm.quotaTotal}
                      onChange={(e) =>
                        setPkgForm({
                          ...pkgForm,
                          quotaTotal: Number(e.target.value),
                        })
                      }
                      className="rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs font-bold text-[#0b3b2e]">
                  <input
                    type="checkbox"
                    checked={pkgForm.isFeatured}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, isFeatured: e.target.checked })
                    }
                    className="accent-[#0b3b2e]"
                  />
                  Tampilkan sebagai Unggulan
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-[#0b3b2e]">
                  <input
                    type="checkbox"
                    checked={pkgForm.isActive}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, isActive: e.target.checked })
                    }
                    className="accent-[#0b3b2e]"
                  />
                  Paket Aktif (Tampil di Katalog Publik)
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-[#f0eadc] pt-4">
                <button
                  type="button"
                  onClick={() => setPkgModalOpen(false)}
                  className="rounded-xl border border-[#dcd4c4] px-4 py-2 text-xs font-bold text-[#52605a]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingPkg}
                  className="rounded-xl bg-[#0b3b2e] px-5 py-2 text-xs font-bold text-white hover:bg-[#13604b]"
                >
                  {savingPkg ? "Menyimpan..." : "Simpan Paket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD ARTICLE */}
      {articleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#f0eadc] pb-3">
              <h3 className="font-serif text-2xl font-bold text-[#0b3b2e]">
                Terbitkan Artikel Panduan Baru
              </h3>
              <button
                type="button"
                onClick={() => setArticleModalOpen(false)}
                className="rounded-lg p-1 text-[#52605a] hover:bg-[#f2ede3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handlePublishArticle} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#52605a]">
                  Judul Artikel *
                </label>
                <input
                  type="text"
                  required
                  value={articleForm.title}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Kategori
                  </label>
                  <select
                    value={articleForm.category}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        category: e.target.value as ArticleRecord["category"],
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm"
                  >
                    <option value="Panduan Manasik">Panduan Manasik</option>
                    <option value="Persiapan Ibadah">Persiapan Ibadah</option>
                    <option value="Tips Perjalanan">Tips Perjalanan</option>
                    <option value="Berita Hana">Berita Hana</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#52605a]">
                    Sampul Gambar
                  </label>
                  <select
                    value={articleForm.imageUrl}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        imageUrl: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3 py-2 text-sm"
                  >
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#52605a]">
                  Ringkasan Singkat *
                </label>
                <textarea
                  required
                  rows={2}
                  value={articleForm.excerpt}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, excerpt: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#52605a]">
                  Isi Lengkap Artikel *
                </label>
                <textarea
                  required
                  rows={5}
                  value={articleForm.content}
                  onChange={(e) =>
                    setArticleForm({ ...articleForm, content: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dcd4c4] bg-[#faf8f5] px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setArticleModalOpen(false)}
                  className="rounded-xl border border-[#dcd4c4] px-4 py-2 text-xs font-bold text-[#52605a]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingArticle}
                  className="rounded-xl bg-[#0b3b2e] px-5 py-2 text-xs font-bold text-white"
                >
                  {savingArticle ? "Menerbitkan..." : "Terbitkan Artikel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
