"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buildWhatsAppLink, hasConfiguredWhatsApp } from "@/lib/format";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const isWaReady = hasConfiguredWhatsApp();
  const url = buildWhatsAppLink(
    "Assalamu'alaikum Hana Travel Umroh, saya ingin berkonsultasi mengenai paket keberangkatan umroh terbaru.",
  );

  const cls =
    "fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#e8c97a]/40 bg-[#0b3b2e] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#13604b] print:hidden";

  if (!isWaReady) {
    return (
      <Link href={url} aria-label="Konsultasi Online" className={cls}>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c69738] text-white">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Konsultasi Ustadz / CS</span>
      </Link>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi via WhatsApp"
      className={cls}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Konsultasi Ustadz / CS</span>
    </a>
  );
}
