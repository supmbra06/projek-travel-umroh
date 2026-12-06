import type { Row } from "@libsql/client";
import { verifyPassword } from "./auth";
import { ensureDb } from "./db";
import { generateBookingCode, slugify } from "./format";
import type {
  AdminUser,
  ArticleRecord,
  BookingRecord,
  DocumentChecklist,
  DocumentStatus,
  InquiryRecord,
  ItineraryDay,
  PackageCategory,
  PassengerDetail,
  PaymentConfirmationRecord,
  PaymentConfirmationStatus,
  PaymentStatus,
  RoomType,
  TestimonialRecord,
  UmrohPackage,
} from "./types";

function safeJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string" || !raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const DEFAULT_CHECKLIST: DocumentChecklist = {
  ktp: false,
  kk: false,
  paspor: false,
  vaksinMeningitis: false,
  bukuNikah: false,
  pasFoto: false,
};

function normalizeBrandText(text: string): string {
  return text
    .replace(/PT Hana Wisata Haramain/g, "PT Al-Mabrur Berkah Haramain")
    .replace(/Hana Travel Umroh/g, "Al-Mabrur Wisata")
    .replace(/Hana Travel/g, "Al-Mabrur Wisata")
    .replace(/Berita Hana/g, "Berita Al-Mabrur");
}

function mapPackageRow(row: Row): UmrohPackage {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    subtitle: String(row.subtitle),
    category: String(row.category) as PackageCategory,
    badge: row.badge ? String(row.badge) : null,
    durationDays: Number(row.duration_days),
    departureDate: String(row.departure_date),
    departureMonth: String(row.departure_month),
    departureCity: String(row.departure_city),
    airline: String(row.airline),
    hotelMakkah: String(row.hotel_makkah),
    hotelMakkahStars: Number(row.hotel_makkah_stars),
    hotelMakkahDistance: String(row.hotel_makkah_distance),
    hotelMadinah: String(row.hotel_madinah),
    hotelMadinahStars: Number(row.hotel_madinah_stars),
    hotelMadinahDistance: String(row.hotel_madinah_distance),
    priceQuad: Number(row.price_quad),
    priceTriple: Number(row.price_triple),
    priceDouble: Number(row.price_double),
    dpAmount: Number(row.dp_amount),
    quotaTotal: Number(row.quota_total),
    quotaRemaining: Number(row.quota_remaining),
    imageUrl: String(row.image_url),
    gallery: safeJson<string[]>(row.gallery_json, []),
    highlights: safeJson<string[]>(row.highlights_json, []).map(normalizeBrandText),
    itinerary: safeJson<ItineraryDay[]>(row.itinerary_json, []),
    included: safeJson<string[]>(row.included_json, []).map(normalizeBrandText),
    excluded: safeJson<string[]>(row.excluded_json, []).map(normalizeBrandText),
    muthawwif: String(row.muthawwif),
    isFeatured: Number(row.is_featured) === 1,
    isActive: Number(row.is_active) === 1,
    createdAt: String(row.created_at),
  };
}

function mapBookingRow(row: Row): BookingRecord {
  const rawChecklist = safeJson<Partial<DocumentChecklist>>(
    row.checklist_json,
    {},
  );
  return {
    id: Number(row.id),
    bookingCode: String(row.booking_code),
    packageId: Number(row.package_id),
    packageSlug: row.package_slug ? String(row.package_slug) : undefined,
    packageTitleSnapshot: String(row.package_title_snapshot),
    departureDateSnapshot: row.departure_date_snapshot
      ? String(row.departure_date_snapshot)
      : undefined,
    roomType: String(row.room_type) as RoomType,
    jamaahCount: Number(row.jamaah_count),
    unitPrice: Number(row.unit_price),
    totalPrice: Number(row.total_price),
    dpRequired: Number(row.dp_required),
    amountPaid: Number(row.amount_paid),
    leaderName: String(row.leader_name),
    leaderNik: String(row.leader_nik),
    leaderPhone: String(row.leader_phone),
    leaderEmail: String(row.leader_email),
    leaderGender: String(row.leader_gender) as "Laki-laki" | "Perempuan",
    leaderBirthDate: String(row.leader_birth_date),
    leaderCity: String(row.leader_city),
    passportNumber: String(row.passport_number ?? ""),
    passportExpiry: String(row.passport_expiry ?? ""),
    hasPassport: Number(row.has_passport) === 1,
    passengers: safeJson<PassengerDetail[]>(row.passengers_json, []),
    notes: String(row.notes ?? ""),
    paymentStatus: String(row.payment_status) as PaymentStatus,
    documentStatus: String(row.document_status) as DocumentStatus,
    checklist: { ...DEFAULT_CHECKLIST, ...rawChecklist },
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapArticleRow(row: Row): ArticleRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: normalizeBrandText(String(row.title)),
    category: normalizeBrandText(
      String(row.category),
    ) as ArticleRecord["category"],
    excerpt: normalizeBrandText(String(row.excerpt)),
    content: normalizeBrandText(String(row.content)),
    imageUrl: String(row.image_url),
    author: normalizeBrandText(String(row.author)),
    readMinutes: Number(row.read_minutes),
    publishedAt: String(row.published_at),
    isPublished: Number(row.is_published) === 1,
  };
}

function mapTestimonialRow(row: Row): TestimonialRecord {
  return {
    id: Number(row.id),
    jamaahName: String(row.jamaah_name),
    originCity: String(row.origin_city),
    packageTaken: String(row.package_taken),
    departureLabel: String(row.departure_label),
    rating: Number(row.rating),
    quote: String(row.quote),
    imageUrl: String(row.image_url),
    isFeatured: Number(row.is_featured) === 1,
  };
}

function mapInquiryRow(row: Row): InquiryRecord {
  return {
    id: Number(row.id),
    name: String(row.name),
    phone: String(row.phone),
    email: String(row.email ?? ""),
    topic: String(row.topic),
    preferredMonth: String(row.preferred_month ?? ""),
    estimatedPax: Number(row.estimated_pax ?? 1),
    message: String(row.message),
    status: String(row.status) as InquiryRecord["status"],
    createdAt: String(row.created_at),
  };
}

export interface PackageFilterOptions {
  search?: string;
  category?: string;
  month?: string;
  city?: string;
  maxPrice?: number;
  includeInactive?: boolean;
}

export async function listPackages(
  options: PackageFilterOptions = {},
): Promise<UmrohPackage[]> {
  const db = await ensureDb();
  const clauses: string[] = [];
  const args: (string | number)[] = [];

  if (!options.includeInactive) {
    clauses.push("is_active = 1");
  }
  if (options.category && options.category !== "Semua") {
    clauses.push("category = ?");
    args.push(options.category);
  }
  if (options.month && options.month !== "Semua") {
    clauses.push("departure_month = ?");
    args.push(options.month);
  }
  if (options.city && options.city !== "Semua") {
    clauses.push("departure_city = ?");
    args.push(options.city);
  }
  if (options.maxPrice && options.maxPrice > 0) {
    clauses.push("price_quad <= ?");
    args.push(options.maxPrice);
  }
  if (options.search && options.search.trim().length > 0) {
    const q = `%${options.search.trim()}%`;
    clauses.push(
      "(title LIKE ? OR subtitle LIKE ? OR hotel_makkah LIKE ? OR hotel_madinah LIKE ? OR airline LIKE ?)",
    );
    args.push(q, q, q, q, q);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const res = await db.execute({
    sql: `SELECT * FROM packages ${where} ORDER BY is_featured DESC, departure_date ASC`,
    args,
  });

  return res.rows.map(mapPackageRow);
}

export async function getPackageBySlug(
  slug: string,
): Promise<UmrohPackage | null> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "SELECT * FROM packages WHERE slug = ? LIMIT 1",
    args: [slug],
  });
  return res.rows[0] ? mapPackageRow(res.rows[0]) : null;
}

export async function getPackageById(id: number): Promise<UmrohPackage | null> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "SELECT * FROM packages WHERE id = ? LIMIT 1",
    args: [id],
  });
  return res.rows[0] ? mapPackageRow(res.rows[0]) : null;
}

export interface UpsertPackageInput {
  title: string;
  subtitle: string;
  category: PackageCategory;
  badge?: string | null;
  durationDays: number;
  departureDate: string;
  departureMonth: string;
  departureCity: string;
  airline: string;
  hotelMakkah: string;
  hotelMakkahStars: number;
  hotelMakkahDistance: string;
  hotelMadinah: string;
  hotelMadinahStars: number;
  hotelMadinahDistance: string;
  priceQuad: number;
  priceTriple: number;
  priceDouble: number;
  dpAmount: number;
  quotaTotal: number;
  quotaRemaining: number;
  imageUrl: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  muthawwif: string;
  isFeatured: boolean;
  isActive: boolean;
}

export async function createPackage(
  input: UpsertPackageInput,
): Promise<UmrohPackage> {
  const db = await ensureDb();
  const baseSlug = slugify(input.title) || "paket-umroh";
  const existing = await getPackageBySlug(baseSlug);
  const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const res = await db.execute({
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
      slug,
      input.title,
      input.subtitle,
      input.category,
      input.badge ?? null,
      input.durationDays,
      input.departureDate,
      input.departureMonth,
      input.departureCity,
      input.airline,
      input.hotelMakkah,
      input.hotelMakkahStars,
      input.hotelMakkahDistance,
      input.hotelMadinah,
      input.hotelMadinahStars,
      input.hotelMadinahDistance,
      input.priceQuad,
      input.priceTriple,
      input.priceDouble,
      input.dpAmount,
      input.quotaTotal,
      input.quotaRemaining,
      input.imageUrl,
      JSON.stringify([input.imageUrl, "/images/hero-makkah.jpg", "/images/madinah-nabawi.jpg"]),
      JSON.stringify(input.highlights),
      JSON.stringify(input.itinerary),
      JSON.stringify(input.included),
      JSON.stringify(input.excluded),
      input.muthawwif,
      input.isFeatured ? 1 : 0,
      input.isActive ? 1 : 0,
    ],
  });

  const created = await getPackageById(Number(res.lastInsertRowid));
  if (!created) throw new Error("Gagal membaca paket yang baru dibuat.");
  return created;
}

export async function updatePackage(
  id: number,
  input: Partial<UpsertPackageInput>,
): Promise<UmrohPackage | null> {
  const db = await ensureDb();
  const current = await getPackageById(id);
  if (!current) return null;

  const merged: UpsertPackageInput = {
    title: input.title ?? current.title,
    subtitle: input.subtitle ?? current.subtitle,
    category: input.category ?? current.category,
    badge: input.badge !== undefined ? input.badge : current.badge,
    durationDays: input.durationDays ?? current.durationDays,
    departureDate: input.departureDate ?? current.departureDate,
    departureMonth: input.departureMonth ?? current.departureMonth,
    departureCity: input.departureCity ?? current.departureCity,
    airline: input.airline ?? current.airline,
    hotelMakkah: input.hotelMakkah ?? current.hotelMakkah,
    hotelMakkahStars: input.hotelMakkahStars ?? current.hotelMakkahStars,
    hotelMakkahDistance: input.hotelMakkahDistance ?? current.hotelMakkahDistance,
    hotelMadinah: input.hotelMadinah ?? current.hotelMadinah,
    hotelMadinahStars: input.hotelMadinahStars ?? current.hotelMadinahStars,
    hotelMadinahDistance: input.hotelMadinahDistance ?? current.hotelMadinahDistance,
    priceQuad: input.priceQuad ?? current.priceQuad,
    priceTriple: input.priceTriple ?? current.priceTriple,
    priceDouble: input.priceDouble ?? current.priceDouble,
    dpAmount: input.dpAmount ?? current.dpAmount,
    quotaTotal: input.quotaTotal ?? current.quotaTotal,
    quotaRemaining: input.quotaRemaining ?? current.quotaRemaining,
    imageUrl: input.imageUrl ?? current.imageUrl,
    highlights: input.highlights ?? current.highlights,
    itinerary: input.itinerary ?? current.itinerary,
    included: input.included ?? current.included,
    excluded: input.excluded ?? current.excluded,
    muthawwif: input.muthawwif ?? current.muthawwif,
    isFeatured: input.isFeatured ?? current.isFeatured,
    isActive: input.isActive ?? current.isActive,
  };

  await db.execute({
    sql: `UPDATE packages SET
      title = ?, subtitle = ?, category = ?, badge = ?, duration_days = ?,
      departure_date = ?, departure_month = ?, departure_city = ?, airline = ?,
      hotel_makkah = ?, hotel_makkah_stars = ?, hotel_makkah_distance = ?,
      hotel_madinah = ?, hotel_madinah_stars = ?, hotel_madinah_distance = ?,
      price_quad = ?, price_triple = ?, price_double = ?, dp_amount = ?,
      quota_total = ?, quota_remaining = ?, image_url = ?,
      highlights_json = ?, itinerary_json = ?, included_json = ?, excluded_json = ?,
      muthawwif = ?, is_featured = ?, is_active = ?
      WHERE id = ?`,
    args: [
      merged.title,
      merged.subtitle,
      merged.category,
      merged.badge ?? null,
      merged.durationDays,
      merged.departureDate,
      merged.departureMonth,
      merged.departureCity,
      merged.airline,
      merged.hotelMakkah,
      merged.hotelMakkahStars,
      merged.hotelMakkahDistance,
      merged.hotelMadinah,
      merged.hotelMadinahStars,
      merged.hotelMadinahDistance,
      merged.priceQuad,
      merged.priceTriple,
      merged.priceDouble,
      merged.dpAmount,
      merged.quotaTotal,
      merged.quotaRemaining,
      merged.imageUrl,
      JSON.stringify(merged.highlights),
      JSON.stringify(merged.itinerary),
      JSON.stringify(merged.included),
      JSON.stringify(merged.excluded),
      merged.muthawwif,
      merged.isFeatured ? 1 : 0,
      merged.isActive ? 1 : 0,
      id,
    ],
  });

  return getPackageById(id);
}

export async function deletePackage(id: number): Promise<boolean> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "DELETE FROM packages WHERE id = ?",
    args: [id],
  });
  return res.rowsAffected > 0;
}

export interface CreateBookingInput {
  packageId: number;
  roomType: RoomType;
  jamaahCount: number;
  leaderName: string;
  leaderNik: string;
  leaderPhone: string;
  leaderEmail: string;
  leaderGender: "Laki-laki" | "Perempuan";
  leaderBirthDate: string;
  leaderCity: string;
  passportNumber?: string;
  passportExpiry?: string;
  hasPassport: boolean;
  passengers: PassengerDetail[];
  notes?: string;
}

export function getUnitPriceByRoom(
  pkg: UmrohPackage,
  roomType: RoomType,
): number {
  const map: Record<RoomType, number> = {
    Quad: pkg.priceQuad,
    Triple: pkg.priceTriple,
    Double: pkg.priceDouble,
  };
  return map[roomType];
}

export async function createBooking(
  input: CreateBookingInput,
): Promise<BookingRecord> {
  const db = await ensureDb();
  const pkg = await getPackageById(input.packageId);
  if (!pkg || !pkg.isActive) {
    throw new Error("Paket umroh tidak ditemukan atau sedang tidak aktif.");
  }
  if (input.jamaahCount < 1 || input.jamaahCount > 15) {
    throw new Error("Jumlah jamaah harus antara 1 sampai 15 orang.");
  }
  if (pkg.quotaRemaining < input.jamaahCount) {
    throw new Error(
      `Maaf, sisa kuota paket hanya ${pkg.quotaRemaining} kursi.`,
    );
  }

  const unitPrice = getUnitPriceByRoom(pkg, input.roomType);
  const totalPrice = unitPrice * input.jamaahCount;
  const dpRequired = pkg.dpAmount * input.jamaahCount;
  const bookingCode = generateBookingCode();
  const checklist: DocumentChecklist = {
    ktp: true,
    kk: false,
    paspor: Boolean(input.hasPassport && input.passportNumber?.trim()),
    vaksinMeningitis: false,
    bukuNikah: false,
    pasFoto: false,
  };

  await db.batch(
    [
      {
        sql: `INSERT INTO bookings (
          booking_code, package_id, package_title_snapshot, departure_date_snapshot,
          room_type, jamaah_count, unit_price, total_price, dp_required, amount_paid,
          leader_name, leader_nik, leader_phone, leader_email, leader_gender,
          leader_birth_date, leader_city, passport_number, passport_expiry,
          has_passport, passengers_json, notes, payment_status, document_status, checklist_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Menunggu DP', 'Verifikasi Admin', ?)`,
        args: [
          bookingCode,
          pkg.id,
          pkg.title,
          pkg.departureDate,
          input.roomType,
          input.jamaahCount,
          unitPrice,
          totalPrice,
          dpRequired,
          input.leaderName.trim(),
          input.leaderNik.trim(),
          input.leaderPhone.trim(),
          input.leaderEmail.trim(),
          input.leaderGender,
          input.leaderBirthDate,
          input.leaderCity.trim(),
          (input.passportNumber ?? "").trim(),
          (input.passportExpiry ?? "").trim(),
          input.hasPassport ? 1 : 0,
          JSON.stringify(input.passengers ?? []),
          (input.notes ?? "").trim(),
          JSON.stringify(checklist),
        ],
      },
      {
        sql: "UPDATE packages SET quota_remaining = MAX(0, quota_remaining - ?) WHERE id = ?",
        args: [input.jamaahCount, pkg.id],
      },
    ],
    "write",
  );

  const created = await findBookingByCode(bookingCode);
  if (!created) throw new Error("Gagal menyimpan pendaftaran.");
  return created;
}

export async function findBookingByCode(
  bookingCode: string,
): Promise<BookingRecord | null> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: `SELECT b.*, p.slug as package_slug
          FROM bookings b
          LEFT JOIN packages p ON b.package_id = p.id
          WHERE UPPER(b.booking_code) = UPPER(?)
          LIMIT 1`,
    args: [bookingCode.trim()],
  });
  return res.rows[0] ? mapBookingRow(res.rows[0]) : null;
}

export async function listBookings(): Promise<BookingRecord[]> {
  const db = await ensureDb();
  const res = await db.execute(
    `SELECT b.*, p.slug as package_slug
     FROM bookings b
     LEFT JOIN packages p ON b.package_id = p.id
     ORDER BY b.created_at DESC, b.id DESC`,
  );
  return res.rows.map(mapBookingRow);
}

export async function updateBookingStatus(
  id: number,
  updates: {
    paymentStatus?: PaymentStatus;
    documentStatus?: DocumentStatus;
    amountPaid?: number;
    checklist?: DocumentChecklist;
    notes?: string;
  },
): Promise<BookingRecord | null> {
  const db = await ensureDb();
  const existingRes = await db.execute({
    sql: "SELECT * FROM bookings WHERE id = ? LIMIT 1",
    args: [id],
  });
  if (!existingRes.rows[0]) return null;
  const existing = mapBookingRow(existingRes.rows[0]);

  const nextPayment = updates.paymentStatus ?? existing.paymentStatus;
  const nextDoc = updates.documentStatus ?? existing.documentStatus;
  const nextPaid = updates.amountPaid ?? existing.amountPaid;
  const nextChecklist = updates.checklist ?? existing.checklist;
  const nextNotes = updates.notes ?? existing.notes;

  const statements: { sql: string; args: (string | number)[] }[] = [
    {
      sql: `UPDATE bookings
            SET payment_status = ?, document_status = ?, amount_paid = ?,
                checklist_json = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?`,
      args: [
        nextPayment,
        nextDoc,
        nextPaid,
        JSON.stringify(nextChecklist),
        nextNotes,
        id,
      ],
    },
  ];

  // Restore quota if transitioned to cancelled
  if (
    existing.paymentStatus !== "Dibatalkan" &&
    nextPayment === "Dibatalkan"
  ) {
    statements.push({
      sql: "UPDATE packages SET quota_remaining = MIN(quota_total, quota_remaining + ?) WHERE id = ?",
      args: [existing.jamaahCount, existing.packageId],
    });
  } else if (
    existing.paymentStatus === "Dibatalkan" &&
    nextPayment !== "Dibatalkan"
  ) {
    statements.push({
      sql: "UPDATE packages SET quota_remaining = MAX(0, quota_remaining - ?) WHERE id = ?",
      args: [existing.jamaahCount, existing.packageId],
    });
  }

  await db.batch(statements, "write");

  const updatedRes = await db.execute({
    sql: `SELECT b.*, p.slug as package_slug
          FROM bookings b
          LEFT JOIN packages p ON b.package_id = p.id
          WHERE b.id = ? LIMIT 1`,
    args: [id],
  });
  return updatedRes.rows[0] ? mapBookingRow(updatedRes.rows[0]) : null;
}

export async function deleteBooking(id: number): Promise<boolean> {
  const db = await ensureDb();
  const existingRes = await db.execute({
    sql: "SELECT * FROM bookings WHERE id = ? LIMIT 1",
    args: [id],
  });
  if (!existingRes.rows[0]) return false;
  const existing = mapBookingRow(existingRes.rows[0]);

  const statements: { sql: string; args: (string | number)[] }[] = [];
  if (existing.paymentStatus !== "Dibatalkan") {
    statements.push({
      sql: "UPDATE packages SET quota_remaining = MIN(quota_total, quota_remaining + ?) WHERE id = ?",
      args: [existing.jamaahCount, existing.packageId],
    });
  }
  statements.push({
    sql: "DELETE FROM bookings WHERE id = ?",
    args: [id],
  });

  await db.batch(statements, "write");
  return true;
}

export async function listArticles(
  onlyPublished = true,
): Promise<ArticleRecord[]> {
  const db = await ensureDb();
  const where = onlyPublished ? "WHERE is_published = 1" : "";
  const res = await db.execute(
    `SELECT * FROM articles ${where} ORDER BY published_at DESC, id DESC`,
  );
  return res.rows.map(mapArticleRow);
}

export async function getArticleBySlug(
  slug: string,
): Promise<ArticleRecord | null> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "SELECT * FROM articles WHERE slug = ? LIMIT 1",
    args: [slug],
  });
  return res.rows[0] ? mapArticleRow(res.rows[0]) : null;
}

export async function createArticle(input: {
  title: string;
  category: ArticleRecord["category"];
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
  readMinutes: number;
}): Promise<ArticleRecord> {
  const db = await ensureDb();
  const baseSlug = slugify(input.title) || "artikel-umroh";
  const exists = await getArticleBySlug(baseSlug);
  const slug = exists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
  const publishedAt = new Date().toISOString().slice(0, 10);

  const res = await db.execute({
    sql: `INSERT INTO articles (
      slug, title, category, excerpt, content, image_url, author, read_minutes, published_at, is_published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
    args: [
      slug,
      input.title,
      input.category,
      input.excerpt,
      input.content,
      input.imageUrl,
      input.author,
      input.readMinutes,
      publishedAt,
    ],
  });

  const created = await db.execute({
    sql: "SELECT * FROM articles WHERE id = ?",
    args: [Number(res.lastInsertRowid)],
  });
  return mapArticleRow(created.rows[0]);
}

export async function deleteArticle(id: number): Promise<boolean> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "DELETE FROM articles WHERE id = ?",
    args: [id],
  });
  return res.rowsAffected > 0;
}

export async function listTestimonials(): Promise<TestimonialRecord[]> {
  const db = await ensureDb();
  const res = await db.execute("SELECT * FROM testimonials ORDER BY id ASC");
  return res.rows.map(mapTestimonialRow);
}

export async function createInquiry(input: {
  name: string;
  phone: string;
  email?: string;
  topic: string;
  preferredMonth?: string;
  estimatedPax?: number;
  message: string;
}): Promise<InquiryRecord> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: `INSERT INTO inquiries (
      name, phone, email, topic, preferred_month, estimated_pax, message, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Baru')`,
    args: [
      input.name.trim(),
      input.phone.trim(),
      (input.email ?? "").trim(),
      input.topic,
      (input.preferredMonth ?? "").trim(),
      input.estimatedPax ?? 1,
      input.message.trim(),
    ],
  });

  const row = await db.execute({
    sql: "SELECT * FROM inquiries WHERE id = ?",
    args: [Number(res.lastInsertRowid)],
  });
  return mapInquiryRow(row.rows[0]);
}

export async function listInquiries(): Promise<InquiryRecord[]> {
  const db = await ensureDb();
  const res = await db.execute(
    "SELECT * FROM inquiries ORDER BY created_at DESC, id DESC",
  );
  return res.rows.map(mapInquiryRow);
}

export async function updateInquiryStatus(
  id: number,
  status: InquiryRecord["status"],
): Promise<InquiryRecord | null> {
  const db = await ensureDb();
  await db.execute({
    sql: "UPDATE inquiries SET status = ? WHERE id = ?",
    args: [status, id],
  });
  const res = await db.execute({
    sql: "SELECT * FROM inquiries WHERE id = ?",
    args: [id],
  });
  return res.rows[0] ? mapInquiryRow(res.rows[0]) : null;
}

export async function deleteInquiry(id: number): Promise<boolean> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "DELETE FROM inquiries WHERE id = ?",
    args: [id],
  });
  return res.rowsAffected > 0;
}

export async function authenticateAdmin(
  email: string,
  password: string,
): Promise<AdminUser | null> {
  const db = await ensureDb();
  const normalizedEmail = email.trim().toLowerCase();
  let res = await db.execute({
    sql: "SELECT * FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1",
    args: [normalizedEmail],
  });
  let row = res.rows[0];
  let displayAsNewBrand = false;

  // Backward-compatible lookup when local SQLite was preserved without reset
  if (!row && normalizedEmail === "admin@almabrurwisata.id") {
    res = await db.execute({
      sql: "SELECT * FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1",
      args: ["admin@hanatravel.id"],
    });
    row = res.rows[0];
    displayAsNewBrand = Boolean(row);
  }
  if (!row) return null;

  const isValid = verifyPassword(password, String(row.password_hash));
  if (!isValid) return null;

  return {
    id: Number(row.id),
    email: displayAsNewBrand ? "admin@almabrurwisata.id" : String(row.email),
    name: displayAsNewBrand
      ? "Hj. Rahma Maulida (Admin Utama)"
      : String(row.name),
    role: String(row.role),
  };
}

export interface AdminDashboardSummary {
  totalPackages: number;
  activePackages: number;
  totalBookings: number;
  totalJamaahBooked: number;
  totalRevenueCollected: number;
  totalExpectedRevenue: number;
  pendingDpCount: number;
  visaIssuedCount: number;
  newInquiriesCount: number;
  pendingConfirmationsCount: number;
  occupancyRate: number;
}

function mapPaymentConfirmationRow(row: Row): PaymentConfirmationRecord {
  return {
    id: Number(row.id),
    bookingId: Number(row.booking_id),
    bookingCode: String(row.booking_code),
    senderName: String(row.sender_name),
    bankDestination: String(
      row.bank_destination,
    ) as PaymentConfirmationRecord["bankDestination"],
    amount: Number(row.amount),
    transferDate: String(row.transfer_date),
    notes: String(row.notes ?? ""),
    status: String(row.status) as PaymentConfirmationStatus,
    createdAt: String(row.created_at),
  };
}

export async function listPaymentConfirmationsForBooking(
  bookingCode: string,
): Promise<PaymentConfirmationRecord[]> {
  const db = await ensureDb();
  const res = await db.execute({
    sql: "SELECT * FROM payment_confirmations WHERE UPPER(booking_code) = UPPER(?) ORDER BY created_at DESC, id DESC",
    args: [bookingCode.trim()],
  });
  return res.rows.map(mapPaymentConfirmationRow);
}

export async function listAllPaymentConfirmations(): Promise<
  PaymentConfirmationRecord[]
> {
  const db = await ensureDb();
  const res = await db.execute(
    "SELECT * FROM payment_confirmations ORDER BY created_at DESC, id DESC",
  );
  return res.rows.map(mapPaymentConfirmationRow);
}

export async function createPaymentConfirmation(input: {
  bookingCode: string;
  senderName: string;
  bankDestination: PaymentConfirmationRecord["bankDestination"];
  amount: number;
  transferDate: string;
  notes?: string;
}): Promise<PaymentConfirmationRecord> {
  const db = await ensureDb();
  const booking = await findBookingByCode(input.bookingCode);
  if (!booking) {
    throw new Error("Kode booking tidak ditemukan.");
  }
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new Error("Nominal transfer harus lebih dari Rp 0.");
  }

  const res = await db.execute({
    sql: `INSERT INTO payment_confirmations (
      booking_id, booking_code, sender_name, bank_destination, amount, transfer_date, notes, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Menunggu Verifikasi')`,
    args: [
      booking.id,
      booking.bookingCode,
      input.senderName.trim(),
      input.bankDestination,
      Math.round(input.amount),
      input.transferDate,
      (input.notes ?? "").trim(),
    ],
  });

  const created = await db.execute({
    sql: "SELECT * FROM payment_confirmations WHERE id = ?",
    args: [Number(res.lastInsertRowid)],
  });
  return mapPaymentConfirmationRow(created.rows[0]);
}

export async function reviewPaymentConfirmation(
  id: number,
  decision: "Diterima" | "Ditolak",
): Promise<{
  confirmation: PaymentConfirmationRecord;
  booking: BookingRecord | null;
} | null> {
  const db = await ensureDb();
  const existingRes = await db.execute({
    sql: "SELECT * FROM payment_confirmations WHERE id = ? LIMIT 1",
    args: [id],
  });
  if (!existingRes.rows[0]) return null;
  const existing = mapPaymentConfirmationRow(existingRes.rows[0]);

  if (existing.status !== "Menunggu Verifikasi") {
    const booking = await findBookingByCode(existing.bookingCode);
    return { confirmation: existing, booking };
  }

  if (decision === "Ditolak") {
    await db.execute({
      sql: "UPDATE payment_confirmations SET status = 'Ditolak' WHERE id = ?",
      args: [id],
    });
    const updatedRes = await db.execute({
      sql: "SELECT * FROM payment_confirmations WHERE id = ? LIMIT 1",
      args: [id],
    });
    const booking = await findBookingByCode(existing.bookingCode);
    return {
      confirmation: mapPaymentConfirmationRow(updatedRes.rows[0]),
      booking,
    };
  }

  const bookingRes = await db.execute({
    sql: "SELECT * FROM bookings WHERE id = ? LIMIT 1",
    args: [existing.bookingId],
  });
  const bookingRow = bookingRes.rows[0];
  if (!bookingRow) return null;
  const booking = mapBookingRow(bookingRow);

  const newPaid = booking.amountPaid + existing.amount;
  let nextStatus: PaymentStatus = booking.paymentStatus;
  if (newPaid >= booking.totalPrice) {
    nextStatus = "Lunas";
  } else if (booking.amountPaid === 0 && newPaid >= booking.dpRequired) {
    nextStatus = "DP Terverifikasi";
  } else if (newPaid > 0) {
    nextStatus = "Cicilan Berjalan";
  }

  await db.batch(
    [
      {
        sql: "UPDATE payment_confirmations SET status = 'Diterima' WHERE id = ?",
        args: [id],
      },
      {
        sql: "UPDATE bookings SET amount_paid = ?, payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
        args: [newPaid, nextStatus, booking.id],
      },
    ],
    "write",
  );

  const [updatedConfRes, updatedBooking] = await Promise.all([
    db.execute({
      sql: "SELECT * FROM payment_confirmations WHERE id = ? LIMIT 1",
      args: [id],
    }),
    findBookingByCode(existing.bookingCode),
  ]);

  return {
    confirmation: mapPaymentConfirmationRow(updatedConfRes.rows[0]),
    booking: updatedBooking,
  };
}

export async function getAdminSummary(): Promise<AdminDashboardSummary> {
  const [packages, bookings, inquiries, confirmations] = await Promise.all([
    listPackages({ includeInactive: true }),
    listBookings(),
    listInquiries(),
    listAllPaymentConfirmations(),
  ]);

  const activeBookings = bookings.filter((b) => b.paymentStatus !== "Dibatalkan");
  const totalQuota = packages.reduce((acc, p) => acc + p.quotaTotal, 0);
  const remainingQuota = packages.reduce((acc, p) => acc + p.quotaRemaining, 0);
  const occupied = Math.max(0, totalQuota - remainingQuota);

  return {
    totalPackages: packages.length,
    activePackages: packages.filter((p) => p.isActive).length,
    totalBookings: activeBookings.length,
    totalJamaahBooked: activeBookings.reduce((acc, b) => acc + b.jamaahCount, 0),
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
}
