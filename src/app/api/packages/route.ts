import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createPackage, listPackages } from "@/lib/repositories";
import type { PackageCategory } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const includeAll = searchParams.get("all") === "1";

    if (includeAll) {
      const user = await getSessionUser();
      if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const maxPriceParam = searchParams.get("maxPrice");
    const packages = await listPackages({
      search: searchParams.get("search") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      month: searchParams.get("month") ?? undefined,
      city: searchParams.get("city") ?? undefined,
      maxPrice: maxPriceParam ? Number(maxPriceParam) : undefined,
      includeInactive: includeAll,
    });

    return NextResponse.json({ packages });
  } catch (error) {
    console.error("GET /api/packages error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar paket umroh." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const subtitle = String(body.subtitle ?? "").trim();
    if (!title || !subtitle) {
      return NextResponse.json(
        { error: "Judul dan subjudul paket wajib diisi." },
        { status: 400 },
      );
    }

    const created = await createPackage({
      title,
      subtitle,
      category: (body.category as PackageCategory) || "Reguler",
      badge: body.badge ? String(body.badge).trim() : null,
      durationDays: Number(body.durationDays) || 9,
      departureDate: String(body.departureDate || "2027-05-10"),
      departureMonth: String(body.departureMonth || "Mei 2027"),
      departureCity: String(body.departureCity || "Jakarta (CGK)"),
      airline: String(body.airline || "Saudia Airlines (Direct)"),
      hotelMakkah: String(body.hotelMakkah || "Swissôtel Makkah"),
      hotelMakkahStars: Number(body.hotelMakkahStars) || 5,
      hotelMakkahDistance: String(
        body.hotelMakkahDistance || "80m dari Masjidil Haram",
      ),
      hotelMadinah: String(body.hotelMadinah || "Pullman Zamzam Madinah"),
      hotelMadinahStars: Number(body.hotelMadinahStars) || 5,
      hotelMadinahDistance: String(
        body.hotelMadinahDistance || "100m dari Masjid Nabawi",
      ),
      priceQuad: Number(body.priceQuad) || 28900000,
      priceTriple: Number(body.priceTriple) || 31400000,
      priceDouble: Number(body.priceDouble) || 34500000,
      dpAmount: Number(body.dpAmount) || 5000000,
      quotaTotal: Number(body.quotaTotal) || 40,
      quotaRemaining:
        body.quotaRemaining !== undefined
          ? Number(body.quotaRemaining)
          : Number(body.quotaTotal) || 40,
      imageUrl: String(body.imageUrl || "/images/hero-makkah.jpg"),
      highlights: Array.isArray(body.highlights)
        ? body.highlights
        : [
            "Penerbangan langsung nyaman tanpa transit panjang",
            "Hotel strategis dekat pelataran Masjidil Haram & Nabawi",
            "Didampingi Muthawwif bersertifikat dan makan 3x menu Indonesia",
          ],
      itinerary: Array.isArray(body.itinerary)
        ? body.itinerary
        : [
            {
              day: 1,
              title: "Keberangkatan Tanah Air – Madinah",
              city: "Jakarta → Madinah",
              description:
                "Jamaah berkumpul di bandara, pembagian perlengkapan dan penerbangan menuju Madinah.",
            },
            {
              day: 2,
              title: "Ziarah Masjid Nabawi & Raudhah",
              city: "Madinah",
              description:
                "Shalat berjamaah di Masjid Nabawi dan pendampingan masuk Raudhah.",
            },
            {
              day: 3,
              title: "Miqat Bir Ali – Umroh di Makkah",
              city: "Madinah → Makkah",
              description:
                "Mengambil miqat di Bir Ali dan pelaksanaan Thawaf, Sa'i, dan Tahallul.",
            },
          ],
      included: Array.isArray(body.included)
        ? body.included
        : [
            "Tiket pesawat PP & Visa Umroh resmi",
            "Hotel Makkah & Madinah sesuai paket",
            "Makan 3x sehari menu Indonesia & Air Zamzam 5L",
          ],
      excluded: Array.isArray(body.excluded)
        ? body.excluded
        : [
            "Pembuatan paspor & vaksinasi meningitis",
            "Pengeluaran pribadi jamaah",
          ],
      muthawwif: String(body.muthawwif || "Ust. H. Ahmad Ridwan, Lc., M.A."),
      isFeatured: Boolean(body.isFeatured),
      isActive: body.isActive !== false,
    });

    return NextResponse.json({ package: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/packages error:", error);
    return NextResponse.json(
      { error: "Gagal membuat paket baru." },
      { status: 500 },
    );
  }
}
