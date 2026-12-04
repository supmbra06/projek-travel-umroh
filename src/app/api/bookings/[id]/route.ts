import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deleteBooking, updateBookingStatus } from "@/lib/repositories";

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

  try {
    const body = await request.json();
    const updated = await updateBookingStatus(numId, {
      paymentStatus: body.paymentStatus,
      documentStatus: body.documentStatus,
      amountPaid:
        body.amountPaid !== undefined ? Number(body.amountPaid) : undefined,
      checklist: body.checklist,
      notes: body.notes,
    });
    if (!updated) {
      return NextResponse.json(
        { error: "Data booking tidak ditemukan." },
        { status: 404 },
      );
    }
    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("PATCH /api/bookings/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status booking." },
      { status: 500 },
    );
  }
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

  try {
    const ok = await deleteBooking(numId);
    if (!ok) {
      return NextResponse.json(
        { error: "Data booking tidak ditemukan." },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/bookings/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus booking." },
      { status: 500 },
    );
  }
}
