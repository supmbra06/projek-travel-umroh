import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deleteInquiry, updateInquiryStatus } from "@/lib/repositories";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isFinite(numId)) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }
  const body = await request.json();
  const status = body.status;
  if (!["Baru", "Dihubungi", "Selesai"].includes(status)) {
    return NextResponse.json({ error: "Status tidak valid." }, { status: 400 });
  }
  const updated = await updateInquiryStatus(numId, status);
  if (!updated) {
    return NextResponse.json(
      { error: "Pesan tidak ditemukan." },
      { status: 404 },
    );
  }
  return NextResponse.json({ inquiry: updated });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isFinite(numId)) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }
  const deleted = await deleteInquiry(numId);
  if (!deleted) {
    return NextResponse.json(
      { error: "Pesan tidak ditemukan." },
      { status: 404 },
    );
  }
  return NextResponse.json({ ok: true });
}