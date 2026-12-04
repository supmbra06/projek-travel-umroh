import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createBooking,
  findBookingByCode,
  listBookings,
  listPaymentConfirmationsForBooking,
} from "@/lib/repositories";
import type { PassengerDetail, RoomType } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const code = request.nextUrl.searchParams.get("code");
    if (code) {
      const [booking, confirmations] = await Promise.all([
        findBookingByCode(code),
        listPaymentConfirmationsForBooking(code),
      ]);
      if (!booking) {
        return NextResponse.json(
          { error: "Kode booking tidak ditemukan. Periksa kembali kode Anda." },
          { status: 404 },
        );
      }
      return NextResponse.json({ booking, confirmations });
    }

    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const bookings = await listBookings();
    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json(
      { error: "Gagal memproses permintaan booking." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const packageId = Number(body.packageId);
    const roomType = String(body.roomType || "Quad") as RoomType;
    const jamaahCount = Number(body.jamaahCount) || 1;
    const leaderName = String(body.leaderName || "").trim();
    const leaderNik = String(body.leaderNik || "").trim();
    const leaderPhone = String(body.leaderPhone || "").trim();
    const leaderEmail = String(body.leaderEmail || "").trim();
    const leaderGender =
      body.leaderGender === "Perempuan" ? "Perempuan" : "Laki-laki";
    const leaderBirthDate = String(body.leaderBirthDate || "").trim();
    const leaderCity = String(body.leaderCity || "").trim();

    if (!Number.isFinite(packageId) || packageId <= 0) {
      return NextResponse.json(
        { error: "Silakan pilih paket umroh terlebih dahulu." },
        { status: 400 },
      );
    }
    if (!["Quad", "Triple", "Double"].includes(roomType)) {
      return NextResponse.json(
        { error: "Tipe kamar tidak valid." },
        { status: 400 },
      );
    }
    if (!leaderName || !leaderNik || !leaderPhone || !leaderEmail || !leaderCity) {
      return NextResponse.json(
        {
          error:
            "Nama lengkap, NIK, nomor WhatsApp, email, dan kota domisili wajib diisi.",
        },
        { status: 400 },
      );
    }
    if (!/^\d{16}$/.test(leaderNik)) {
      return NextResponse.json(
        { error: "NIK harus terdiri dari 16 digit angka." },
        { status: 400 },
      );
    }

    const passengers: PassengerDetail[] = Array.isArray(body.passengers)
      ? body.passengers
      : [];

    const booking = await createBooking({
      packageId,
      roomType,
      jamaahCount,
      leaderName,
      leaderNik,
      leaderPhone,
      leaderEmail,
      leaderGender,
      leaderBirthDate: leaderBirthDate || "1990-01-01",
      leaderCity,
      passportNumber: body.passportNumber ? String(body.passportNumber) : "",
      passportExpiry: body.passportExpiry ? String(body.passportExpiry) : "",
      hasPassport: Boolean(body.hasPassport),
      passengers,
      notes: body.notes ? String(body.notes) : "",
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal membuat pendaftaran.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
