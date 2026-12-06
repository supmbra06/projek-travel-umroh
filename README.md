# Al-Mabrur Wisata — Website Fullstack Penyelenggara Perjalanan Ibadah Umroh

Projek website fullstack **Al-Mabrur Wisata (PT Al-Mabrur Berkah Haramain)** yang dibangun menggunakan **Next.js App Router, TypeScript, Tailwind CSS v4, dan SQLite (`@libsql/client`)**. Dirancang untuk memenuhi standar operasional biro perjalanan umroh modern di Indonesia dengan alur layanan jamaah dari eksplorasi paket hingga portal operasional admin.

## Fitur Utama

### 1. Website Publik & Eksplorasi Paket
- **Beranda Profesional (`/`)**: Hero banner Masjidil Haram, bilah pencarian paket cepat, pilar komitmen *5 Pasti Umroh Kemenag*, showcase paket unggulan dengan filter kategori, alur pelayanan 4 langkah, testimoni alumni jamaah, artikel panduan manasik, FAQ interaktif, dan formulir konsultasi.
- **Katalog & Perbandingan Paket (`/paket`)**: Filter berdasarkan kata kunci, kategori (*Reguler, VIP, Plus Wisata, Ramadhan, Hemat*), bulan keberangkatan, bandara asal, batas anggaran harga Quad, pengurutan, serta **Perbandingan Paket Side-by-Side** hingga 3 paket sekaligus.
- **Detail Paket (`/paket/[slug]`)**: Galeri foto interaktif, informasi hotel Makkah & Madinah beserta jarak ke masjid, itinerary harian lengkap, rincian fasilitas termasuk & belum termasuk, serta kalkulator harga dinamis sesuai tipe kamar (*Quad / Triple / Double*) dan jumlah jamaah.
- **Galeri & Jadwal Manasik (`/galeri`)**: Jadwal bimbingan manasik tatap muka dan online terdekat serta galeri dokumentasi perjalanan dengan pratinjau lightbox.

### 2. Fitur Interaktif Jamaah
- **Pendaftaran Jamaah Online (`/daftar`)**: Formulir 3 langkah (pilih paket & kamar → data ketua rombongan + jamaah tambahan dinamis → konfirmasi). Terhubung langsung ke database SQLite, mengurangi sisa kuota kursi secara atomik, menerbitkan **Kode Booking**, dan menyimpan kode terakhir secara otomatis di browser agar tidak hilang saat berpindah halaman.
- **Cek Status Booking, Cetak Invoice & Konfirmasi Transfer (`/cek-booking`)**: Pelacakan progres pembayaran, status berkas/visa, checklist kelengkapan 6 dokumen (KTP, KK, Paspor, Vaksin Meningitis, Buku Nikah, Pas Foto), daftar manifest jamaah, **Cetak Invoice**, serta **Konfirmasi Transfer DP/Cicilan**.
- **Kalkulator Tabungan Umroh (`/kalkulator`)**: Simulasi tabungan syariah 0% bunga berdasarkan harga paket nyata di database, DP awal, dan tenor 3–36 bulan, lengkap dengan proyeksi pertumbuhan tabungan dan pengajuan program tabungan.
- **Panduan Manasik & Tentang Kami (`/artikel`, `/tentang`)**: Pencarian & filter kategori artikel edukasi ibadah, tata cara umroh sesuai sunnah, legalitas PPIU Kemenag RI, dan profil asatidz/muthawwif.

### 3. Dashboard Pengelola & Autentikasi (`/admin`)
- **Autentikasi Aman**: Hashing kata sandi menggunakan `crypto.scryptSync` + `timingSafeEqual` dan cookie sesi `HttpOnly` bertanda tangan HMAC-SHA256.
- **Ringkasan KPI**: Total dana masuk, total jamaah terdaftar, tingkat okupansi kursi per paket, antrean verifikasi DP, konfirmasi transfer masuk, dan pesan konsultasi baru.
- **Kelola Pendaftaran & Verifikasi Dokumen**: Admin dapat memperbarui nominal pembayaran, status pembayaran (*Menunggu DP → DP Terverifikasi → Cicilan Berjalan → Lunas → Dibatalkan*), status visa, mencentang 6 checklist berkas jamaah, **Export CSV Manifest Jamaah**, dan **Hapus Permanen** booking (dengan pengembalian kuota kursi otomatis).
- **Verifikasi Konfirmasi Transfer**: Panel 1-klik untuk menyetujui atau menolak laporan transfer jamaah dan otomatis memperbarui saldo terbayar.
- **CRUD Paket, Artikel, & Leads Konsultasi**: Tambah/edit/hapus paket umroh, terbitkan/hapus artikel panduan, dan tindak lanjuti atau hapus pesan konsultasi.

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React 19
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS v4 + Lucide Icons
- **Database**: SQLite lokal via `@libsql/client` (`data/hana-travel.db`, otomatis terinisialisasi & terisi data awal saat dijalankan pertama kali)

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

### Konfigurasi Opsional (`.env.local`)
- `SESSION_SECRET` — Kunci rahasia penandatanganan cookie sesi admin.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Nomor WhatsApp resmi travel (mis. `62812xxxxxxxx`). Jika belum diisi, tombol konsultasi akan diarahkan ke formulir konsultasi di halaman utama demi keamanan mode demo.

### Akun & Data Demo untuk Pengujian
- **Portal Admin (`/admin/login`)**:
  - Email: `admin@almabrurwisata.id`
  - Kata Sandi: `HanaAdmin2026!`
- **Kode Booking Contoh (`/cek-booking`)**:
  - `HTU-2612-1042` (Cicilan Berjalan • Dokumen Lengkap)
  - `HTU-2612-2089` (Lunas • Visa Terbit)
  - `HTU-2612-3155` (Menunggu DP • Verifikasi Admin)
