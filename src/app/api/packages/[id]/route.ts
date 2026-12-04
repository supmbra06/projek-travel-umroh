import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { deletePackage, getPackageById, updatePackage } from "@/lib/repositories";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isFinite(numId)) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }
  const pkg = await getPackageById(numId);
  if (!pkg) {
    return NextResponse.json(
      { error: "Paket tidak ditemukan." },
      { status: 404 },
    );
  }
  return NextResponse.json({ package: pkg });
}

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
    const updated = await updatePackage(numId, body);
    if (!updated) {
      return NextResponse.json(
        { error: "Paket tidak ditemukan." },
        { status: 404 },
      );
    }
    return NextResponse.json({ package: updated });
  } catch (error) {
    console.error("PATCH /api/packages/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui paket." },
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
  const ok = await deletePackage(numId);
  if (!ok) {
    return NextResponse.json(
      { error: "Paket tidak ditemukan." },
      { status: 404 },
    );
  }
  return NextResponse.json({ success: true });
}
