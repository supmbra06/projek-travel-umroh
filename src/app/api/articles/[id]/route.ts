import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deleteArticle } from "@/lib/repositories";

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
  const ok = await deleteArticle(numId);
  if (!ok) {
    return NextResponse.json(
      { error: "Artikel tidak ditemukan." },
      { status: 404 },
    );
  }
  return NextResponse.json({ success: true });
}
