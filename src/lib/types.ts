export type PackageCategory =
  | "Reguler"
  | "VIP"
  | "Plus Wisata"
  | "Ramadhan"
  | "Hemat";

export type RoomType = "Quad" | "Triple" | "Double";

export type PaymentStatus =
  | "Menunggu DP"
  | "DP Terverifikasi"
  | "Cicilan Berjalan"
  | "Lunas"
  | "Dibatalkan";

export type DocumentStatus =
  | "Belum Lengkap"
  | "Verifikasi Admin"
  | "Dokumen Lengkap"
  | "Visa Terbit";

export interface ItineraryDay {
  day: number;
  title: string;
  city: string;
  description: string;
}

export interface UmrohPackage {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: PackageCategory;
  badge: string | null;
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
  gallery: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  muthawwif: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface PassengerDetail {
  fullName: string;
  nik: string;
  gender: "Laki-laki" | "Perempuan";
  relation: string;
  passportStatus: "Sudah Ada" | "Dalam Proses" | "Belum Ada";
}

export interface DocumentChecklist {
  ktp: boolean;
  kk: boolean;
  paspor: boolean;
  vaksinMeningitis: boolean;
  bukuNikah: boolean;
  pasFoto: boolean;
}

export interface BookingRecord {
  id: number;
  bookingCode: string;
  packageId: number;
  packageSlug?: string;
  packageTitleSnapshot: string;
  departureDateSnapshot?: string;
  roomType: RoomType;
  jamaahCount: number;
  unitPrice: number;
  totalPrice: number;
  dpRequired: number;
  amountPaid: number;
  leaderName: string;
  leaderNik: string;
  leaderPhone: string;
  leaderEmail: string;
  leaderGender: "Laki-laki" | "Perempuan";
  leaderBirthDate: string;
  leaderCity: string;
  passportNumber: string;
  passportExpiry: string;
  hasPassport: boolean;
  passengers: PassengerDetail[];
  notes: string;
  paymentStatus: PaymentStatus;
  documentStatus: DocumentStatus;
  checklist: DocumentChecklist;
  createdAt: string;
  updatedAt: string;
}

export interface ArticleRecord {
  id: number;
  slug: string;
  title: string;
  category:
    | "Panduan Manasik"
    | "Persiapan Ibadah"
    | "Tips Perjalanan"
    | "Berita Al-Mabrur";
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
  readMinutes: number;
  publishedAt: string;
  isPublished: boolean;
}

export interface TestimonialRecord {
  id: number;
  jamaahName: string;
  originCity: string;
  packageTaken: string;
  departureLabel: string;
  rating: number;
  quote: string;
  imageUrl: string;
  isFeatured: boolean;
}

export interface InquiryRecord {
  id: number;
  name: string;
  phone: string;
  email: string;
  topic: string;
  preferredMonth: string;
  estimatedPax: number;
  message: string;
  status: "Baru" | "Dihubungi" | "Selesai";
  createdAt: string;
}

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export type PaymentConfirmationStatus =
  | "Menunggu Verifikasi"
  | "Diterima"
  | "Ditolak";

export interface PaymentConfirmationRecord {
  id: number;
  bookingId: number;
  bookingCode: string;
  senderName: string;
  bankDestination: "Bank Syariah Indonesia (BSI)" | "Bank Mandiri";
  amount: number;
  transferDate: string;
  notes: string;
  status: PaymentConfirmationStatus;
  createdAt: string;
}
