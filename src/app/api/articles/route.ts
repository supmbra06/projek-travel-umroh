import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createArticle, listArticles } from "@/lib/repositories";
import type { ArticleRecord } from "@/lib/types";

export async function GET() {
  try {
    const articles = await listArticles(true);
    return NextResponse.json({ articles });
  } catch (error) {
    console.error("GET /api/articles error:", error);
    return NextResponse.json(
      { error: "Gagal memuat artikel." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const excerpt = String(body.excerpt ?? "").trim();
    const content = String(body.content ?? "").trim();
    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: "Judul, ringkasan, dan konten artikel wajib diisi." },
        { status: 400 },
      );
    }
    const article = await createArticle({
      title,
      category: (body.category as ArticleRecord["category"]) || "Panduan Manasik",
      excerpt,
      content,
      imageUrl: String(body.imageUrl || "/images/madinah-nabawi.jpg"),
      author: String(body.author || user.name),
      readMinutes: Number(body.readMinutes) || 5,
    });
    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    console.error("POST /api/articles error:", error);
    return NextResponse.json(
      { error: "Gagal menerbitkan artikel." },
      { status: 500 },
    );
  }
}
