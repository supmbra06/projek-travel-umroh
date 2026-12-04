import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { reviewPaymentConfirmation } from "@/lib/repositories";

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
  const decision = body.status;
  if (decision !== "Diterima" && decision !== "Ditolak") {
    return NextResponse.json(
      { error: "Status keputusan tidak valid." },
      { status: 400 },
    );
  }

  const result = await reviewPaymentConfirmation(numId, decision);
  if (!result) {
    return NextResponse.json(
      { error: "Data konfirmasi tidak ditemukan." },
      { status: 404 },
    );
  }

  return NextResponse.json(result);
}
