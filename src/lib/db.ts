import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";
import { hashPassword } from "./auth";
import {
  SEED_ARTICLES,
  SEED_BOOKINGS,
  SEED_INQUIRIES,
  SEED_PACKAGES,
  SEED_TESTIMONIALS,
} from "./seed-data";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "hana-travel.db");

declare global {
  var __hanaLibsqlClient: Client | undefined;
  var __hanaDbInitPromise: Promise<void> | undefined;
}

function createLibsqlClient(): Client {
  const remoteUrl = process.env.TURSO_DATABASE_URL;
  if (remoteUrl) {
    return createClient({
      url: remoteUrl,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const url = `file:${DB_FILE.replace(/\\/g, "/")}`;
  return createClient({ url });
}

export function getDbClient(): Client {
  if (!globalThis.__hanaLibsqlClient) {
    globalThis.__hanaLibsqlClient = createLibsqlClient();
  }
  return globalThis.__hanaLibsqlClient;
}

async function runSchemaAndSeed(): Promise<void> {
  const db = getDbClient();

  await db.executeMultiple(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      category TEXT NOT NULL,
      badge TEXT,
      duration_days INTEGER NOT NULL,
      departure_date TEXT NOT NULL,
      departure_month TEXT NOT NULL,
      departure_city TEXT NOT NULL,
      airline TEXT NOT NULL,
      hotel_makkah TEXT NOT NULL,
      hotel_makkah_stars INTEGER NOT NULL DEFAULT 5,
      hotel_makkah_distance TEXT NOT NULL,
      hotel_madinah TEXT NOT NULL,
      hotel_madinah_stars INTEGER NOT NULL DEFAULT 5,
      hotel_madinah_distance TEXT NOT NULL,
      price_quad INTEGER NOT NULL,
      price_triple INTEGER NOT NULL,
      price_double INTEGER NOT NULL,
      dp_amount INTEGER NOT NULL,
      quota_total INTEGER NOT NULL,
      quota_remaining INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      gallery_json TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      itinerary_json TEXT NOT NULL,
      included_json TEXT NOT NULL,
      excluded_json TEXT NOT NULL,
      muthawwif TEXT NOT NULL,
      is_featured INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_code TEXT NOT NULL UNIQUE,
      package_id INTEGER NOT NULL,
      package_title_snapshot TEXT NOT NULL,
      departure_date_snapshot TEXT NOT NULL DEFAULT '',
      room_type TEXT NOT NULL,
      jamaah_count INTEGER NOT NULL,
      unit_price INTEGER NOT NULL,
      total_price INTEGER NOT NULL,
      dp_required INTEGER NOT NULL,
      amount_paid INTEGER NOT NULL DEFAULT 0,
      leader_name TEXT NOT NULL,
      leader_nik TEXT NOT NULL,
      leader_phone TEXT NOT NULL,
      leader_email TEXT NOT NULL,
      leader_gender TEXT NOT NULL,
      leader_birth_date TEXT NOT NULL,
      leader_city TEXT NOT NULL,
      passport_number TEXT NOT NULL DEFAULT '',
      passport_expiry TEXT NOT NULL DEFAULT '',
      has_passport INTEGER NOT NULL DEFAULT 0,
      passengers_json TEXT NOT NULL DEFAULT '[]',
      notes TEXT NOT NULL DEFAULT '',
      payment_status TEXT NOT NULL DEFAULT 'Menunggu DP',
      document_status TEXT NOT NULL DEFAULT 'Verifikasi Admin',
      checklist_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      image_url TEXT NOT NULL,
      author TEXT NOT NULL,
      read_minutes INTEGER NOT NULL DEFAULT 5,
      published_at TEXT NOT NULL,
      is_published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      jamaah_name TEXT NOT NULL,
      origin_city TEXT NOT NULL,
      package_taken TEXT NOT NULL,
      departure_label TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      quote TEXT NOT NULL,
      image_url TEXT NOT NULL,
      is_featured INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      topic TEXT NOT NULL,
      preferred_month TEXT NOT NULL DEFAULT '',
      estimated_pax INTEGER NOT NULL DEFAULT 1,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Baru',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS payment_confirmations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id INTEGER NOT NULL,
      booking_code TEXT NOT NULL,
      sender_name TEXT NOT NULL,
      bank_destination TEXT NOT NULL,
      amount INTEGER NOT NULL,
      transfer_date TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Menunggu Verifikasi',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
    );
  `);

  const userCountRes = await db.execute("SELECT COUNT(*) as cnt FROM users");
  const userCount = Number(userCountRes.rows[0]?.cnt ?? 0);
  if (userCount === 0) {
    await db.execute({
      sql: "INSERT INTO users (email, name, role, password_hash) VALUES (?, ?, ?, ?)",
      args: [
        "admin@almabrurwisata.id",
        "Hj. Rahma Maulida (Admin Utama)",
        "superadmin",
        hashPassword("HanaAdmin2026!"),
      ],
    });
  }

  const pkgCountRes = await db.execute("SELECT COUNT(*) as cnt FROM packages");
  const pkgCount = Number(pkgCountRes.rows[0]?.cnt ?? 0);
  if (pkgCount === 0) {
    const pkgIdBySlug = new Map<string, { id: number; title: string; date: string }>();
    for (const pkg of SEED_PACKAGES) {
      const insertRes = await db.execute({
        sql: `INSERT INTO packages (
          slug, title, subtitle, category, badge, duration_days,
          departure_date, departure_month, departure_city, airline,
          hotel_makkah, hotel_makkah_stars, hotel_makkah_distance,
          hotel_madinah, hotel_madinah_stars, hotel_madinah_distance,
          price_quad, price_triple, price_double, dp_amount,
          quota_total, quota_remaining, image_url,
          gallery_json, highlights_json, itinerary_json,
          included_json, excluded_json, muthawwif, is_featured, is_active
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          pkg.slug,
          pkg.title,
          pkg.subtitle,
          pkg.category,
          pkg.badge,
          pkg.durationDays,
          pkg.departureDate,
          pkg.departureMonth,
          pkg.departureCity,
          pkg.airline,
          pkg.hotelMakkah,
          pkg.hotelMakkahStars,
          pkg.hotelMakkahDistance,
          pkg.hotelMadinah,
          pkg.hotelMadinahStars,
          pkg.hotelMadinahDistance,
          pkg.priceQuad,
          pkg.priceTriple,
          pkg.priceDouble,
          pkg.dpAmount,
          pkg.quotaTotal,
          pkg.quotaRemaining,
          pkg.imageUrl,
          JSON.stringify(pkg.gallery),
          JSON.stringify(pkg.highlights),
          JSON.stringify(pkg.itinerary),
          JSON.stringify(pkg.included),
          JSON.stringify(pkg.excluded),
          pkg.muthawwif,
          pkg.isFeatured ? 1 : 0,
          pkg.isActive ? 1 : 0,
        ],
      });
      pkgIdBySlug.set(pkg.slug, {
        id: Number(insertRes.lastInsertRowid),
        title: pkg.title,
        date: pkg.departureDate,
      });
    }

    const bookingCountRes = await db.execute("SELECT COUNT(*) as cnt FROM bookings");
    if (Number(bookingCountRes.rows[0]?.cnt ?? 0) === 0) {
      for (const b of SEED_BOOKINGS) {
        const refPkg = pkgIdBySlug.get(b.packageSlug);
        if (!refPkg) continue;
        await db.execute({
          sql: `INSERT INTO bookings (
            booking_code, package_id, package_title_snapshot, departure_date_snapshot,
            room_type, jamaah_count, unit_price, total_price, dp_required, amount_paid,
            leader_name, leader_nik, leader_phone, leader_email, leader_gender,
            leader_birth_date, leader_city, passport_number, passport_expiry,
            has_passport, passengers_json, notes, payment_status, document_status, checklist_json
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [
            b.bookingCode,
            refPkg.id,
            refPkg.title,
            refPkg.date,
            b.roomType,
            b.jamaahCount,
            b.unitPrice,
            b.totalPrice,
            b.dpRequired,
            b.amountPaid,
            b.leaderName,
            b.leaderNik,
            b.leaderPhone,
            b.leaderEmail,
            b.leaderGender,
            b.leaderBirthDate,
            b.leaderCity,
            b.passportNumber,
            b.passportExpiry,
            b.hasPassport ? 1 : 0,
            JSON.stringify(b.passengers),
            b.notes,
            b.paymentStatus,
            b.documentStatus,
            JSON.stringify(b.checklist),
          ],
        });
      }
    }
  }

  const artCountRes = await db.execute("SELECT COUNT(*) as cnt FROM articles");
  if (Number(artCountRes.rows[0]?.cnt ?? 0) === 0) {
    for (const art of SEED_ARTICLES) {
      await db.execute({
        sql: `INSERT INTO articles (
          slug, title, category, excerpt, content, image_url, author, read_minutes, published_at, is_published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          art.slug,
          art.title,
          art.category,
          art.excerpt,
          art.content,
          art.imageUrl,
          art.author,
          art.readMinutes,
          art.publishedAt,
          art.isPublished ? 1 : 0,
        ],
      });
    }
  }

  const testCountRes = await db.execute("SELECT COUNT(*) as cnt FROM testimonials");
  if (Number(testCountRes.rows[0]?.cnt ?? 0) === 0) {
    for (const t of SEED_TESTIMONIALS) {
      await db.execute({
        sql: `INSERT INTO testimonials (
          jamaah_name, origin_city, package_taken, departure_label, rating, quote, image_url, is_featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          t.jamaahName,
          t.originCity,
          t.packageTaken,
          t.departureLabel,
          t.rating,
          t.quote,
          t.imageUrl,
          t.isFeatured ? 1 : 0,
        ],
      });
    }
  }

  const inqCountRes = await db.execute("SELECT COUNT(*) as cnt FROM inquiries");
  if (Number(inqCountRes.rows[0]?.cnt ?? 0) === 0) {
    for (const inq of SEED_INQUIRIES) {
      await db.execute({
        sql: `INSERT INTO inquiries (
          name, phone, email, topic, preferred_month, estimated_pax, message, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          inq.name,
          inq.phone,
          inq.email,
          inq.topic,
          inq.preferredMonth,
          inq.estimatedPax,
          inq.message,
          inq.status,
        ],
      });
    }
  }

  const payConfRes = await db.execute(
    "SELECT COUNT(*) as cnt FROM payment_confirmations",
  );
  if (Number(payConfRes.rows[0]?.cnt ?? 0) === 0) {
    const sampleBooking = await db.execute({
      sql: "SELECT id, booking_code FROM bookings WHERE booking_code = ? LIMIT 1",
      args: ["HTU-2612-3155"],
    });
    if (sampleBooking.rows[0]) {
      await db.execute({
        sql: `INSERT INTO payment_confirmations (
          booking_id, booking_code, sender_name, bank_destination, amount, transfer_date, notes, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          Number(sampleBooking.rows[0].id),
          String(sampleBooking.rows[0].booking_code),
          "Ratna Dewi Kusuma",
          "Bank Syariah Indonesia (BSI)",
          7500000,
          "2026-12-03",
          "Transfer DP Umroh Plus Turki via BSI Mobile.",
          "Menunggu Verifikasi",
        ],
      });
    }
  }
}

export async function ensureDb(): Promise<Client> {
  if (!globalThis.__hanaDbInitPromise) {
    globalThis.__hanaDbInitPromise = runSchemaAndSeed().catch((err) => {
      globalThis.__hanaDbInitPromise = undefined;
      throw err;
    });
  }
  await globalThis.__hanaDbInitPromise;
  return getDbClient();
}
