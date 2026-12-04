import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createInquiry, listInquiries } from "@/lib/repositories";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await listInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Nama, nomor WhatsApp, dan pesan wajib diisi." },
        { status: 400 },
      );
    }

    const inquiry = await createInquiry({
      name,
      phone,
      email: body.email ? String(body.email) : "",
      topic: String(body.topic || "Konsultasi Paket"),
      preferredMonth: body.preferredMonth ? String(body.preferredMonth) : "",
      estimatedPax: Number(body.estimatedPax) || 1,
      message,
    });

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json(
      { error: "Gagal mengirim pesan konsultasi." },
      { status: 500 },
    );
  }
}
