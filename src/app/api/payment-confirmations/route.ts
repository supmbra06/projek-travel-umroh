import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createPaymentConfirmation,
  listAllPaymentConfirmations,
  listPaymentConfirmationsForBooking,
} from "@/lib/repositories";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (code) {
    const confirmations = await listPaymentConfirmationsForBooking(code);
    return NextResponse.json({ confirmations });
  }
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const confirmations = await listAllPaymentConfirmations();
  return NextResponse.json({ confirmations });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const bookingCode = String(body.bookingCode ?? "").trim();
    const senderName = String(body.senderName ?? "").trim();
    const bankDestination =
      body.bankDestination === "Bank Mandiri"
        ? "Bank Mandiri"
        : "Bank Syariah Indonesia (BSI)";
    const amount = Number(body.amount);
    const transferDate = String(
      body.transferDate || new Date().toISOString().slice(0, 10),
    );
    const notes = String(body.notes ?? "").trim();

    if (!bookingCode || !senderName || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        {
          error:
            "Kode booking, nama pengirim rekening, dan nominal transfer wajib diisi.",
        },
        { status: 400 },
      );
    }

    const confirmation = await createPaymentConfirmation({
      bookingCode,
      senderName,
      bankDestination,
      amount,
      transferDate,
      notes,
    });

    return NextResponse.json({ confirmation }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Gagal mengirim konfirmasi transfer.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
